document.addEventListener("DOMContentLoaded", () => {
  const backLogin = document.querySelector(".btn-soft");
  const createAccount = document.querySelector(".btn-primary");

  if (backLogin) {
    backLogin.addEventListener("click", () => {
      localStorage.removeItem("token");
    });
  }

  if (createAccount) {
    createAccount.addEventListener("click", () => {
      localStorage.removeItem("token");
    });
  }
});