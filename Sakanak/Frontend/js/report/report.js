document.addEventListener("DOMContentLoaded", () => {
  const listingTitleEl = document.getElementById("listingTitle");
  const listingMetaEl = document.getElementById("listingMeta");
  const reportForm = document.getElementById("reportForm");
  const reportReason = document.getElementById("reportReason");
  const reportDetails = document.getElementById("reportDetails");
  const reportError = document.getElementById("reportError");
  const backToListingBtn = document.getElementById("backToListingBtn");

  const reportSuccessModal = document.getElementById("reportSuccessModal");
  const reportSuccessSummary = document.getElementById("reportSuccessSummary");
  const modalBackBtn = document.getElementById("modalBackBtn");

  // Populate listing info dynamically if passed via query params
  const params = new URLSearchParams(window.location.search);
  const customTitle = params.get("title")?.trim();
  const customLocation = params.get("location")?.trim();
  const customPrice = params.get("price")?.trim();
  const customReason = params.get("reason")?.trim();
  const customBack = params.get("back")?.trim();

  if (customTitle && listingTitleEl) {
    listingTitleEl.textContent = customTitle;
  }

  if ((customLocation || customPrice) && listingMetaEl) {
    const locationPart = customLocation || "Nasr City, Cairo";
    const pricePart = customPrice
      ? `Listed at ${customPrice} EGP/month`
      : "Listed at 2,800 EGP/month";
    listingMetaEl.textContent = `${locationPart} · ${pricePart}`;
  }

  if (customReason && reportReason) {
    reportReason.value = customReason;
  }

  // Only allow safe relative navigation paths for the Back link
  if (
    customBack &&
    !customBack.startsWith("http") &&
    !customBack.startsWith("//") &&
    !customBack.toLowerCase().startsWith("javascript:")
  ) {
    if (backToListingBtn) backToListingBtn.setAttribute("href", customBack);
    if (modalBackBtn) modalBackBtn.setAttribute("href", customBack);
  }

  function showError(message, focusEl) {
    if (!reportError) return;
    reportError.textContent = message;
    reportError.hidden = false;
    focusEl?.focus();
  }

  function clearError() {
    if (!reportError) return;
    reportError.textContent = "";
    reportError.hidden = true;
  }

  function closeSuccessModal() {
    if (!reportSuccessModal) return;
    reportSuccessModal.hidden = true;
    reportDetails?.focus();
  }

  reportReason?.addEventListener("input", clearError);
  reportDetails?.addEventListener("input", clearError);

  reportForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    clearError();

    const reasonText = reportReason?.value.trim() || "";
    const detailsText = reportDetails?.value.trim() || "";

    if (!reasonText) {
      showError("Please enter a reason for reporting this listing.", reportReason);
      return;
    }

    if (detailsText.length < 10) {
      showError(
        "Please describe what seems wrong in at least 10 characters.",
        reportDetails
      );
      return;
    }

    // TODO: send report payload { listing, reason: reasonText, details: detailsText } to Backend API
    const listingName = listingTitleEl?.textContent?.trim() || "this listing";

    if (reportSuccessSummary) {
      reportSuccessSummary.textContent = `Your report for “${listingName}” (${reasonText}) has been sent to administrators for review. The listing stays visible unless an administrator removes it.`;
    }

    if (reportSuccessModal) {
      reportSuccessModal.hidden = false;
      modalBackBtn?.focus();
    }

    if (reportDetails) reportDetails.value = "";
  });

  reportSuccessModal?.addEventListener("click", (event) => {
    if (event.target === reportSuccessModal) {
      closeSuccessModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      reportSuccessModal &&
      !reportSuccessModal.hidden
    ) {
      closeSuccessModal();
    }
  });
});