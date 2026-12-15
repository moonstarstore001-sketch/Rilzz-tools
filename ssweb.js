/**
 * ssweb.js — Screenshot Website
 * Endpoint: https://api.nexadev.my.id/api/ss?url=...&device=...
 */
(function () {
  const urlInput = document.getElementById("ssUrl");
  const deviceSelect = document.getElementById("ssDevice");
  const btn = document.getElementById("btnSsWeb");
  const result = document.getElementById("ssResult");

  const API_BASE = "https://api.nexadev.my.id/api/ss";

  function isValidUrl(str) {
    try {
      const u = new URL(str);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }

  btn.addEventListener("click", async () => {
    const url = urlInput.value.trim();
    const device = deviceSelect.value;

    if (!url) {
      result.innerHTML = `<div class="item warn">Masukkan URL website terlebih dahulu.</div>`;
      return;
    }

    if (!isValidUrl(url)) {
      result.innerHTML = `<div class="item err">URL tidak valid. Gunakan http:// atau https://.</div>`;
      return;
    }

    btn.disabled = true;
    btn.textContent = "⏳ Mengambil screenshot...";
    result.innerHTML = `<div class="item warn">Memproses...</div>`;

    try {
      const res = await fetch(
        `${API_BASE}?url=${encodeURIComponent(url)}&device=${encodeURIComponent(device)}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      if (!data.status || !data.data || !data.data.url) {
        result.innerHTML = `<div class="item err">Gagal mengambil screenshot.</div>`;
        return;
      }

      const imgUrl = data.data.url;
      result.innerHTML = `
        <div class="item ok">✅ Screenshot berhasil (${device})</div>
        <div class="item">
          <a href="${imgUrl}" target="_blank" rel="noopener" download="screenshot-${Date.now()}.jpeg">
            ⬇️ Unduh Screenshot
          </a>
        </div>
        <div class="item">
          <img src="${imgUrl}" alt="Screenshot" />
        </div>
      `;
    } catch (err) {
      result.innerHTML = `<div class="item err">Gagal: ${err.message}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = "📸 Screenshot";
    }
  });

  urlInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btn.click();
  });
})();