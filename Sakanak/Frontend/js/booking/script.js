document.addEventListener("DOMContentLoaded", () => {
  initBookingStatusPage();
  initMyBookingsPage();
});

/* ===== 1. Booking Status Page (booking-student-status.html) ===== */
function initBookingStatusPage() {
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
}

/* ===== 2. My Bookings Page (booking-student.html / body.page2) ===== */
function initMyBookingsPage() {
  if (!document.body.classList.contains("page2")) {
    return;
  }

  const bookingToast = document.getElementById("bookingToast");

  const activeStatusBadge = document.getElementById("activeStatusBadge");
  const activeBookingLabel = document.getElementById("activeBookingLabel");
  const paymentBox = document.getElementById("paymentBox");
  const paymentTitle = document.getElementById("paymentTitle");
  const paymentText = document.getElementById("paymentText");

  const messageBtn = document.getElementById("messageBtn");
  const cancelBookingBtn = document.getElementById("cancelBookingBtn");
  const browseMoreBtn = document.getElementById("browseMoreBtn");
  const rateBtn = document.getElementById("rateBtn");

  const messageModal = document.getElementById("messageModal");
  const messageForm = document.getElementById("messageForm");
  const messageInput = document.getElementById("messageInput");
  const messageError = document.getElementById("messageError");
  const closeMessageModalBtn = document.getElementById("closeMessageModalBtn");

  const cancelBookingModal = document.getElementById("cancelBookingModal");
  const keepBookingBtn = document.getElementById("keepBookingBtn");
  const confirmCancelBookingBtn = document.getElementById(
    "confirmCancelBookingBtn"
  );

  const ratingModal = document.getElementById("ratingModal");
  const ratingForm = document.getElementById("ratingForm");
  const starButtons = [...document.querySelectorAll(".star-btn")];
  const ratingError = document.getElementById("ratingError");
  const reviewInput = document.getElementById("reviewInput");
  const closeRatingModalBtn = document.getElementById("closeRatingModalBtn");

  let toastTimer = null;
  let selectedRating = 0;

  function showToastBanner(message, type = "success") {
    if (!bookingToast) return;
    clearTimeout(toastTimer);
    bookingToast.textContent = message;
    bookingToast.className = "toast-banner";
    if (type !== "success") {
      bookingToast.classList.add(`is-${type}`);
    }
    bookingToast.hidden = false;
    toastTimer = setTimeout(() => {
      bookingToast.hidden = true;
    }, 4500);
  }

  function openModal(modal, focusTarget) {
    if (!modal) return;
    modal.hidden = false;
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(modal, restoreFocusEl) {
    if (!modal) return;
    modal.hidden = true;
    if (restoreFocusEl && !restoreFocusEl.hidden && !restoreFocusEl.disabled) {
      restoreFocusEl.focus();
    }
  }

  // --- Message Landlord Modal ---
  if (messageBtn && messageModal && messageForm && messageInput && messageError) {
    messageBtn.addEventListener("click", () => {
      messageError.hidden = true;
      openModal(messageModal, messageInput);
    });

    closeMessageModalBtn?.addEventListener("click", () => {
      closeModal(messageModal, messageBtn);
    });

    messageModal.addEventListener("click", (event) => {
      if (event.target === messageModal) {
        closeModal(messageModal, messageBtn);
      }
    });

    messageInput.addEventListener("input", () => {
      if (!messageError.hidden) messageError.hidden = true;
    });

    messageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const text = messageInput.value.trim();
      if (!text) {
        messageError.textContent = "Please write a message before sending.";
        messageError.hidden = false;
        messageInput.focus();
        return;
      }

      // TODO: send message to the Backend chat API
      messageForm.reset();
      closeModal(messageModal, messageBtn);
      showToastBanner("Message sent to Ahmed Mahmoud.", "info");
    });
  }

  // --- Cancel Confirmed Booking Modal ---
  if (
    cancelBookingBtn &&
    cancelBookingModal &&
    keepBookingBtn &&
    confirmCancelBookingBtn
  ) {
    cancelBookingBtn.addEventListener("click", () => {
      openModal(cancelBookingModal, keepBookingBtn);
    });

    keepBookingBtn.addEventListener("click", () => {
      closeModal(cancelBookingModal, cancelBookingBtn);
    });

    cancelBookingModal.addEventListener("click", (event) => {
      if (event.target === cancelBookingModal) {
        closeModal(cancelBookingModal, cancelBookingBtn);
      }
    });

    confirmCancelBookingBtn.addEventListener("click", () => {
      // TODO: send booking cancellation & simulated refund request to Backend API
      closeModal(cancelBookingModal, browseMoreBtn);

      if (activeStatusBadge) {
        activeStatusBadge.textContent = "Cancelled";
        activeStatusBadge.classList.add("is-cancelled");
      }
      if (activeBookingLabel) {
        activeBookingLabel.textContent = "CANCELLED BOOKING";
        activeBookingLabel.classList.add("is-cancelled");
      }
      if (paymentBox) paymentBox.classList.add("is-cancelled");
      if (paymentTitle) paymentTitle.textContent = "Simulated refund initiated";
      if (paymentText) {
        paymentText.textContent =
          "9,600 EGP (Transaction SIM-20260820-014) is marked for simulated refund. Place 2A has been released and no money was transferred.";
      }

      if (messageBtn) messageBtn.hidden = true;
      cancelBookingBtn.hidden = true;
      if (browseMoreBtn) browseMoreBtn.hidden = false;

      showToastBanner(
        "Booking cancelled. A simulated refund of 9,600 EGP has been initiated.",
        "danger"
      );
    });
  }

  // --- Rate Your Stay Modal ---
  function paintStars(count) {
    starButtons.forEach((btn) => {
      const value = Number(btn.dataset.value);
      btn.classList.toggle("is-active", value <= count);
      btn.setAttribute("aria-pressed", String(value <= selectedRating));
    });
  }

  if (rateBtn && ratingModal && ratingForm && starButtons.length && ratingError) {
    rateBtn.addEventListener("click", () => {
      if (rateBtn.disabled) return;
      ratingError.hidden = true;
      paintStars(selectedRating);
      openModal(ratingModal, starButtons[0]);
    });

    closeRatingModalBtn?.addEventListener("click", () => {
      closeModal(ratingModal, rateBtn);
    });

    ratingModal.addEventListener("click", (event) => {
      if (event.target === ratingModal) {
        closeModal(ratingModal, rateBtn);
      }
    });

    starButtons.forEach((btn) => {
      btn.addEventListener("mouseenter", () => {
        paintStars(Number(btn.dataset.value));
      });
      btn.addEventListener("mouseleave", () => {
        paintStars(selectedRating);
      });
      btn.addEventListener("click", () => {
        selectedRating = Number(btn.dataset.value);
        ratingError.hidden = true;
        paintStars(selectedRating);
      });
    });

    ratingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (selectedRating < 1) {
        ratingError.textContent = "Please choose a star rating before submitting.";
        ratingError.hidden = false;
        return;
      }

      // TODO: send rating & reviewInput.value.trim() to the Backend API
      const submittedStars = selectedRating;
      ratingForm.reset();
      closeModal(ratingModal, null);
      rateBtn.textContent = `Rated (${submittedStars}/5) ★`;
      rateBtn.classList.add("is-rated");
      rateBtn.disabled = true;

      showToastBanner(
        `Thanks! Your ${submittedStars}-star review for Campus flat · Abbassia was saved.`
      );
    });
  }

  // --- Close any open modal with Escape ---
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (messageModal && !messageModal.hidden) {
      closeModal(messageModal, messageBtn);
    } else if (cancelBookingModal && !cancelBookingModal.hidden) {
      closeModal(cancelBookingModal, cancelBookingBtn);
    } else if (ratingModal && !ratingModal.hidden) {
      closeModal(ratingModal, rateBtn);
    }
  });
}