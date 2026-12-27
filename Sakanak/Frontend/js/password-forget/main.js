document.addEventListener("DOMContentLoaded", () => {
  const forgotForm = document.getElementById("forgotForm");
  const identifierInput = document.getElementById("identifier");
  const fieldMsg = document.getElementById("fieldMsg");
  const submitBtn = document.getElementById("submitBtn");
  const btnLabel = submitBtn?.querySelector(".btn-label");
  const successBox = document.getElementById("successBox");
  const successText = document.getElementById("successText");

  if (
    !forgotForm ||
    !identifierInput ||
    !fieldMsg ||
    !submitBtn ||
    !btnLabel ||
    !successBox ||
    !successText
  ) {
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const egyptPhoneRegex = /^01[0125]\d{8}$/;

  function clearError() {
    identifierInput.classList.remove("is-invalid");
    identifierInput.removeAttribute("aria-invalid");
    fieldMsg.textContent = "";
  }

  function showError(message) {
    identifierInput.classList.add("is-invalid");
    identifierInput.setAttribute("aria-invalid", "true");
    fieldMsg.textContent = message;
    successBox.hidden = true;
    identifierInput.focus();
  }

  function setLoading(isLoading) {
    submitBtn.disabled = isLoading;
    submitBtn.classList.toggle("loading", isLoading);
    submitBtn.setAttribute("aria-busy", String(isLoading));
    btnLabel.textContent = isLoading ? "Sending..." : "Send Reset Code";
  }

  function validateIdentifier(rawValue) {
    const value = rawValue.trim();

    if (!value) {
      return {
        valid: false,
        message: "Please enter your email address or phone number.",
      };
    }

    if (emailRegex.test(value)) {
      return { valid: true, type: "email", value };
    }

    const cleanedPhone = value.replace(/[\s-]/g, "");
    if (egyptPhoneRegex.test(cleanedPhone)) {
      return { valid: true, type: "phone", value: cleanedPhone };
    }

    return {
      valid: false,
      message:
        "Please enter a valid email address or Egyptian mobile number (e.g. 01012345678).",
    };
  }

  identifierInput.addEventListener("input", () => {
    if (identifierInput.classList.contains("is-invalid")) {
      clearError();
    }
  });

  forgotForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearError();
    successBox.hidden = true;

    const result = validateIdentifier(identifierInput.value);
    if (!result.valid) {
      showError(result.message);
      return;
    }

    setLoading(true);

    // Simulated frontend request until connected to the Backend API
    setTimeout(() => {
      setLoading(false);
      successText.textContent =
        result.type === "email"
          ? `We sent a password reset code to ${result.value}. Please check your email inbox.`
          : `We sent a password reset code to ${result.value}. Please check your SMS messages.`;
      successBox.hidden = false;
      forgotForm.reset();
    }, 900);
  });
});