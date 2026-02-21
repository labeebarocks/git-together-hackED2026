const form = document.getElementById("signup-form");
const backBtn = document.getElementById("back-btn");
const errorEl = document.getElementById("error");

backBtn.addEventListener("click", async () => {
  errorEl.textContent = "";
  await window.electronAPI.navigate("index");
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  errorEl.textContent = "";

  const name = document.getElementById("name").value.trim();
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value;

  if (!name || !username || !password) {
    errorEl.textContent = "Please fill out all fields.";
    return;
  }

  try {
    const result = await window.electronAPI.signup({ name, username, password });

    if (!result?.ok) {
      errorEl.textContent = result?.error || "Signup failed.";
      return;
    }

    // Redirect to main page after signup
    await window.electronAPI.navigate("main");
  } catch (err) {
    errorEl.textContent = err?.message || "Signup failed.";
  }
});