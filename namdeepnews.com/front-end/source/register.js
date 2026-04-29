document.addEventListener("DOMContentLoaded", () => {

  // ─── DARK MODE SYNC ──────────────────────────────────────────
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode");
  }

  // ─── ELEMENTS ────────────────────────────────────────────────
  const registerBtn = document.getElementById("registerBtn");
  const usernameInput = document.getElementById("username");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const confirmPasswordInput = document.getElementById("confirmPassword");
  const togglePassword = document.getElementById("togglePassword");
  const errorMessage = document.getElementById("errorMessage");
  const successMessage = document.getElementById("successMessage");

  // ─── TOGGLE PASSWORD VISIBILITY ─────────────────────────────
  togglePassword.addEventListener("click", () => {
    const type = passwordInput.type === "password" ? "text" : "password";
    passwordInput.type = type;
    togglePassword.textContent = type === "password" ? "👁" : "🙈";
  });

  // ─── SHOW MESSAGES ───────────────────────────────────────────
  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
    successMessage.style.display = "none";
  }

  function showSuccess(message) {
    successMessage.textContent = message;
    successMessage.style.display = "block";
    errorMessage.style.display = "none";
  }

  function hideMessages() {
    errorMessage.style.display = "none";
    successMessage.style.display = "none";
  }

  // ─── REGISTER ────────────────────────────────────────────────
  registerBtn.addEventListener("click", async () => {
    hideMessages();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const confirmPassword = confirmPasswordInput.value.trim();

    // Validation
    if (!username || !email || !password || !confirmPassword) {
      showError("Please fill in all fields.");
      return;
    }

    if (username.length < 3) {
      showError("Username must be at least 3 characters.");
      return;
    }

    if (!email.includes("@")) {
      showError("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      showError("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match.");
      return;
    }

    registerBtn.disabled = true;
    registerBtn.textContent = "Creating account...";

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password })
      });

      const data = await response.json();

      if (!response.ok) {
        showError(data.message || "Registration failed. Please try again.");
        registerBtn.disabled = false;
        registerBtn.textContent = "Create Account";
        return;
      }

      showSuccess("Account created successfully! Redirecting to login...");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);

    } catch (error) {
      showError("Something went wrong. Please try again.");
      registerBtn.disabled = false;
      registerBtn.textContent = "Create Account";
    }
  });

  // Allow pressing Enter to register
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") registerBtn.click();
  });

});