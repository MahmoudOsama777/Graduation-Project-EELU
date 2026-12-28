document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".settings-card");
  const cancelBtn = document.querySelector(".btn-cancel");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("email")?.value.trim() || "";
      const phone = document.getElementById("phone")?.value.trim() || "";
      const budget = Number(document.getElementById("budget")?.value || 0);

      // Validations according to SRS
      const eduEmailRegex = /^[^\s@]+@[^\s@]+\.edu(\.[a-z]{2,})?$/i;
      const egyptPhoneRegex = /^(010|011|012|015)[0-9]{8}$/;

      if (!eduEmailRegex.test(email)) {
        alert("Please enter a valid university email ending with .edu");
        return;
      }

      if (!egyptPhoneRegex.test(phone.replace(/\s+/g, ""))) {
        alert("Phone number must be 11 digits and start with 010, 011, 012, or 015.");
        return;
      }

      if (budget <= 0 || budget > 10000) {
        alert("Monthly budget must be greater than 0 and not exceed 10,000 EGP.");
        return;
      }

      alert("Student preferences saved successfully! 💾");
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to discard changes?")) {
        form.reset();
      }
    });
  }
});