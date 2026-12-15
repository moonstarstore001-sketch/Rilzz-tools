/**
 * stalkerml.js — Cek username Mobile Legends dari ID
 * Endpoint: https://api.nexadev.my.id/api/ml?id=...&zone=...
 */
(function () {
  const idInput = document.getElementById("mlId");
  const zoneInput = document.getElementById("mlZone");
  const btn = document.getElementById("btnStalkerMl");
  const result = document.getElementById("stalkerResult");

  const API_BASE = "https://api.nexadev.my.id/api/ml";

  btn.addEventListener("click", async () => {
    const id = idInput.value.trim();
    const zone = zoneInput.value.trim();

    if (!id || !zone) {
      result.innerHTML = `<div class="item warn">Isi User ID dan Zone ID terlebih dahulu.</div>`;
      return;
    }

    btn.disabled = true;
    btn.textContent = "⏳ Mencari...";
    result.innerHTML = `<div class="item warn">Menghubungi API...</div>`;

    try {
      const res = await fetch(
        `${API_BASE}?id=${encodeURIComponent(id)}&zone=${encodeURIComponent(zone)}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (!data.status || !data.data) {
        result.innerHTML = `<div class="item err">ID tidak ditemukan.</div>`;
        return;
      }

      const { username, region } = data.data;
      result.innerHTML = `
        <div class="item ok">✅ Ditemukan</div>
        <div class="item">
          <strong>Username:</strong> ${username}<br/>
          <strong>Region:</strong> ${region}<br/>
          <strong>ID:</strong> ${id} · <strong>Zone:</strong> ${zone}
        </div>
      `;
    } catch (err) {
      result.innerHTML = `<div class="item err">Gagal: ${err.message}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = "🔎 Cek Username";
    }
  });

  zoneInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btn.click();
  });
})();