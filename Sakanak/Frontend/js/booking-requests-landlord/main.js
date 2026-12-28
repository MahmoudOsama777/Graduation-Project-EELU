document.addEventListener("DOMContentLoaded", () => {
  const requestsList = document.getElementById("requestsList");
  if (!requestsList) return;

  requestsList.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;

    const card = button.closest(".request-card");
    if (!card) return;

    // Accept
    if (button.classList.contains("btn-accept")) {
      alert("Booking request accepted! The 48-hour payment window starts now (placeholder).");
      const badge = card.querySelector(".status-badge");
      if (badge) {
        badge.textContent = "Accepted";
        badge.classList.remove("pending");
        badge.style.background = "#d1fae5";
        badge.style.color = "#065f46";
      }
      return;
    }

    // Reject
    if (button.classList.contains("btn-reject")) {
      if (confirm("Reject this booking request? The reserved place will be released.")) {
        alert("Booking request rejected (placeholder).");
        card.remove();
      }
      return;
    }

    // Cancel booking
    if (button.classList.contains("btn-cancel-booking")) {
      if (confirm("Cancel this confirmed booking? A full simulated refund will be issued.")) {
        alert("Booking cancelled and refund simulated (placeholder).");
      }
      return;
    }

    // Rate student
    if (button.classList.contains("btn-rate")) {
      alert("Rating student form will open here (placeholder).");
    }
  });
});