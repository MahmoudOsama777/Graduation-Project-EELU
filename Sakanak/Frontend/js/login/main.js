const API_URL = "https://localhost:7018/api/Users";

const form = document.getElementById("form-login");
const identifierInput = document.getElementById("login-identifier");
const passwordInput = document.getElementById("login-password");
const button = form.querySelector('button[type="submit"]');

const message = document.createElement("p");
message.className = "text-xs font-bold text-center";
message.setAttribute("role", "alert");
form.appendChild(message);

function showMessage(text, isError) {
  message.textContent = text;
  message.style.color = isError ? "#dc2626" : "#16a34a";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the page from reloading
  showMessage("", false);

  const identifier = identifierInput.value.trim();
  const password = passwordInput.value;

  // Validation
  if (!identifier || !password.trim()) {
    showMessage("Please enter your email/phone and password.", true);
    return;
  }

  const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
  const isPhone = /^(010|011|012|015)[0-9]{8}$/.test(identifier);

  if (!isEmail && !isPhone) {
    showMessage("Please enter a valid email address or Egyptian phone number.", true);
    return;
  }

  // The database stores phones as +20..., so 010... becomes +2010...
  const loginId = isPhone ? `+2${identifier}` : identifier;

  button.disabled = true;

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identifier: loginId, password }),
    });

    if (response.status === 401) {
      showMessage("Wrong email, phone or password.", true);
      return;
    }

    if (!response.ok) {
      showMessage(`Login failed (error ${response.status}).`, true);
      return;
    }

    const user = await response.json();
    sessionStorage.setItem("user", JSON.stringify(user));
    showMessage(`Welcome, ${user.fullName}!`, false);

    setTimeout(() => {
      window.location.href = "../../../../index.html";
    }, 1000);
  } catch (error) {
    console.error(error);
    showMessage("Can't reach the server. Check that the API is running.", true);
  } finally {
    button.disabled = false;
  }
});