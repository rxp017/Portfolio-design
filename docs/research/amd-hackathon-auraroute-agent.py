import os
import sys
import json
import re
from openai import OpenAI

try:
    from llama_cpp import Llama
except ImportError:
    Llama = None

API_KEY = os.environ.get("FIREWORKS_API_KEY")
BASE_URL = os.environ.get("FIREWORKS_BASE_URL")
ALLOWED_MODELS = [m.strip() for m in os.environ.get(
    "ALLOWED_MODELS", "").split(",") if m.strip()]

REMOTE_TIMEOUT_SECONDS = 25.0

remote_client = (
    OpenAI(api_key=API_KEY, base_url=BASE_URL, timeout=REMOTE_TIMEOUT_SECONDS)
    if API_KEY and BASE_URL else None
)

DEBUG_LOG_PATH = os.environ.get("DEBUG_ROUTING_LOG")
_debug_log = []

LOCAL_MODEL_PATH = "/app/models/qwen2.5-1.5b-instruct-q4_k_m.gguf"
_local_model = None
_local_model_failed = False

LOW_COMPUTE = {"sentiment", "summarization", "ner", "factual"}
HIGH_COMPUTE = {"math", "codegen", "debugging", "logic", "general"}

# These are your own empirically-tuned numbers from real test runs — kept
# as-is. Only the bug in how a *malformed* local response gets scored is
# fixed below, not the thresholds themselves.
CONF_THRESHOLD = 0.82
STRICT_THRESHOLD = {"factual": 0.90}

# category -> (anti-yap suffix, max_tokens, reasoning_effort)
# reasoning_effort is a real Fireworks param (verified against their docs)
# that cuts hidden chain-of-thought tokens on reasoning models like
# gpt-oss-20b — the actual lever for payload size, not just prompt wording.
# "logic" is deliberately left at "medium": it's your one documented
# failure domain and your entire 2-task accuracy buffer, not a place to
# spend token savings.
REMOTE_PROFILE = {
    "codegen":   (" Code only, no explanation.", 350, "low"),
    "debugging": (" Code only, no explanation.", 350, "low"),
    "math":      (" Final numeric answer only, no steps.", 200, "low"),
    "logic":     (" State the answer directly.", 260, "medium"),
}
DEFAULT_PROFILE = (" One sentence, direct answer.", 130, "low")


def get_local_model():
    """Load the GGUF model once. Never raises — a failed load permanently
    disables local routing so every task falls through to remote instead of
    retrying a broken load or silently blanking out."""
    global _local_model, _local_model_failed
    if _local_model_failed:
        return None
    if _local_model is None and Llama is not None and os.path.exists(LOCAL_MODEL_PATH):
        try:
            _local_model = Llama(
                model_path=LOCAL_MODEL_PATH,
                n_ctx=2048,
                n_threads=os.cpu_count() or 4,
                verbose=False,
            )
        except Exception as e:
            print(f"Local model failed to load: {e}", file=sys.stderr)
            _local_model_failed = True
            _local_model = None
    return _local_model


def classify_intent(prompt):
    p = prompt.lower()
    if any(w in p for w in ["summarize", "summarise", "condense", "tl;dr", "shorten"]):
        return "summarization"
    if any(w in p for w in ["sentiment", "positive or negative", "opinion"]):
        return "sentiment"
    if any(w in p for w in ["entities", "named entity", "extract", " ner "]):
        return "ner"
    if any(w in p for w in ["bug", "debug", "traceback", "fix this code", "error"]):
        return "debugging"
    if any(w in p for w in ["write a function", "implement a", "code generation", "python"]):
        return "codegen"
    if any(w in p for w in ["calculate", "solve for", "equation"]) or re.search(r"\d+\s*[\+\-\*/]\s*\d+", p):
        return "math"
    if any(w in p for w in ["puzzle", "riddle", "true or false", "logically"]):
        return "logic"
    if any(w in p for w in ["who is", "who was", "capital", "when did", "define "]):
        return "factual"
    return "general"


