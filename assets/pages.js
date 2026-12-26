// Small script of the feature pages (feature_pages.py) and the Music page: the "Copy address" button, and the current
// tab in view when the row of tabs scrolls sideways on a phone.
(() => {
  const btn = document.getElementById("copyAddr"), code = document.getElementById("addr");
  if (btn && code) btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(code.textContent.trim()); }
    catch { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return; }
    btn.textContent = "✓";
    setTimeout(() => { btn.textContent = btn.dataset.label; }, 1600);
  });
  if (btn) btn.dataset.label = btn.textContent;
  const menu = document.querySelector(".langmenu");
  if (menu) addEventListener("click", e => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  const row = document.querySelector(".topbar .pages"), cur = row && row.querySelector("[aria-current]");
  if (cur) row.scrollLeft = cur.offsetLeft - (row.clientWidth - cur.offsetWidth) / 2;
})();
