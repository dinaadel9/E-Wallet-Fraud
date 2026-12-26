/* Shared formatting, badges, toast and CSV helpers — extracted from the original app.js */
// 3. UTILITY FUNCTIONS
function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

function formatEGP(amount) {
  return "EGP " + Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function getRiskBadgeHTML(score, level) {
  const map = {
    critical: { cls: "badge-critical", label: "Critical" },
    high: { cls: "badge-high", label: "High" },
    medium: { cls: "badge-medium", label: "Medium" },
    low: { cls: "badge-low", label: "Low" }
  };
  const info = map[level] || map.low;
  return `<span class="badge ${info.cls}">${info.label} • ${score}</span>`;
}

function getStatusBadgeHTML(status) {
  const s = status.toLowerCase();
  if (s.includes("confirmed") || s.includes("blocked") || s.includes("restricted")) {
    return `<span class="badge badge-critical">${status}</span>`;
  }
  if (s.includes("flagged") || s.includes("escalated") || s.includes("investigation")) {
    return `<span class="badge badge-high">${status}</span>`;
  }
  if (s.includes("review") || s.includes("awaiting")) {
    return `<span class="badge badge-medium">${status}</span>`;
  }
  return `<span class="badge badge-low">${status}</span>`;
}

function downloadCSV(filename, rows) {
  const csvContent = rows.map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  showToast(`Exported ${filename}`);
}

