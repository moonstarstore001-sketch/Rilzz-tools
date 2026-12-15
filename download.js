/**
 * download.js — Download Video & Audio
 * Mendukung: Facebook, CapCut, Pinterest, Instagram Reels, TikTok preset
 */
(function () {
  const btn = document.getElementById("btnDownload");
  const input = document.getElementById("downloadInput");
  const result = document.getElementById("downloadResult");

  const API = {
    fb: "https://api.nexadev.my.id/api/fb",
    capcut: "https://api.nexadev.my.id/api/capcut",
    pin: "https://api.nexadev.my.id/api/pin",
    ig: "https://api.nexadev.my.id/api/sanapsave",
    tiktok: "https://api.nexadev.my.id/api/ampreset",
  };

  function detectPlatform(url) {
    if (/(facebook\.com|fb\.watch|fb\.com)/i.test(url)) return "fb";
    if (/capcut\.com/i.test(url)) return "capcut";
    if (/(pinterest\.com|pin\.it)/i.test(url)) return "pin";
    if (/instagram\.com/i.test(url)) return "ig";
    if (/(tiktok\.com|vt\.tiktok)/i.test(url)) return "tiktok";
    return null;
  }

  function renderFb(data) {
    const videos = data.data || [];
    if (!videos.length) return `<div class="item err">Tidak ada video ditemukan.</div>`;
    return (
      `<div class="item ok">✅ Facebook — ${videos.length} kualitas</div>` +
      videos
        .map(
          (v) => `
          <div class="item">
            <strong>${v.quality}</strong><br/>
            <a href="${v.url}" target="_blank" rel="noopener">⬇️ Unduh</a>
          </div>`
        )
        .join("")
    );
  }

  function renderCapcut(data) {
    const r = data.result || {};
    if (!r.direct_url) return `<div class="item err">Tidak ada video ditemukan.</div>`;
    return `
      <div class="item ok">✅ CapCut — ${r.title || "-"}</div>
      <div class="item">
        <strong>${r.author_name || "-"}</strong><br/>
        <a href="${r.direct_url}" target="_blank" rel="noopener">⬇️ Unduh Video</a>
      </div>
    `;
  }

  function renderPin(data) {
    if (!data.download_url) return `<div class="item err">Tidak ada media ditemukan.</div>`;
    return `
      <div class="item ok">✅ Pinterest (${data.type || "media"})</div>
      <div class="item">
        <strong>${data.user?.fullName || "-"}</strong><br/>
        <a href="${data.download_url}" target="_blank" rel="noopener">⬇️ Unduh</a>
      </div>
    `;
  }

  function renderIg(data) {
    const vid = (data.media && data.media.video && data.media.video[0]) || null;
    if (!vid) return `<div class="item err">Tidak ada video ditemukan.</div>`;
    const dl = vid.source || vid.url;
    return `
      <div class="item ok">✅ Instagram Reels</div>
      <div class="item">
        <strong>${data.meta?.author || "-"}</strong><br/>
        <a href="${dl}" target="_blank" rel="noopener">⬇️ Unduh Video</a>
      </div>
    `;
  }

  function renderTiktok(data) {
    if (!data.presets || !data.presets.length) {
      return `<div class="item err">Tidak ada preset ditemukan.</div>`;
    }
    return (
      `<div class="item ok">✅ TikTok — ${data.total} preset</div>` +
      data.presets
        .map(
          (p, i) => `
          <div class="item">
            <strong>#${i + 1} [${(p.type || "").toUpperCase()}]</strong><br/>
            <a href="${p.url}" target="_blank" rel="noopener">${p.url}</a>
          </div>`
        )
        .join("")
    );
  }

  const RENDERERS = {
    fb: renderFb,
    capcut: renderCapcut,
    pin: renderPin,
    ig: renderIg,
    tiktok: renderTiktok,
  };

  btn.addEventListener("click", async () => {
    const url = input.value.trim();
    if (!url) {
      result.innerHTML = `<div class="item warn">Masukkan link terlebih dahulu.</div>`;
      return;
    }

    const platform = detectPlatform(url);
    if (!platform) {
      result.innerHTML = `<div class="item err">Platform tidak dikenali. Mendukung: Facebook, CapCut, Pinterest, Instagram, TikTok.</div>`;
      return;
    }

    btn.disabled = true;
    btn.textContent = "⏳ Memproses...";
    result.innerHTML = `<div class="item warn">Menghubungi API...</div>`;

    try {
      const res = await fetch(`${API[platform]}?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      result.innerHTML = RENDERERS[platform](data);
    } catch (err) {
      result.innerHTML = `
        <div class="item err">Gagal: ${err.message}</div>
        <div class="item">Coba buka manual: <a href="${url}" target="_blank" rel="noopener">${url}</a></div>
      `;
    } finally {
      btn.disabled = false;
      btn.textContent = "📥 Download";
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btn.click();
  });
})();