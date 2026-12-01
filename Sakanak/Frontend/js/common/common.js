// ===== Sakanak – Shared helpers =====

// Toast notifications
function showToast(message, type = "") {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = "toast show " + type;
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Current year in footer
document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));
