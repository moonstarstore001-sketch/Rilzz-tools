/**
 * main.js — Navigasi tab & inisialisasi umum
 */
(function () {
  const navItems = document.querySelectorAll(".nav-item");
  const panels = document.querySelectorAll(".panel");

  function activateTab(target) {
    navItems.forEach((btn) => {
      btn.classList.toggle("aktif", btn.dataset.target === target);
    });

    document.body.classList.toggle("tab-store", target === "store");

    if (target !== "store") {
      panels.forEach((p) => p.classList.remove("hidden"));
    }
  }

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => activateTab(btn.dataset.target));
  });

  activateTab("preset");
})();