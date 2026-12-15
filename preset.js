/**
 * preset.js — Radar Preset Rillzy Dex
 * Endpoint: https://api.nexadev.my.id/api/ampreset
 */
(function () {
  const btn = document.getElementById("btnPreset");
  const input = document.getElementById("presetInput");
  const result = document.getElementById("presetResult");

  const API_BASE = "https://api.nexadev.my.id/api/ampreset";

  function render(data) {
    if (!data.ok || !Array.isArray(data.presets) || !data.presets.length) {
      result.innerHTML = `<div class="item err">Tidak ada preset ditemukan untuk link ini.</div>`;
      return;
    }

    const video = data.video || {};
    const author = data.author || {};
    const types = data.types || {};

    let html = `
      <div class="item ok">
        ✅ Ditemukan <strong>${data.total}</strong> preset
        (XML: ${types.xml || 0}, 5MB: ${types["5mb"] || 0})
      </div>
      <div class="item">
        <strong>@${author.username || "-"}</strong> ·
        ${video.views || 0} views · ${video.likes || 0} likes ·
        ${video.comments || 0} komentar<br/>
        <em>${video.description || ""}</em>
      </div>
    `;

    data.presets.forEach((p, i) => {
      const dl = p.download
        ? `<a href="${p.download}" target="_blank" rel="noopener">⬇️ Download</a> · `
        : "";
      html += `
        <div class="item">
          <strong>#${i + 1} [${(p.type || "").toUpperCase()}]</strong>
          ${p.source === "comment" ? `· dari ${p.commenter || "komentar"}` : ""}<br/>
          <a href="${p.url}" target="_blank" rel="noopener">${p.url}</a><br/>
          ${dl}
          <button class="copy-btn" data-url="${p.url}"
            style="margin-top:.5rem;padding:.5rem;font-size:.8rem;">📋 Salin</button>
        </div>`;
    });

    result.innerHTML = html;

    result.querySelectorAll(".copy-btn").forEach((b) => {
      b.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(b.dataset.url);
          b.textContent = "✅ Tersalin";
          setTimeout(() => (b.textContent = "📋 Salin"), 1200);
        } catch {
          alert("Gagal menyalin.");
        }
      });
    });
  }

  btn.addEventListener("click", async () => {
    const url = input.value.trim();
    if (!url) {
      result.innerHTML = `<div class="item warn">Masukkan link TikTok terlebih dahulu.</div>`;
      return;
    }

    btn.disabled = true;
    btn.textContent = "⏳ Memindai...";
    result.innerHTML = `<div class="item warn">Menghubungi API...</div>`;

    try {
      const res = await fetch(`${API_BASE}?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      render(data);
    } catch (err) {
      result.innerHTML = `<div class="item err">Gagal: ${err.message}</div>`;
    } finally {
      btn.disabled = false;
      btn.textContent = "🔍 Cari Preset";
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btn.click();
  });
})();