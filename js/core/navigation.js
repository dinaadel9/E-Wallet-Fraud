/* Page navigation and routing — extracted from the original app.js */
// 6. NAVIGATION & ROUTING
function navigateTo(route) {
  state.route = route;
  document.querySelectorAll(".page-view").forEach(v => v.classList.add("hidden"));

  const targetView = document.getElementById(`view-${route}`);
  if (targetView) targetView.classList.remove("hidden");

  // Highlight sidebar nav item
  const baseRoute = route.startsWith("transaction") ? "transactions"
                  : route.startsWith("case") ? "cases"
                  : route.startsWith("user") ? "users"
                  : route;

  document.querySelectorAll(".nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.route === baseRoute);
  });

  // Close mobile sidebar if open
  document.getElementById("sidebar").classList.remove("open");

  if (route === "overview") renderOverview();
  if (route === "transactions") renderTransactionsTable();
  if (route === "cases") renderCasesTable();
  if (route === "users") renderUsersTable();
  if (route === "reports") renderReportsCharts();
}

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.route));
});

document.querySelectorAll("[data-route-jump]").forEach(btn => {
  btn.addEventListener("click", () => navigateTo(btn.dataset.routeJump));
});

document.getElementById("mobile-menu-btn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

