/* Dark/light theme switching — extracted from the original app.js */
// 4. THEME SWITCHING (Dark / Light)
function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", state.theme);

  const label = state.theme === "dark" ? "☀️ Light" : "🌙 Dark";
  const authLabel = state.theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode";

  document.getElementById("theme-toggle-text").textContent = label;
  document.getElementById("auth-theme-label").textContent = authLabel;
  renderAllCharts();
}

document.getElementById("theme-toggle-btn").addEventListener("click", toggleTheme);
document.getElementById("auth-theme-toggle").addEventListener("click", toggleTheme);

