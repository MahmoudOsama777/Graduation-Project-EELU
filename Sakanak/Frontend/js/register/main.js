
const API_URL = "https://localhost:7018/api/Students";


const studentForm = document.getElementById("student-form");
const landlordForm = document.getElementById("landlord-form");
const studentTab = document.getElementById("tab-student");
const landlordTab = document.getElementById("tab-landlord");
const subtitle = document.getElementById("form-subtitle");

function showForm(isStudent) {
  studentForm.classList.toggle("hidden", !isStudent);
  landlordForm.classList.toggle("hidden", isStudent);
  studentTab.classList.toggle("active", isStudent);
  landlordTab.classList.toggle("active", !isStudent);
  subtitle.textContent = isStudent ? "Create a student account" : "Create a landlord account";
}

studentTab.addEventListener("click", () => showForm(true));
landlordTab.addEventListener("click", () => showForm(false));

// ---------- Student registration ----------
const button = studentForm.querySelector('button[type="submit"]');

const message = document.createElement("p");
message.setAttribute("role", "alert");
message.style.textAlign = "center";
button.after(message);

function showMessage(text, isError) {
  message.textContent = text;
  message.style.color = isError ? "#dc2626" : "#16a34a";
}

const getValue = (id) => document.getElementById(id).value.trim();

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

studentForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  showMessage("", false);

  const fullName = getValue("student-name");
  const email = getValue("student-email");
  const phone = getValue("student-phone");
  const birthdate = getValue("student-dob");
  const gender = getValue("student-gender");
  const university = getValue("student-university");
  const college = getValue("student-college");
  const governorate = getValue("student-governorate");
  const password = document.getElementById("student-password").value;
  const confirmPassword = document.getElementById("student-confirm-password").value;

  // Validation
  if (!fullName || !email || !phone || !birthdate || !gender ||
      !university || !college || !governorate || !password.trim()) {
    return showMessage("Please fill in all fields.", true);
  }
  if (!eduEmailRegex.test(email)) {
    return showMessage("Please enter a valid university email ending with .edu", true);
  }
  if (!egyptPhoneRegex.test(phone)) {
    return showMessage("Phone number must be 11 digits and start with 010, 011, 012, or 015.", true);
  }
  if (calculateAge(birthdate) <= 18) {
    return showMessage("Student age must be greater than 18.", true);
  }
  if (password.length < 8) {
    return showMessage("Password must be at least 8 characters.", true);
  }
  if (password !== confirmPassword) {
    return showMessage("Passwords do not match.", true);
  }

  button.disabled = true;

  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName,
        email: email.toLowerCase(),
        phone: `+2${phone}`, // 010... becomes +2010...
        password,
        birthdate,
        gender: gender === "male" ? "Male" : "Female",
        university,
        college,
        governorate,
      }),
    });

    if (!response.ok) {
      return showMessage(await readError(response), true);
    }

    showMessage("Account created! Redirecting to login...", false);
    studentForm.reset();

    setTimeout(() => {
      window.location.href = "../login/login.html";
    }, 1500);
  } catch (error) {
    console.error(error);
    showMessage("Can't reach the server. Check that the API is running.", true);
  } finally {
    button.disabled = false;
  }
});

// ---------- Landlord (validation only, no API yet) ----------
const landlordButton = landlordForm.querySelector('button[type="submit"]');

const landlordMessage = document.createElement("p");
landlordMessage.setAttribute("role", "alert");
landlordMessage.style.textAlign = "center";
landlordButton.after(landlordMessage);

function showLandlordMessage(text) {
  landlordMessage.textContent = text;
  landlordMessage.style.color = "#dc2626";
}

landlordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  showLandlordMessage("");

  const name = getValue("landlord-name");
  const email = getValue("landlord-email");
  const phone = getValue("landlord-phone");
  const password = document.getElementById("landlord-password").value;
  const confirmPassword = document.getElementById("landlord-confirm-password").value;

  if (!name || !email || !phone) {
    return showLandlordMessage("Please fill in all required fields.");
  }
  if (!emailRegex.test(email)) {
    return showLandlordMessage("Please enter a valid email address.");
  }
  if (!egyptPhoneRegex.test(phone)) {
    return showLandlordMessage("Phone number must be 11 digits and start with 010, 011, 012, or 015.");
  }
  if (password.length < 8) {
    return showLandlordMessage("Password must be at least 8 characters.");
  }
  if (password !== confirmPassword) {
    return showLandlordMessage("Passwords do not match!");
  }

  showLandlordMessage("Landlord registration is not available yet.");
});

showForm(true);

// The API returns either plain text or a validation object
async function readError(response) {
  const text = await response.text();
  try {
    const data = JSON.parse(text);
    if (data.errors) return Object.values(data.errors).flat().join(" ");
  } catch {
    // plain text
  }
  return response.status < 500 && text ? text : `Registration failed (error ${response.status}).`;
}