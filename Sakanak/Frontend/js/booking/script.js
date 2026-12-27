document.addEventListener("DOMContentLoaded", () => {
  const statusBadge = document.getElementById("statusBadge");
  const statusTitle = document.getElementById("statusTitle");
  const statusSubtitle = document.getElementById("statusSubtitle");
  const infoBox = document.getElementById("infoBox");
  const infoTitle = document.getElementById("infoTitle");
  const infoText = document.getElementById("infoText");
  const cancelBtn = document.getElementById("cancelBtn");
  const exploreBtn = document.getElementById("exploreBtn");

  const cancelModal = document.getElementById("cancelModal");
  const keepRequestBtn = document.getElementById("keepRequestBtn");
  const confirmCancelBtn = document.getElementById("confirmCancelBtn");

  if (
    !statusBadge ||
    !statusTitle ||
    !statusSubtitle ||
    !infoBox ||
    !infoTitle ||
    !infoText ||
    !cancelBtn ||
    !exploreBtn ||
    !cancelModal ||
    !keepRequestBtn ||
    !confirmCancelBtn
  ) {
    return;
  }

  function openModal() {
    cancelModal.hidden = false;
    keepRequestBtn.focus();
  }

  function closeModal(restoreFocus = true) {
    cancelModal.hidden = true;
    if (restoreFocus && !cancelBtn.hidden) {
      cancelBtn.focus();
    }
  }

  function applyCancelledState() {
    // TODO: send cancel booking request to the Backend API before updating UI
    statusBadge.textContent = "Cancelled";
    statusBadge.classList.add("is-cancelled");

    statusTitle.textContent = "Booking request cancelled";
    statusSubtitle.textContent =
      "Your booking request has been cancelled and your reserved spot has been released.";

    infoBox.classList.add("is-cancelled");
    infoTitle.textContent = "Spot released";
    infoText.textContent =
      "This place is now available to other students. You can browse other listings whenever you're ready.";

    cancelBtn.hidden = true;
    exploreBtn.hidden = false;
  }

  cancelBtn.addEventListener("click", openModal);

  keepRequestBtn.addEventListener("click", () => {
    closeModal(true);
  });

  confirmCancelBtn.addEventListener("click", () => {
    closeModal(false);
    applyCancelledState();
  });

  cancelModal.addEventListener("click", (event) => {
    if (event.target === cancelModal) {
      closeModal(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !cancelModal.hidden) {
      closeModal(true);
    }
  });
});