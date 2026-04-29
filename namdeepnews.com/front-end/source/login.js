document.addEventListener("DOMContentLoaded", () => {

  // ─── DARK MODE SYNC ──────────────────────────────────────────
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
  }

  // ─── ELEMENTS ────────────────────────────────────────────────
  const loginBtn = document.getElementById("loginBtn");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const togglePassword = document.getElementById("togglePassword");
  const errorMessage = document.getElementById("errorMessage");

  // ─── TOGGLE PASSWORD VISIBILITY ─────────────────────────────
  togglePassword.addEventListener("click", () => {
    const type = passwordInput.type === "password" ? "text" : "password";
    passwordInput.type = type;
    togglePassword.textContent = type === "password" ? "👁" : "🙈";
  });

  // ─── SHOW ERROR ──────────────────────────────────────────────
  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
  }

  function hideError() {
    errorMessage.style.display = "none";
  }

  // ─── LOGIN ───────────────────────────────────────────────────
  loginBtn.addEventListener("click", async () => {
    hideError();

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    if (!email || !password) {
      showError("Please fill in all fields.");
      return;
    }

    if (!email.includes("@")) {
      showError("Please enter a valid email address.");
      return;
    }

    loginBtn.disabled = true;
    loginBtn.textContent = "Signing in...";

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        showError(data.message || "Invalid email or password.");
        loginBtn.disabled = false;
        loginBtn.textContent = "Sign In";
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("loggedIn", "true");
      localStorage.setItem("username", data.username);

      window.location.href = "index.html";

    } catch (error) {
      showError("Something went wrong. Please try again.");
      loginBtn.disabled = false;
      loginBtn.textContent = "Sign In";
    }
  });

  // Allow pressing Enter to log in
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") loginBtn.click();
  });

});