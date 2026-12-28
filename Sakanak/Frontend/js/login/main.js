document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("form-login");
  const identifierInput = document.getElementById("login-identifier");
  const passwordInput = document.getElementById("login-password");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const identifier = identifierInput.value.trim();
      const password = passwordInput.value.trim();

      if (!identifier || !password) {
        alert("Please enter your email/phone and password.");
        return;
      }

      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
      const isPhone = /^(010|011|012|015)[0-9]{8}$/.test(identifier);

      if (!isEmail && !isPhone) {
        alert("Please enter a valid email address or Egyptian phone number.");
        return;
      }

      alert("Logged in successfully!");
    });
  }
});