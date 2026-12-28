document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".settings-card");
  const cancelBtn = document.querySelector(".btn-cancel");
  const avatarDisplay = document.getElementById("avatarDisplay");
  const avatarWrapper = document.querySelector(".avatar-wrapper");
  const photoInput = document.getElementById("photoInput");

  // Open file picker when clicking avatar
  if (avatarWrapper && photoInput) {
    avatarWrapper.addEventListener("click", () => {
      photoInput.click();
    });

    photoInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;

      if (!["image/png", "image/jpeg"].includes(file.type)) {
        alert("Profile photo must be JPG or PNG.");
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        avatarDisplay.innerHTML = `<img src="${ev.target.result}" alt="Landlord photo" />`;
      };
      reader.readAsDataURL(file);
    });
  }

  // Submit
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const phone = document.getElementById("phone")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const egyptPhoneRegex = /^(010|011|012|015)[0-9]{8}$/;

      if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      if (!egyptPhoneRegex.test(phone.replace(/\s+/g, ""))) {
        alert("Phone number must be 11 digits and start with 010, 011, 012, or 015.");
        return;
      }

      alert("Landlord details saved successfully! 💾");
    });
  }

  // Cancel
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to discard changes?")) {
        form.reset();
        avatarDisplay.textContent = "AM";
      }
    });
  }
});