/* Lets every visitor pick their own colors. Saved in their own browser only.
   You do NOT need to edit this file. */
(function () {
  const KEY = "demonlist-theme";
  const root = document.documentElement;
  const FIELDS = [
    ["accent", "Buttons & highlights"],
    ["bg", "Background"],
    ["card", "Boxes"],
    ["text", "Text"]
  ];
  const PRESETS = {
    "Dark":   { accent: "#4db4f0", bg: "#15161a", card: "#20222a", text: "#e8e8ee" },
    "Light":  { accent: "#0881c6", bg: "#ffffff", card: "#f4f5f7", text: "#2b2b2f" },
    "Purple": { accent: "#a66bff", bg: "#16101f", card: "#221832", text: "#efe8ff" },
    "Red":    { accent: "#ff4d5e", bg: "#1a1011", card: "#2a1719", text: "#ffeaec" },
    "Green":  { accent: "#2fd07a", bg: "#0f1a14", card: "#17281f", text: "#e6fff1" },
    "Pink":   { accent: "#ff6fb5", bg: "#fff5fa", card: "#ffe3f1", text: "#3a1428" }
  };
  const HEX = /^#[0-9a-f]{6}$/i;

  function load() {
    try {
      const t = JSON.parse(localStorage.getItem(KEY) || "null");
      if (t && FIELDS.every(([k]) => HEX.test(t[k]))) return t;
    } catch (e) {}
    return null;
  }
  function save(t) { try { t ? localStorage.setItem(KEY, JSON.stringify(t)) : localStorage.removeItem(KEY); } catch (e) {} }
  function readable(hex) {   // black or white, whichever is easier to read on this color
    const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255]
      .map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.4 ? "#111111" : "#ffffff";
  }
  function apply(t) {
    const vars = ["--accent", "--bg", "--card", "--text", "--muted", "--border", "--on-accent"];
    if (!t) { vars.forEach(v => root.style.removeProperty(v)); return; }
    root.style.setProperty("--accent", t.accent);
    root.style.setProperty("--bg", t.bg);
    root.style.setProperty("--card", t.card);
    root.style.setProperty("--text", t.text);
    root.style.setProperty("--muted", `color-mix(in srgb, ${t.text} 60%, ${t.bg})`);
    root.style.setProperty("--border", `color-mix(in srgb, ${t.text} 18%, ${t.bg})`);
    root.style.setProperty("--on-accent", readable(t.accent));
  }
  function current() {
    const cs = getComputedStyle(root), g = v => cs.getPropertyValue(v).trim();
    const t = load(); if (t) return t;
    const toHex = c => { const m = c.match(/\d+/g); return m ? "#" + m.slice(0, 3).map(x => (+x).toString(16).padStart(2, "0")).join("") : c; };
    const probe = document.createElement("span"); document.body.appendChild(probe);
    const out = {};
    FIELDS.forEach(([k]) => {
      probe.style.color = g("--" + k);
      out[k] = HEX.test(g("--" + k)) ? g("--" + k) : toHex(getComputedStyle(probe).color);
    });
    probe.remove();
    return out;
  }

  apply(load());   // apply right away so the page doesn't flash

  document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent = `
      #theme-btn { position: fixed; right: 14px; bottom: 14px; z-index: 50; border: 1px solid var(--border);
        background: var(--card); color: var(--text); padding: 9px 14px; border-radius: 999px; cursor: pointer;
        font-size: .95rem; box-shadow: 0 2px 10px rgba(0,0,0,.25); }
      #theme-btn:hover { border-color: var(--accent); }
      #theme-panel { position: fixed; left: 14px; top: 64px; z-index: 70; width: 270px; max-width: calc(100vw - 28px);
        background: var(--card); color: var(--text); border: 1px solid var(--border); border-radius: 12px;
        padding: 14px; box-shadow: 0 6px 24px rgba(0,0,0,.35); }
      #theme-panel[hidden] { display: none; }
      #theme-panel h3 { margin: 0 0 8px; font-size: 1rem; }
      #theme-panel .trow { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 8px 0; font-size: .95rem; }
      #theme-panel input[type=color] { width: 52px; height: 30px; padding: 0; border: 1px solid var(--border); border-radius: 6px; background: none; cursor: pointer; }
      #theme-panel .presets { display: flex; flex-wrap: wrap; gap: 6px; margin: 10px 0 4px; }
      #theme-panel .presets button, #theme-panel .treset { border: 1px solid var(--border); background: var(--bg); color: var(--text);
        padding: 4px 10px; border-radius: 999px; cursor: pointer; font-size: .85rem; }
      #theme-panel .presets button:hover, #theme-panel .treset:hover { border-color: var(--accent); }
      #theme-panel .treset { margin-top: 8px; width: 100%; border-radius: 8px; padding: 7px; }`;
    document.head.appendChild(style);

    const panel = document.createElement("div");
    panel.id = "theme-panel"; panel.hidden = true;
    panel.innerHTML = `<h3>Site settings</h3><p style="margin:0 0 4px;font-size:.85rem;opacity:.8">Pick your own colors. Saved on this device only.</p>
      ${FIELDS.map(([k, label]) => `<div class="trow"><label for="tc-${k}" style="margin:0;font-weight:400">${label}</label><input type="color" id="tc-${k}"></div>`).join("")}
      <div class="presets">${Object.keys(PRESETS).map(n => `<button type="button" data-preset="${n}">${n}</button>`).join("")}</div>
      <button type="button" class="treset">Reset to default</button>`;
    document.body.append(panel);

    const inputs = {}; FIELDS.forEach(([k]) => { inputs[k] = panel.querySelector("#tc-" + k); });
    function fill(t) { FIELDS.forEach(([k]) => { inputs[k].value = t[k]; }); }
    function set(t) { apply(t); save(t); }

    window.openSiteSettings = () => { fill(current()); panel.hidden = !panel.hidden; };
    const closeBtn = document.createElement("button");
    closeBtn.type = "button"; closeBtn.className = "treset"; closeBtn.textContent = "Close";
    panel.appendChild(closeBtn);
    closeBtn.addEventListener("click", () => { panel.hidden = true; });
    FIELDS.forEach(([k]) => inputs[k].addEventListener("input", () => {
      const t = {}; FIELDS.forEach(([f]) => { t[f] = inputs[f].value; }); set(t);
    }));
    panel.addEventListener("click", e => {
      const p = e.target.closest("[data-preset]");
      if (p) { const t = PRESETS[p.dataset.preset]; fill(t); set(t); }
      else if (e.target.classList.contains("treset") && e.target !== closeBtn) { save(null); apply(null); fill(current()); }
    });
  });
})();
