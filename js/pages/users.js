/* Users list, filters and user details — extracted from the original app.js */
// 11. USERS MODULE
function renderUsersTable() {
  const search = document.getElementById("user-search-input").value.trim().toLowerCase();
  const wallet = document.getElementById("user-wallet-filter").value;
  const status = document.getElementById("user-status-filter").value;

  const filtered = APP_DATA.users.filter(u => {
    const matchSearch = !search || u.name.toLowerCase().includes(search) || u.id.toLowerCase().includes(search) || u.phone.includes(search);
    const matchWallet = wallet === "all" || u.wallets.includes(wallet);
    const matchStatus = status === "all" || u.status === status;
    return matchSearch && matchWallet && matchStatus;
  });

  const wrapper = document.getElementById("users-table-wrapper");
  const empty = document.getElementById("users-empty-state");

  if (filtered.length === 0) {
    wrapper.classList.add("hidden");
    empty.classList.remove("hidden");
    return;
  }

  wrapper.classList.remove("hidden");
  empty.classList.add("hidden");

  document.getElementById("users-tbody").innerHTML = filtered.map(u => `
    <tr>
      <td class="mono accent-text"><strong>${u.id}</strong></td>
      <td><strong>${u.name}</strong></td>
      <td>${u.wallets.join(", ")}</td>
      <td>${u.registered}</td>
      <td>${u.transactionsCount}</td>
      <td>${u.suspiciousCount}</td>
      <td>${getStatusBadgeHTML(u.status)}</td>
      <td><button type="button" class="link-btn accent-link" onclick="openUserDetail('${u.id}')">View profile →</button></td>
    </tr>
  `).join("");
}

["user-search-input", "user-wallet-filter", "user-status-filter"].forEach(id => {
  document.getElementById(id).addEventListener("input", renderUsersTable);
});

function resetUserFilters() {
  document.getElementById("user-search-input").value = "";
  document.getElementById("user-wallet-filter").value = "all";
  document.getElementById("user-status-filter").value = "all";
  renderUsersTable();
}

document.getElementById("user-reset-btn").addEventListener("click", resetUserFilters);
document.getElementById("user-empty-reset-btn").addEventListener("click", resetUserFilters);

document.getElementById("export-users-btn").addEventListener("click", () => {
  const rows = [["User ID", "Name", "Wallets", "Registered", "Transactions", "Suspicious", "Status"]];
  APP_DATA.users.forEach(u => rows.push([u.id, u.name, u.wallets.join(" | "), u.registered, u.transactionsCount, u.suspiciousCount, u.status]));
  downloadCSV("FraudGuard-Users.csv", rows);
});

function openUserDetail(userId) {
  state.selectedUserId = userId;
  const u = APP_DATA.users.find(item => item.id === userId) || APP_DATA.users[0];

  document.getElementById("ud-initials").textContent = u.initials;
  document.getElementById("ud-name").textContent = u.name;
  document.getElementById("ud-status-badge").outerHTML = `<span id="ud-status-badge">${getStatusBadgeHTML(u.status)}</span>`;
  document.getElementById("ud-meta").textContent = `User ID: ${u.id} • Registered ${u.registered}`;

  document.getElementById("ud-total-tx").textContent = u.transactionsCount;
  document.getElementById("ud-total-vol").textContent = u.totalVolume;
  document.getElementById("ud-suspicious").textContent = u.suspiciousCount;
  document.getElementById("ud-fraud-count").textContent = u.fraudCasesCount;

  document.getElementById("ud-info-name").textContent = u.name;
  document.getElementById("ud-info-id").textContent = u.id;
  document.getElementById("ud-info-phone").textContent = u.phone;

  const restrictBtn = document.getElementById("ud-toggle-restrict-btn");
  if (u.status === "Restricted") {
    restrictBtn.textContent = "Activate wallet access";
    restrictBtn.className = "btn btn-primary";
  } else {
    restrictBtn.textContent = "Restrict wallet access";
    restrictBtn.className = "btn btn-danger";
  }

  document.getElementById("ud-wallets-list").innerHTML = u.walletDetails.map(w => `
    <div class="wallet-pill">
      <div>
        <strong>${w.provider}</strong>
        <div class="card-sub mono">${w.number}</div>
      </div>
      ${getStatusBadgeHTML(w.state)}
    </div>
  `).join("");

  document.getElementById("ud-security-log").innerHTML = u.securityActivity.map(act => `<li>${act}</li>`).join("");

  const userTxs = APP_DATA.transactions.filter(t => t.userId === u.id);
  const displayTxs = userTxs.length ? userTxs : APP_DATA.transactions.slice(0, 3);
  document.getElementById("ud-recent-tx-tbody").innerHTML = displayTxs.map(tx => `
    <tr>
      <td class="mono accent-text">${tx.id}</td>
      <td><strong>${formatEGP(tx.amount)}</strong></td>
      <td>${tx.time}</td>
      <td>${getRiskBadgeHTML(tx.score, tx.riskLevel)}</td>
      <td>${getStatusBadgeHTML(tx.status)}</td>
    </tr>
  `).join("");

  navigateTo("user-detail");
}

document.getElementById("back-to-users-btn").addEventListener("click", () => navigateTo("users"));

document.getElementById("ud-toggle-restrict-btn").addEventListener("click", () => {
  const u = APP_DATA.users.find(item => item.id === state.selectedUserId);
  if (!u) return;
  if (u.status === "Restricted") {
    u.status = "Active";
    u.securityActivity.unshift("✅ Wallet access restored by " + state.analystName + " — Just now");
    showToast(`Wallet access activated for ${u.name}`);
  } else {
    u.status = "Restricted";
    u.securityActivity.unshift("⛔ Wallet access restricted by " + state.analystName + " — Just now");
    showToast(`Wallet access restricted for ${u.name}`);
  }
  openUserDetail(state.selectedUserId);
});

document.getElementById("ud-export-history-btn").addEventListener("click", () => {
  showToast(`Exported transaction history for ${state.selectedUserId}`);
});

