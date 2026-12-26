/* Fraud cases, investigation details and modals — extracted from the original app.js */
function renderCasesTable() {
  const search = document.getElementById("case-search-input").value.trim().toLowerCase();
  const status = document.getElementById("case-status-filter").value;
  const risk = document.getElementById("case-risk-filter").value;

  const filtered = APP_DATA.cases.filter(c => {
    const matchSearch = !search || c.id.toLowerCase().includes(search) || c.txId.toLowerCase().includes(search) || c.user.toLowerCase().includes(search);
    const matchStatus = status === "all" || c.status === status;
    const matchRisk = risk === "all" || c.riskLevel === risk;
    return matchSearch && matchStatus && matchRisk;
  });

  document.getElementById("cases-tbody").innerHTML = filtered.map(c => `
    <tr>
      <td class="mono accent-text"><strong>${c.id}</strong></td>
      <td class="mono">${c.txId}</td>
      <td>${c.user}</td>
      <td>${getRiskBadgeHTML(c.score, c.riskLevel)}</td>
      <td><strong>${c.score}</strong></td>
      <td>${c.created}</td>
      <td>${getStatusBadgeHTML(c.status)}</td>
      <td>${c.analyst}</td>
      <td><button type="button" class="link-btn accent-link" onclick="openCaseDetail('${c.id}')">Open →</button></td>
    </tr>
  `).join("");
}

["case-search-input", "case-status-filter", "case-risk-filter"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderCasesTable);
});

document.getElementById("export-cases-btn").addEventListener("click", () => {
  const rows = [["Case ID", "Transaction ID", "User", "Score", "Status", "Analyst"]];
  APP_DATA.cases.forEach(c => rows.push([c.id, c.txId, c.user, c.score, c.status, c.analyst]));
  downloadCSV("FraudGuard-Cases.csv", rows);
});

function openCaseDetail(caseId) {
  state.selectedCaseId = caseId;
  const c = APP_DATA.cases.find(item => item.id === caseId) || APP_DATA.cases[0];

  document.getElementById("cd-id").textContent = c.id;
  document.getElementById("cd-status-badge").outerHTML = `<span id="cd-status-badge">${getStatusBadgeHTML(c.status)}</span>`;
  document.getElementById("cd-assigned-label").textContent = `Assigned to ${c.analyst}`;
  document.getElementById("cd-tx-id").textContent = c.txId;
  document.getElementById("cd-user").textContent = c.user;
  document.getElementById("cd-amount").textContent = formatEGP(c.amount);
  document.getElementById("cd-wallet").textContent = c.wallet;
  document.getElementById("cd-score").textContent = c.score;
  document.getElementById("cd-score-bar").style.width = `${c.score}%`;
  document.getElementById("cd-signals").innerHTML = c.signals.map(s => `<li>• ${s}</li>`).join("");

  document.getElementById("cd-notes-list").innerHTML = c.notes.map(n => `
    <div class="note-item">
      <div class="note-meta">${n.author} • ${n.time}</div>
      <div>${n.text}</div>
    </div>
  `).join("");

  navigateTo("case-detail");
}

document.getElementById("back-to-cases-btn").addEventListener("click", () => navigateTo("cases"));

document.getElementById("cd-add-note-btn").addEventListener("click", () => {
  const input = document.getElementById("cd-new-note-input");
  const text = input.value.trim();
  if (!text) return;
  const c = APP_DATA.cases.find(item => item.id === state.selectedCaseId);
  if (c) {
    c.notes.push({ author: state.analystName, time: "Just now", text });
    input.value = "";
    openCaseDetail(state.selectedCaseId);
    showToast("Investigation note added");
  }
});

// Modal Controls
function openModal(modalId) {
  document.getElementById("modal-backdrop").classList.remove("hidden");
  document.querySelectorAll(".modal-box").forEach(m => m.classList.add("hidden"));
  document.getElementById(modalId).classList.remove("hidden");
}

function closeAllModals() {
  document.getElementById("modal-backdrop").classList.add("hidden");
  document.querySelectorAll(".modal-box").forEach(m => m.classList.add("hidden"));
}

document.querySelectorAll(".modal-close-btn").forEach(btn => {
  btn.addEventListener("click", closeAllModals);
});

document.getElementById("open-confirm-fraud-modal").addEventListener("click", () => {
  document.getElementById("m-cf-case").textContent = state.selectedCaseId;
  openModal("modal-confirm-fraud");
});

document.getElementById("open-false-positive-modal").addEventListener("click", () => {
  document.getElementById("m-fp-case").textContent = state.selectedCaseId;
  openModal("modal-false-positive");
});

document.getElementById("open-escalate-modal").addEventListener("click", () => {
  document.getElementById("m-esc-case").textContent = state.selectedCaseId;
  openModal("modal-escalate");
});

document.getElementById("submit-confirm-fraud").addEventListener("click", () => {
  const c = APP_DATA.cases.find(item => item.id === state.selectedCaseId);
  const note = document.getElementById("m-cf-reason").value.trim() || "Confirmed fraudulent activity.";
  if (c) {
    c.status = "Confirmed Fraud";
    c.notes.push({ author: state.analystName, time: "Just now", text: `[Confirmed Fraud] ${note}` });
  }
  closeAllModals();
  openCaseDetail(state.selectedCaseId);
  showToast(`Case ${state.selectedCaseId} confirmed as fraud`);
});

document.getElementById("submit-false-positive").addEventListener("click", () => {
  const c = APP_DATA.cases.find(item => item.id === state.selectedCaseId);
  const note = document.getElementById("m-fp-reason").value.trim() || "Cleared as legitimate customer activity.";
  if (c) {
    c.status = "False Positive";
    c.notes.push({ author: state.analystName, time: "Just now", text: `[False Positive] ${note}` });
  }
  closeAllModals();
  openCaseDetail(state.selectedCaseId);
  showToast(`Case ${state.selectedCaseId} marked as false positive`);
});

document.getElementById("submit-escalate").addEventListener("click", () => {
  const c = APP_DATA.cases.find(item => item.id === state.selectedCaseId);
  const tier = document.getElementById("m-esc-team").value;
  const note = document.getElementById("m-esc-reason").value.trim() || "Escalated for specialized review.";
  if (c) {
    c.status = "Escalated";
    c.notes.push({ author: state.analystName, time: "Just now", text: `[Escalated to ${tier}] ${note}` });
  }
  closeAllModals();
  openCaseDetail(state.selectedCaseId);
  showToast(`Case escalated to ${tier}`);
});

// Logout Modal
document.getElementById("open-logout-modal-btn").addEventListener("click", () => openModal("modal-logout"));
document.getElementById("confirm-logout-btn").addEventListener("click", () => {
  closeAllModals();
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("auth-wrapper").classList.remove("hidden");
  switchAuthView("login");
  showToast("Signed out of FraudGuard");
});

