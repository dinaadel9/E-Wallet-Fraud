/* Login, signup, reset password and analyst profile — extracted from the original app.js */
// 5. AUTHENTICATION FLOW (Login / Sign Up / Reset Password / Logout)
function switchAuthView(target) {
  const cards = ["login", "signup", "forgot", "check-email"];
  cards.forEach(c => {
    document.getElementById(`auth-${c}-card`).classList.toggle("hidden", c !== target);
  });
}

document.querySelectorAll("[data-auth-switch]").forEach(btn => {
  btn.addEventListener("click", () => switchAuthView(btn.dataset.authSwitch));
});

// Toggle password visibility
document.querySelectorAll(".toggle-pass-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.target);
    input.type = input.type === "password" ? "text" : "password";
  });
});

// Password strength meter on Sign Up
document.getElementById("signup-password").addEventListener("input", (e) => {
  const val = e.target.value;
  let strength = 0;
  if (val.length >= 6) strength++;
  if (val.length >= 10) strength++;
  if (/[A-Z]/.test(val) && /[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;

  const colors = ["#ef4444", "#f59e0b", "#8ce600", "#22c55e"];
  const labels = ["Weak", "Fair", "Good", "Strong"];

  for (let i = 1; i <= 4; i++) {
    const bar = document.getElementById(`s-bar-${i}`);
    bar.style.backgroundColor = i <= strength ? colors[strength - 1] : "var(--border-color)";
  }
  document.getElementById("strength-text").textContent = val ? labels[strength - 1] || "Weak" : "Enter password";
});

// Login Form Submit
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const pass = document.getElementById("login-password").value.trim();

  document.getElementById("login-email-error").textContent = email ? "" : "Work email is required";
  document.getElementById("login-password-error").textContent = pass ? "" : "Password is required";
  if (!email || !pass) return;

  enterDashboard();
  showToast(`Welcome back, ${state.analystName}`);
});

// Sign Up Form Submit
document.getElementById("signup-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const role = document.getElementById("signup-role").value;
  const pass = document.getElementById("signup-password").value;
  const confirm = document.getElementById("signup-confirm").value;
  const terms = document.getElementById("signup-terms").checked;

  let valid = true;
  document.getElementById("signup-name-error").textContent = name ? "" : "Full name is required";
  if (!name) valid = false;

  document.getElementById("signup-email-error").textContent = email.includes("@") ? "" : "Enter a valid work email";
  if (!email.includes("@")) valid = false;

  document.getElementById("signup-password-error").textContent = pass.length >= 6 ? "" : "Minimum 6 characters required";
  if (pass.length < 6) valid = false;

  document.getElementById("signup-confirm-error").textContent = pass === confirm ? "" : "Passwords do not match";
  if (pass !== confirm) valid = false;

  document.getElementById("signup-terms-error").textContent = terms ? "" : "You must accept the security policy";
  if (!terms) valid = false;

  if (!valid) return;

  state.analystName = name;
  state.analystRole = role;
  updateAnalystProfileUI(name, email, role);
  enterDashboard();
  showToast(`Account created! Welcome, ${name}`);
});

// Forgot Password Submit
document.getElementById("forgot-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("forgot-email").value.trim();
  if (!email) {
    document.getElementById("forgot-email-error").textContent = "Please enter your email address";
    return;
  }
  document.getElementById("forgot-email-error").textContent = "";
  document.getElementById("reset-sent-email").textContent = email;
  switchAuthView("check-email");
});

document.getElementById("resend-email-btn").addEventListener("click", () => {
  showToast("Reset link resent to your inbox");
});

function updateAnalystProfileUI(name, email, role) {
  const initials = name.split(" ").map(p => p[0]).join("").toUpperCase().slice(0, 2);
  document.getElementById("sidebar-user-name").textContent = name;
  document.getElementById("sidebar-user-role").textContent = role;
  document.getElementById("sidebar-avatar").textContent = initials;
  document.getElementById("set-name").value = name;
  if (email) document.getElementById("set-email").value = email;
  document.getElementById("set-role").value = role;
}

function enterDashboard() {
  document.getElementById("auth-wrapper").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  navigateTo("overview");
}

