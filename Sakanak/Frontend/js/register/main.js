document.addEventListener("DOMContentLoaded", () => {
  const studentForm = document.getElementById("student-form");
  const landlordForm = document.getElementById("landlord-form");
  const studentTab = document.getElementById("tab-student");
  const landlordTab = document.getElementById("tab-landlord");
  const formSubtitle = document.getElementById("form-subtitle");

  function switchRole(role) {
    const isStudent = role === "student";

    studentForm.classList.toggle("hidden", !isStudent);
    landlordForm.classList.toggle("hidden", isStudent);

    studentTab.classList.toggle("active", isStudent);
    landlordTab.classList.toggle("active", !isStudent);

    formSubtitle.textContent = isStudent
      ? "Create a student account"
      : "Create a landlord account";
  }

  studentTab.addEventListener("click", () => switchRole("student"));
  landlordTab.addEventListener("click", () => switchRole("landlord"));

  // ===== Validation helpers =====
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const eduEmailRegex = /^[^\s@]+@[^\s@]+\.edu(\.[a-z]{2,})?$/i;
  const egyptPhoneRegex = /^(010|011|012|015)[0-9]{8}$/;

  function calculateAge(dateString) {
    const birthDate = new Date(dateString);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  // ===== Student Submit =====
  studentForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("student-name").value.trim();
    const email = document.getElementById("student-email").value.trim();
    const phone = document.getElementById("student-phone").value.trim();
    const dob = document.getElementById("student-dob").value;
    const gender = document.getElementById("student-gender").value;
    const university = document.getElementById("student-university").value.trim();
    const college = document.getElementById("student-college").value.trim();
    const governorate = document.getElementById("student-governorate").value.trim();
    const password = document.getElementById("student-password").value;
    const confirmPassword = document.getElementById("student-confirm-password").value;

    if (!name || !email || !phone || !dob || !gender || !university || !college || !governorate) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!eduEmailRegex.test(email)) {
      alert("Please enter a valid university email ending with .edu");
      return;
    }

    if (!egyptPhoneRegex.test(phone)) {
      alert("Phone number must be 11 digits and start with 010, 011, 012, or 015.");
      return;
    }

    if (calculateAge(dob) <= 18) {
      alert("Student age must be greater than 18.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Student account created successfully!");
    studentForm.reset();
  });

  // ===== Landlord Submit =====
  landlordForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("landlord-name").value.trim();
    const email = document.getElementById("landlord-email").value.trim();
    const phone = document.getElementById("landlord-phone").value.trim();
    const password = document.getElementById("landlord-password").value;
    const confirmPassword = document.getElementById("landlord-confirm-password").value;

    if (!name || !email || !phone) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    if (!egyptPhoneRegex.test(phone)) {
      alert("Phone number must be 11 digits and start with 010, 011, 012, or 015.");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Landlord account created successfully!");
    landlordForm.reset();
  });

  switchRole("student");
});