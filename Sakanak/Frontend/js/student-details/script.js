document.addEventListener("DOMContentLoaded", () => {
  const MONTHLY_RENT = 3200;

  const pageToast = document.getElementById("pageToast");
  const roomPlace = document.getElementById("roomPlace");
  const startDate = document.getElementById("startDate");
  const rentalPeriod = document.getElementById("rentalPeriod");
  const rentFormula = document.getElementById("rentFormula");
  const totalRent = document.getElementById("totalRent");
  const bookingForm = document.getElementById("bookingForm");
  const bookingError = document.getElementById("bookingError");

  const swapPhotoBtn = document.getElementById("swapPhotoBtn");
  const smallRoomImg = document.getElementById("smallRoomImg");
  const mainRoomImg = document.getElementById("mainRoomImg");

  const bookingSuccessModal = document.getElementById("bookingSuccessModal");
  const confirmSummary = document.getElementById("confirmSummary");
  const closeSuccessModalBtn = document.getElementById("closeSuccessModalBtn");

  const messageBtn = document.getElementById("messageBtn");
  const messageModal = document.getElementById("messageModal");
  const messageForm = document.getElementById("messageForm");
  const messageInput = document.getElementById("messageInput");
  const messageError = document.getElementById("messageError");
  const closeMessageModalBtn = document.getElementById("closeMessageModalBtn");

  const reportBtn = document.getElementById("reportBtn");
  const reportModal = document.getElementById("reportModal");
  const reportForm = document.getElementById("reportForm");
  const reportReason = document.getElementById("reportReason");
  const reportDetails = document.getElementById("reportDetails");
  const reportError = document.getElementById("reportError");
  const closeReportModalBtn = document.getElementById("closeReportModalBtn");

  const landlordProfileBtn = document.getElementById("landlordProfileBtn");
  const landlordModal = document.getElementById("landlordModal");
  const closeLandlordModalBtn = document.getElementById("closeLandlordModalBtn");

  let toastTimer = null;

  function showToast(message, type = "success") {
    if (!pageToast) return;
    clearTimeout(toastTimer);
    pageToast.textContent = message;
    pageToast.className = "toast-banner";
    if (type !== "success") {
      pageToast.classList.add(`is-${type}`);
    }
    pageToast.hidden = false;
    toastTimer = setTimeout(() => {
      pageToast.hidden = true;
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
    if (restoreFocusEl && !restoreFocusEl.hidden) {
      restoreFocusEl.focus();
    }
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const parts = isoDate.split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
    const [year, month, day] = parts;
    const dateObj = new Date(year, month - 1, day);
    return dateObj.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  // --- Swap Gallery Photos ---
  if (swapPhotoBtn && smallRoomImg && mainRoomImg) {
    swapPhotoBtn.addEventListener("click", () => {
      const tempSrc = mainRoomImg.src;
      const tempAlt = mainRoomImg.alt;
      mainRoomImg.src = smallRoomImg.src;
      mainRoomImg.alt = smallRoomImg.alt;
      smallRoomImg.src = tempSrc;
      smallRoomImg.alt = tempAlt;
    });
  }

  // --- Dynamic Total Rent Calculation ---
  function updateRentSummary() {
    if (!rentalPeriod || !rentFormula || !totalRent) return;
    const months = Number(rentalPeriod.value) || 1;
    const total = months * MONTHLY_RENT;
    const monthLabel = months === 1 ? "month" : "months";
    rentFormula.textContent = `${MONTHLY_RENT.toLocaleString("en-US")} EGP / month × ${months} ${monthLabel}`;
    totalRent.textContent = `Total rent: ${total.toLocaleString("en-US")} EGP`;
  }

  updateRentSummary();
  rentalPeriod?.addEventListener("change", updateRentSummary);

  // --- Booking Form Submit ---
  if (bookingForm && roomPlace && startDate && rentalPeriod && bookingError) {
    startDate.addEventListener("input", () => {
      bookingError.hidden = true;
    });

    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      bookingError.hidden = true;

      if (!startDate.value) {
        bookingError.textContent = "Please choose a rental start date.";
        bookingError.hidden = false;
        startDate.focus();
        return;
      }

      const months = Number(rentalPeriod.value);
      if (months < 1 || months > 9) {
        bookingError.textContent = "Rental duration must be between 1 and 9 months.";
        bookingError.hidden = false;
        rentalPeriod.focus();
        return;
      }

      // TODO: send booking request payload to Backend API
      const total = months * MONTHLY_RENT;
      const monthLabel = months === 1 ? "month" : "months";
      if (confirmSummary) {
        confirmSummary.textContent = `${roomPlace.value} is reserved as Pending starting ${formatDisplayDate(
          startDate.value
        )} for ${months} ${monthLabel} (total ${total.toLocaleString(
          "en-US"
        )} EGP). After owner acceptance, you'll have 48 hours to complete the simulated payment.`;
      }

      openModal(bookingSuccessModal, closeSuccessModalBtn);
    });
  }

  closeSuccessModalBtn?.addEventListener("click", () => {
    closeModal(bookingSuccessModal, null);
  });

  bookingSuccessModal?.addEventListener("click", (event) => {
    if (event.target === bookingSuccessModal) {
      closeModal(bookingSuccessModal, null);
    }
  });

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
      messageError.hidden = true;
    });

    messageForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!messageInput.value.trim()) {
        messageError.textContent = "Please write a message before sending.";
        messageError.hidden = false;
        messageInput.focus();
        return;
      }

      // TODO: send chat message to Backend API
      messageForm.reset();
      closeModal(messageModal, messageBtn);
      showToast(
        "Message sent to Ahmed Mahmoud. Contact details are shared after confirmation.",
        "info"
      );
    });
  }

  // --- Report Listing Modal ---
  if (reportBtn && reportModal && reportForm && reportReason && reportError) {
    reportBtn.addEventListener("click", () => {
      reportError.hidden = true;
      openModal(reportModal, reportReason);
    });

    closeReportModalBtn?.addEventListener("click", () => {
      closeModal(reportModal, reportBtn);
    });

    reportModal.addEventListener("click", (event) => {
      if (event.target === reportModal) {
        closeModal(reportModal, reportBtn);
      }
    });

    reportReason.addEventListener("change", () => {
      reportError.hidden = true;
    });

    reportForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!reportReason.value) {
        reportError.textContent = "Please select a reason for reporting.";
        reportError.hidden = false;
        reportReason.focus();
        return;
      }

      // TODO: send listing report (reportReason.value, reportDetails.value) to Backend API
      reportForm.reset();
      closeModal(reportModal, reportBtn);
      showToast("Report submitted. Our team will review this listing.", "danger");
    });
  }

  // --- Public Landlord Profile Modal ---
  if (landlordProfileBtn && landlordModal) {
    landlordProfileBtn.addEventListener("click", () => {
      openModal(landlordModal, closeLandlordModalBtn);
    });

    closeLandlordModalBtn?.addEventListener("click", () => {
      closeModal(landlordModal, landlordProfileBtn);
    });

    landlordModal.addEventListener("click", (event) => {
      if (event.target === landlordModal) {
        closeModal(landlordModal, landlordProfileBtn);
      }
    });
  }

  // --- Close open modals with Escape ---
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (bookingSuccessModal && !bookingSuccessModal.hidden) {
      closeModal(bookingSuccessModal, null);
    } else if (messageModal && !messageModal.hidden) {
      closeModal(messageModal, messageBtn);
    } else if (reportModal && !reportModal.hidden) {
      closeModal(reportModal, reportBtn);
    } else if (landlordModal && !landlordModal.hidden) {
      closeModal(landlordModal, landlordProfileBtn);
    }
  });
});