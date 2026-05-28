/* === SECRET ADMIN SYSTEM === */
/* Trigger: Double Click the Footer "Copyright" Text */

const ADMIN_CONFIG = {
  triggerID: "admin-trigger", // The Footer Text
  modalID: "admin-modal", // The Login Box
  toolsID: "admin-tools", // The Floating Edit Panel
  username: "admin", // YOUR ID
  password: "skeuo", // YOUR PASSWORD (Change this!)
};

// 1. LISTEN FOR THE TRIGGER
document
  .getElementById(ADMIN_CONFIG.triggerID)
  .addEventListener("dblclick", () => {
    const modal = document.getElementById(ADMIN_CONFIG.modalID);
    modal.classList.add("show-flex"); // Show the login box
  });

// 2. LOGIN LOGIC
window.attemptLogin = function () {
  const userIn = document.getElementById("admin-id").value;
  const passIn = document.getElementById("admin-pass").value;
  const msg = document.getElementById("login-msg");

  if (userIn === ADMIN_CONFIG.username && passIn === ADMIN_CONFIG.password) {
    // SUCCESS
    msg.style.color = "var(--gold-shiny)";
    msg.innerText = "ACCESS GRANTED";
    setTimeout(() => {
      document
        .getElementById(ADMIN_CONFIG.modalID)
        .classList.remove("show-flex");
      activateEditMode();
    }, 1000);
  } else {
    // FAIL
    msg.style.color = "red";
    msg.innerText = "ACCESS DENIED";
  }
};

// 3. EDIT MODE (The Magic)
function activateEditMode() {
  // A. Show the Tools
  document.getElementById(ADMIN_CONFIG.toolsID).style.display = "block";

  // B. Make Elements Editable
  const editables = document.querySelectorAll(".editable");
  editables.forEach((el) => {
    el.contentEditable = "true";
    el.style.border = "1px dashed var(--gold-primary)"; // Visual cue
    el.style.cursor = "text";

    // Add specific listener to prevent enter key creating new divs in headers
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        document.execCommand("insertLineBreak");
      }
    });
  });

  alert("⚡ ADMIN MODE ACTIVE: You can now click any text to edit it.");
}

// 4. SAVE CHANGES (Simulation)
window.saveChanges = function () {
  console.log("Saving...");

  // In a real app, we would send this data to a server.
  // For now, we will log the changes so you can see them.
  const dataToSave = {
    heroTitle: document.getElementById("hero-title").innerText,
    heroDesc: document.getElementById("hero-desc").innerText,
    aboutText: document.getElementById("about-text").innerText,
  };

  console.log("CAPTURED DATA:", dataToSave);
  alert("Changes Logged to Console! (Backend required to persist)");
};

window.exitAdmin = function () {
  location.reload(); // Simple way to exit: reload page
};
