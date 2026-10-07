"""Render the owner's selected public certificates; leave private documents alone."""
import json
import shutil
from pathlib import Path
import pypdfium2 as pdfium
from PIL import Image

source = Path(r'C:\Users\rajashekar\Desktop\Completions')
dest = Path('public/certificates')
dest.mkdir(parents=True, exist_ok=True)
records = [
    ('2026H2S06BAH-P08486.pdf', 'bharatiya-antariksh', 'Bharatiya Antariksh Hackathon 2026', 'ISRO · Hack2skill', 'Participation & idea submission', '2026', 'events'),
    ('AMD Developer Hackathon_ ACT II-certificate.pdf', 'amd-act-ii', 'AMD Developer Hackathon: ACT II', 'lablab.ai · AMD event', 'Hackathon completion', 'Jul 2026', 'events'),
    ('RAJASHEKAR (1).pdf', 'novara-2026', 'Novara 2K26 — 24 Hour Innovation Sprint', 'KLH University · Bachupally', 'Participation', 'Mar 2026', 'events'),
    ('Certificate_Danda Rajashekar Reddy.pdf', 'codealpha-full-stack', 'Full Stack Development', 'CodeAlpha', 'Virtual internship', 'Aug 2026', 'internship'),
    ('certificate-8uzcfygqd8ih-1780584972.pdf', 'anthropic-api', 'Claude with the Anthropic API', 'Anthropic', 'Course completion', '', 'courses'),
    ('certificate-vixnshayaiib-1780393101.pdf', 'anthropic-mcp', 'Introduction to Model Context Protocol', 'Anthropic', 'Course completion', '', 'courses'),
    ('Rajashekar Reddy_Certificate.pdf', 'hack-with-hyderabad', 'Hack With Hyderabad', 'Hack With India', 'Participation', '', 'events'),
    ('WhatsApp Image 2026-08-22 at 8.53.29 PM.jpeg', 'quizoff-2026', 'QuizOff 2026 — AI Quiz', 'CampusCrew · Unstop', 'Participation', 'Jul 2026', 'events'),
    ('LCAT_Certificate_Rajashekar_Reddy.pdf', 'lcat-2026', 'Labmentix Common Aptitude Test', 'Labmentix', 'Test participation', 'Sep 2026', 'events'),
    ('certificate-f5nunmxjhctr-1780389137.pdf', 'anthropic-agent-skills', 'Introduction to Agent Skills', 'Anthropic', 'Course completion', '', 'courses'),
    ('certificate-rkadqg6bbm86-1780392787.pdf', 'anthropic-claude-code', 'Claude Code in Action', 'Anthropic', 'Course completion', '', 'courses'),
    ('ce8080e7-4342-4d5a-a166-ab721db7f31f.pdf', 'ai-ml-mastery', 'AI ML Mastery', 'Unstop', 'Course completion', '', 'courses'),
    ('Certificate-Rajashekar-Reddy.pdf', 'h2o-ai-agent', 'Create Your Own AI Agent with h2oGPTe', 'H2O.ai', 'Course completion', 'Mar 2026', 'courses'),
    ('AWS_Forage.pdf', 'aws-forage', 'Solutions Architecture', 'AWS · Forage', 'Job simulation', 'Jan 2026', 'simulations'),
    ('EA_Forage.pdf', 'ea-forage', 'Software Engineering', 'EA · Forage', 'Job simulation', 'Jan 2026', 'simulations'),
]
manifest = []
for original, slug, title, issuer, kind, date, group in records:
    file = source / original
    extension = '.pdf' if file.suffix.lower() == '.pdf' else '.jpg'
    shutil.copy2(file, dest / (slug + extension))
    if extension == '.pdf':
        document = pdfium.PdfDocument(file)
        page = document[0]
        width, height = page.get_size()
        bitmap = page.render(scale=1400 / max(width, height))
        picture = bitmap.to_pil().convert('RGB')
        picture.save(dest / (slug + '.webp'), 'WEBP', quality=92)
        bitmap.close(); page.close(); document.close()
    else:
        with Image.open(file) as picture:
            picture = picture.convert('RGB')
            picture.thumbnail((1400, 1400))
            picture.save(dest / (slug + '.webp'), 'WEBP', quality=92)
    manifest.append(dict(id=slug, title=title, issuer=issuer, type=kind, date=date, group=group,
                         file='/certificates/' + slug + extension, preview='/certificates/' + slug + '.webp', original=original))
Path('src/credentials.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding='utf-8')
print(f'{len(manifest)} public certificate records prepared. Private receipts and applications excluded.')
