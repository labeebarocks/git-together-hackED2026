const signupBtn = document.getElementById("signup-btn");
const loginBtn = document.getElementById("login-btn");
const errorEl = document.getElementById("error");

/* Catching error in case Electron API isn't working */
function requireAPI() {
  if (!window.electronAPI || !window.electronAPI.navigate) {
    errorEl.textContent = "Electron API not available.";
    return false;
  }
  return true;
}

/* Splash page buttom handlers */
signupBtn.addEventListener("click", async () => {
  errorEl.textContent = "";
  if (!requireAPI()) return;
  await window.electronAPI.navigate("signup");
});

loginBtn.addEventListener("click", async () => {
  errorEl.textContent = "";
  if (!requireAPI()) return;
  await window.electronAPI.navigate("login");
});