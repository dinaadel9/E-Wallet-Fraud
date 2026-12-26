/* Global search and notification interactions — extracted from the original app.js */
// 7. GLOBAL SEARCH & NOTIFICATIONS
document.getElementById("global-search-input").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  const dropdown = document.getElementById("global-search-dropdown");

  if (!q) {
    dropdown.classList.add("hidden");
    return;
  }

  const results = [];
  APP_DATA.transactions.forEach(tx => {
    if (tx.id.toLowerCase().includes(q) || tx.user.toLowerCase().includes(q)) {
      results.push({ type: "Transaction", label: `${tx.id} — ${tx.user} (${formatEGP(tx.amount)})`, action: () => openTransactionDetail(tx.id) });
    }
  });
  APP_DATA.cases.forEach(c => {
    if (c.id.toLowerCase().includes(q) || c.user.toLowerCase().includes(q)) {
      results.push({ type: "Fraud Case", label: `${c.id} — ${c.user} (${c.status})`, action: () => openCaseDetail(c.id) });
    }
  });
  APP_DATA.users.forEach(u => {
    if (u.id.toLowerCase().includes(q) || u.name.toLowerCase().includes(q)) {
      results.push({ type: "User", label: `${u.id} — ${u.name}`, action: () => openUserDetail(u.id) });
    }
  });

  if (results.length === 0) {
    dropdown.innerHTML = `<div class="search-result-item"><span>No matching records found</span></div>`;
  } else {
    dropdown.innerHTML = results.map((r, i) => `
      <div class="search-result-item" data-search-idx="${i}">
        <span>${r.label}</span>
        <span class="badge badge-neutral">${r.type}</span>
      </div>
    `).join("");

    dropdown.querySelectorAll("[data-search-idx]").forEach(el => {
      el.addEventListener("click", () => {
        results[el.dataset.searchIdx].action();
        dropdown.classList.add("hidden");
        e.target.value = "";
      });
    });
  }
  dropdown.classList.remove("hidden");
});

// Notifications Popover
document.getElementById("notif-bell-btn").addEventListener("click", () => {
  const pop = document.getElementById("notif-popover");
  pop.classList.toggle("hidden");
  const list = document.getElementById("notif-list");
  list.innerHTML = APP_DATA.alerts.map(a => `
    <div class="notif-item">
      <strong>${a.risk} Risk (${a.score})</strong>
      <div>${a.text}</div>
    </div>
  `).join("");
});

document.getElementById("mark-all-read-btn").addEventListener("click", () => {
  document.getElementById("notif-dot").classList.add("hidden");
  document.getElementById("notif-popover").classList.add("hidden");
  showToast("All notifications marked as read");
});

// 8. OVERVIEW MODULE & SVG CHARTS
