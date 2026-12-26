/* Transactions list, filters and transaction details — extracted from the original app.js */
// 9. TRANSACTIONS MODULE
function renderTransactionsTable() {
  const search = document.getElementById("tx-search-input").value.trim().toLowerCase();
  const risk = document.getElementById("tx-risk-filter").value;
  const wallet = document.getElementById("tx-wallet-filter").value;
  const status = document.getElementById("tx-status-filter").value;

  const filtered = APP_DATA.transactions.filter(tx => {
    const matchSearch = !search || tx.id.toLowerCase().includes(search) || tx.user.toLowerCase().includes(search);
    const matchRisk = risk === "all" || tx.riskLevel === risk;
    const matchWallet = wallet === "all" || tx.wallet === wallet;
    const matchStatus = status === "all" || tx.status === status;
    return matchSearch && matchRisk && matchWallet && matchStatus;
  });

  const wrapper = document.getElementById("tx-table-wrapper");
  const empty = document.getElementById("tx-empty-state");

  if (filtered.length === 0) {
    wrapper.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  wrapper.classList.remove("hidden");
  empty.classList.add("hidden");

  document.getElementById("transactions-tbody").innerHTML = filtered.map(tx => `
    <tr>
      <td class="mono accent-text"><strong>${tx.id}</strong></td>
      <td>${tx.user}</td>
      <td>${tx.wallet}</td>
      <td><strong>${formatEGP(tx.amount)}</strong></td>
      <td>${tx.time}</td>
      <td>${getRiskBadgeHTML(tx.score, tx.riskLevel)}</td>
      <td>${getStatusBadgeHTML(tx.status)}</td>
      <td><button type="button" class="link-btn accent-link" onclick="openTransactionDetail('${tx.id}')">Inspect →</button></td>
    </tr>
  `).join("");
}

["tx-search-input", "tx-risk-filter", "tx-wallet-filter", "tx-status-filter"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderTransactionsTable);
});

function resetTxFilters() {
  document.getElementById("tx-search-input").value = "";
  document.getElementById("tx-risk-filter").value = "all";
  document.getElementById("tx-wallet-filter").value = "all";
  document.getElementById("tx-status-filter").value = "all";
  renderTransactionsTable();
}

document.getElementById("tx-reset-filters-btn").addEventListener("click", resetTxFilters);
document.getElementById("tx-empty-reset-btn").addEventListener("click", resetTxFilters);

document.getElementById("simulate-tx-loading-btn").addEventListener("click", () => {
  const skel = document.getElementById("tx-skeleton-state");
  const table = document.getElementById("tx-table-wrapper");
  table.classList.add("hidden");
  skel.classList.remove("hidden");
  setTimeout(() => {
    skel.classList.add("hidden");
    renderTransactionsTable();
  }, 900);
});

document.getElementById("export-tx-btn").addEventListener("click", () => {
  const rows = [["Transaction ID", "User", "Wallet", "Amount (EGP)", "Time", "Score", "Status"]];
  APP_DATA.transactions.forEach(t => rows.push([t.id, t.user, t.wallet, t.amount, t.time, t.score, t.status]));
  downloadCSV("FraudGuard-Transactions.csv", rows);
});

function openTransactionDetail(txId) {
  state.selectedTxId = txId;
  const tx = APP_DATA.transactions.find(t => t.id === txId) || APP_DATA.transactions[0];

  document.getElementById("txd-id").textContent = tx.id;
  document.getElementById("txd-status-badge").outerHTML = `<span id="txd-status-badge">${getStatusBadgeHTML(tx.status)}</span>`;
  document.getElementById("txd-amount").textContent = formatEGP(tx.amount);
  document.getElementById("txd-user").textContent = tx.user;
  document.getElementById("txd-wallet").textContent = tx.wallet;
  document.getElementById("txd-time").textContent = tx.time;
  document.getElementById("txd-device").textContent = tx.device;
  document.getElementById("txd-score").textContent = tx.score;
  document.getElementById("txd-score-bar").style.width = `${tx.score}%`;
  document.getElementById("txd-signals").innerHTML = tx.signals.map(s => `<li>• ${s}</li>`).join("");

  navigateTo("transaction-detail");
}

document.getElementById("back-to-tx-btn").addEventListener("click", () => navigateTo("transactions"));

document.getElementById("txd-approve-btn").addEventListener("click", () => {
  const tx = APP_DATA.transactions.find(t => t.id === state.selectedTxId);
  if (tx) tx.status = "Approved";
  openTransactionDetail(state.selectedTxId);
  showToast(`Transaction ${state.selectedTxId} approved`);
});

document.getElementById("txd-block-btn").addEventListener("click", () => {
  const tx = APP_DATA.transactions.find(t => t.id === state.selectedTxId);
  if (tx) tx.status = "Blocked";
  openTransactionDetail(state.selectedTxId);
  showToast(`Transaction ${state.selectedTxId} blocked`);
});

document.getElementById("txd-flag-case-btn").addEventListener("click", () => {
  const tx = APP_DATA.transactions.find(t => t.id === state.selectedTxId);
  if (!tx) return;
  tx.status = "Flagged";
  const newCaseId = "FG-CASE-" + (205 + APP_DATA.cases.length);
  APP_DATA.cases.unshift({
    id: newCaseId,
    txId: tx.id,
    user: tx.user,
    wallet: tx.wallet,
    amount: tx.amount,
    riskLevel: tx.riskLevel,
    score: tx.score,
    created: "24 Nov 2026",
    status: "Under Investigation",
    analyst: state.analystName,
    signals: tx.signals,
    notes: [{ author: state.analystName, time: "Just now", text: "Case created manually from transaction inspection." }]
  });
  showToast(`Created Fraud Case ${newCaseId}`);
  openCaseDetail(newCaseId);
});

// 10. FRAUD CASES MODULE & MODALS