def local_self_eval(prompt):
    """Local answer + confidence. Asks for strict JSON first — easier for a
    small model to comply with than free text, and easier to parse
    reliably. Falls back to the old free-text CONFIDENCE: pattern if it
    doesn't comply. Anything that matches neither format defaults to
    confidence 0.0: a response that didn't follow instructions is a worse
    signal than average, not a neutral one, so it should never pass as if
    moderately trustworthy."""
    model = get_local_model()
    if not model:
        return None, 0.0

    messages = [
        {
            "role": "system",
            "content": (
                'Answer the request, then respond with ONLY a single JSON object '
                'on the next line in exactly this form: '
                '{"answer": "<your answer>", "confidence": <0 to 1>}. '
                "No text after the JSON."
            ),
        },
        {"role": "user", "content": prompt},
    ]

    try:
        out = model.create_chat_completion(
            messages=messages, max_tokens=260, temperature=0.1)
        text = out["choices"][0]["message"]["content"].strip()
    except Exception as e:
        print(f"Local inference failed: {e}", file=sys.stderr)
        return None, 0.0

    json_match = re.search(r"\{[^{}]*\"confidence\"[^{}]*\}", text, re.DOTALL)
    if json_match:
        try:
            parsed = json.loads(json_match.group(0))
            answer = str(parsed.get("answer", "")).strip()
            confidence = float(parsed.get("confidence", 0.0))
            if answer:
                return answer, min(max(confidence, 0.0), 1.0)
        except (json.JSONDecodeError, TypeError, ValueError):
            pass

    match = re.search(r"(?i)CONFIDENCE:\s*([01](?:\.\d+)?)", text)
    if match:
        answer = re.split(r"(?i)CONFIDENCE:", text)[0].strip()
        if answer:
            return answer, float(match.group(1))

    return None, 0.0


def call_remote_proxy(prompt, category):
    """Falls back across every injected model, and per model tries
    reasoning_effort first (cuts hidden reasoning tokens) then a plain call
    in case that param isn't supported by whatever AMD actually injects."""
    if remote_client is None or not ALLOWED_MODELS:
        return "Error: remote proxy not configured.", 0

    anti_yap, max_tok, effort = REMOTE_PROFILE.get(category, DEFAULT_PROFILE)
    messages = [{"role": "user", "content": prompt + anti_yap}]

    last_error = None
    for model_id in ALLOWED_MODELS:
        attempts = [
            dict(model=model_id, messages=messages, max_tokens=max_tok,
                 temperature=0.0, reasoning_effort=effort),
            dict(model=model_id, messages=messages, max_tokens=max_tok,
                 temperature=0.0),
        ]
        for kwargs in attempts:
            try:
                response = remote_client.chat.completions.create(**kwargs)
                usage = getattr(response, "usage", None)
                tokens_used = usage.total_tokens if usage else 0
                return response.choices[0].message.content, tokens_used
            except Exception as e:
                last_error = e
                tag = kwargs.get("reasoning_effort", "no-effort-param")
                print(
                    f"Remote proxy failed on {model_id} ({tag}): {e}", file=sys.stderr)
                continue

    return "Error: remote call failed", 0


def process_task(task):
    task_id = task.get("task_id")
    prompt = task.get("prompt", "")
    category = classify_intent(prompt)
    threshold = STRICT_THRESHOLD.get(category, CONF_THRESHOLD)
    routed, remote_tokens = "remote", 0

    if category in HIGH_COMPUTE:
        final_answer, remote_tokens = call_remote_proxy(prompt, category)
    else:
        local_answer, confidence = local_self_eval(prompt)
        if local_answer and confidence >= threshold:
            final_answer, routed = local_answer, "local"
        else:
            final_answer, remote_tokens = call_remote_proxy(prompt, category)

    if DEBUG_LOG_PATH:
        _debug_log.append(
            {"task_id": task_id, "routed": routed, "remote_tokens": remote_tokens})

    return {"task_id": task_id, "answer": final_answer}


def main():
    input_path = "/input/tasks.json"
    output_path = "/output/results.json"
    results = []
    tasks = []

    try:
        with open(input_path, "r") as f:
            tasks = json.load(f)
    except Exception as e:
        print(f"Could not read input: {e}", file=sys.stderr)

    for task in tasks:
        try:
            results.append(process_task(task))
        except Exception as e:
            results.append({"task_id": task.get("task_id"), "answer": ""})
            print(f"Task {task.get('task_id')} failed: {e}", file=sys.stderr)

    try:
        os.makedirs(os.path.dirname(output_path), exist_ok=True)
        with open(output_path, "w") as f:
            json.dump(results, f, indent=2)
    except Exception as e:
        print(f"Failed to write output: {e}", file=sys.stderr)

    if DEBUG_LOG_PATH:
        try:
            with open(DEBUG_LOG_PATH, "w") as f:
                json.dump(_debug_log, f, indent=2)
        except Exception as e:
            print(f"Failed to write debug log: {e}", file=sys.stderr)

    sys.exit(0)


if __name__ == "__main__":
    main()

