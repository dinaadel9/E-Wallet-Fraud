/* Reports, settings and app initialization — extracted from the original app.js */
// 12. REPORTS & SETTINGS
document.getElementById("export-analytics-btn").addEventListener("click", () => {
  downloadCSV("FraudGuard-Analytics-Report.csv", [
    ["Wallet Provider", "Suspicious", "Total", "Rate"],
    ["Vodafone Cash", "118", "5420", "2.17%"],
    ["InstaPay", "74", "4190", "1.76%"],
    ["Etisalat Cash", "36", "1840", "1.95%"],
    ["WE Pay", "20", "1030", "1.94%"]
  ]);
});

document.querySelectorAll("[data-settings-tab]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-settings-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const tab = btn.dataset.settingsTab;
    ["profile", "notifications", "security"].forEach(p => {
      document.getElementById(`settings-panel-${p}`).classList.toggle("hidden", p !== tab);
    });
  });
});

document.getElementById("settings-profile-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const newName = document.getElementById("set-name").value.trim();
  const newEmail = document.getElementById("set-email").value.trim();
  if (newName) {
    state.analystName = newName;
    updateAnalystProfileUI(newName, newEmail, state.analystRole);
    showToast("Profile settings saved");
  }
});

// Initialize on load (starts cleanly on Auth Sign In screen)
switchAuthView("login");
