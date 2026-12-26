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

// Wallpapers: a small picture opens the window with the larger one, the tip and the download
(() => {
  const dlg = document.getElementById("wallDlg");
  if (!dlg || !dlg.showModal) return;
  const big = dlg.querySelector("img"), tip = document.getElementById("wallTip"), get = document.getElementById("wallGet"),
        pay = document.getElementById("wallPay"), started = dlg.querySelector(".started"), box = document.getElementById("support");
  const line = document.createElement("div"), row = document.createElement("div"), copy = document.getElementById("copyAddr").cloneNode(true);
  const code = document.getElementById("addr").cloneNode(true);
  code.removeAttribute("id"); copy.removeAttribute("id");
  const qr = box.querySelector("img").cloneNode(); qr.removeAttribute("loading");
  row.append(code, copy); line.append(box.querySelector(".small").cloneNode(true), row); pay.append(qr, line);
  copy.addEventListener("click", async () => {
    const label = copy.dataset.label || copy.textContent;
    try { await navigator.clipboard.writeText(code.textContent.trim()); }
    catch { const r = document.createRange(); r.selectNodeContents(code); const s = getSelection(); s.removeAllRanges(); s.addRange(r); return; }
    copy.textContent = "✓"; setTimeout(() => { copy.textContent = label; }, 1600);
  });
  const showPay = on => { pay.hidden = !on; tip.setAttribute("aria-expanded", on); };
  for (const a of document.querySelectorAll("a[data-wall]")) a.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    big.src = a.querySelector("img").src;                          // the small one at once, the larger one when it is there
    const next = new Image(), want = "assets/wallpapers/" + a.dataset.wall + "-m.webp";
    dlg.dataset.wall = a.dataset.wall;
    next.onload = () => { if (dlg.dataset.wall === a.dataset.wall) big.src = next.src; };
    next.src = want;
    document.getElementById("wallName").textContent = a.querySelector("b").textContent;
    big.alt = a.querySelector("b").textContent;
    get.href = a.href; get.setAttribute("download", a.href.split("/").pop());
    showPay(false); started.hidden = true;
    dlg.showModal(); dlg.scrollTop = 0;
  });
  tip.addEventListener("click", () => { showPay(pay.hidden); if (!pay.hidden) pay.scrollIntoView({ block: "nearest" }); });
  get.addEventListener("click", () => { started.hidden = false; });
  dlg.querySelector(".x").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
})();
