document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-soft");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const label = btn.textContent.trim();

      if (label === "Review reports") {
        alert("Opening reports moderation queue (placeholder)");
      } else if (label === "Manage verification") {
        alert("Opening landlord verification panel (placeholder)");
      }
    });
  });
});