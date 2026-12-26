/* Overview rendering and SVG charts — extracted from the original app.js */
function buildSVGChart(points, strokeColor) {
  const w = 600, h = 190, pad = 20;
  const max = Math.max(...points) * 1.1;
  const min = Math.min(...points) * 0.85;
  const coords = points.map((val, idx) => {
    const x = pad + (idx / (points.length - 1)) * (w - pad * 2);
    const y = h - pad - ((val - min) / (max - min || 1)) * (h - pad * 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const linePath = "M " + coords.join(" L ");
  const areaPath = `${linePath} L ${w - pad},${h - pad} L ${pad},${h - pad} Z`;
  const gradId = "grad_" + Math.random().toString(36).slice(2, 8);

  return `
    <svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="none">
      <defs>
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.0"/>
        </linearGradient>
      </defs>
      <path d="${areaPath}" fill="url(#${gradId})"/>
      <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="2.6" stroke-linecap="round"/>
    </svg>
  `;
}

function renderAllCharts() {
  const accent = state.theme === "dark" ? "#8ce600" : "#58b800";
  const seriesMap = {
    "7d": [42, 48, 44, 59, 64, 61, 74],
    "30d": [30, 45, 38, 62, 51, 70, 68, 79, 73, 85],
    "90d": [25, 32, 55, 41, 49, 68, 53, 72, 81, 77, 90]
  };
  document.getElementById("overview-area-chart").innerHTML = buildSVGChart(seriesMap[state.overviewRange], accent);
  renderReportsCharts();
}

function renderReportsCharts() {
  const accent = state.theme === "dark" ? "#8ce600" : "#58b800";
  document.getElementById("reports-volume-chart").innerHTML = buildSVGChart([52, 58, 54, 69, 75, 71, 86, 89], accent);
  document.getElementById("reports-fraud-chart").innerHTML = buildSVGChart([18, 29, 14, 34, 28, 39, 35, 44], "#ef4444");
}

document.querySelectorAll("#overview-range-group .seg-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#overview-range-group .seg-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.overviewRange = btn.dataset.range;
    const multiplier = state.overviewRange === "7d" ? 1 : state.overviewRange === "30d" ? 4 : 12;
    document.getElementById("ov-total-tx").textContent = (12480 * multiplier).toLocaleString();
    document.getElementById("ov-suspicious-tx").textContent = (248 * multiplier).toLocaleString();
    renderAllCharts();
  });
});

function renderOverview() {
  renderAllCharts();

  // Urgent alerts
  document.getElementById("overview-urgent-alerts").innerHTML = APP_DATA.alerts.map(a => `
    <div class="urgent-alert-row">
      <div>
        <span class="badge ${a.risk === 'Critical' ? 'badge-critical' : 'badge-high'}">${a.risk} • ${a.score}</span>
        <span style="margin-left:8px">${a.text}</span>
      </div>
      <button type="button" class="link-btn accent-link" onclick="openCaseDetail('${a.caseId}')">Investigate →</button>
    </div>
  `).join("");

  // Recent transactions
  document.getElementById("overview-recent-tx-tbody").innerHTML = APP_DATA.transactions.slice(0, 5).map(tx => `
    <tr>
      <td class="mono accent-text"><strong>${tx.id}</strong></td>
      <td>${tx.user}</td>
      <td>${tx.wallet}</td>
      <td><strong>${formatEGP(tx.amount)}</strong></td>
      <td>${tx.time}</td>
      <td>${getRiskBadgeHTML(tx.score, tx.riskLevel)}</td>
      <td>${getStatusBadgeHTML(tx.status)}</td>
      <td><button type="button" class="link-btn accent-link" onclick="openTransactionDetail('${tx.id}')">View →</button></td>
    </tr>
  `).join("");
}

document.getElementById("export-overview-btn").addEventListener("click", () => {
  downloadCSV("FraudGuard-Overview-Report.csv", [
    ["Metric", "Value"],
    ["Total Transactions", "12480"],
    ["Suspicious Transactions", "248"],
    ["Active Fraud Cases", "32"],
    ["Confirmed Fraud", "18"]
  ]);
});

