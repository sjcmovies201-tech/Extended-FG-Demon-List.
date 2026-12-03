/* Site settings for every visitor. Opens from the three-line menu.
   Everything is saved in the visitor's own browser only.
   You do NOT need to edit this file. */
(function () {
  const KEY = "demonlist-settings", OLD_KEY = "demonlist-theme";
  const root = document.documentElement;
  const HEX = /^#[0-9a-f]{6}$/i;
  const COLOR_FIELDS = [["accent", "Buttons & highlights"], ["bg", "Background"], ["card", "Boxes"], ["text", "Text"]];
  const PRESETS = {
    "Light":  { accent: "#0881c6", bg: "#ffffff", card: "#f4f5f7", text: "#2b2b2f" },
    "Dark":   { accent: "#4db4f0", bg: "#15161a", card: "#20222a", text: "#e8e8ee" },
    "Midnight": { accent: "#7c8cff", bg: "#0a0d1f", card: "#141a35", text: "#e6e9ff" },
    "Purple": { accent: "#a66bff", bg: "#16101f", card: "#221832", text: "#efe8ff" },
    "Red":    { accent: "#ff4d5e", bg: "#1a1011", card: "#2a1719", text: "#ffeaec" },
    "Green":  { accent: "#2fd07a", bg: "#0f1a14", card: "#17281f", text: "#e6fff1" },
    "Pink":   { accent: "#ff6fb5", bg: "#fff5fa", card: "#ffe3f1", text: "#3a1428" }
  };
  const FONTS = {
    system: ["System", ""],
    serif: ["Serif", "Georgia, 'Times New Roman', serif"],
    mono: ["Monospace", "ui-monospace, Consolas, 'Courier New', monospace"],
    rounded: ["Rounded", "'Trebuchet MS', 'Segoe UI', Verdana, sans-serif"],
    easy: ["Easy read", "Verdana, Tahoma, sans-serif"]
  };
  const TABS = { levels: "Levels", grinds: "Grinds", challenges: "Challenge list", players: "Players", roulette: "Roulette" };
  const ENUM = {
    font: Object.keys(FONTS), round: ["sharp", "normal", "round"], density: ["comfortable", "compact"],
    width: ["narrow", "normal", "wide"], startTab: Object.keys(TABS)
  };
  const DEFAULTS = {
    colors: null, font: "system", size: 100, round: "normal", density: "comfortable",
    width: "normal", thumbs: true, points: true, expand: false, startTab: "levels",
    animations: true, contrast: false
  };

  function sanitize(o) {
    const out = { ...DEFAULTS };
    if (!o || typeof o !== "object") return out;
    if (o.colors && COLOR_FIELDS.every(([k]) => HEX.test(String(o.colors[k])))) {
      out.colors = {}; COLOR_FIELDS.forEach(([k]) => { out.colors[k] = String(o.colors[k]).toLowerCase(); });
    }
    Object.keys(ENUM).forEach(k => { if (ENUM[k].includes(o[k])) out[k] = o[k]; });
    const sz = Number(o.size); if (sz >= 80 && sz <= 140) out.size = Math.round(sz / 5) * 5;
    ["thumbs", "points", "expand", "animations", "contrast"].forEach(k => { if (typeof o[k] === "boolean") out[k] = o[k]; });
    return out;
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return sanitize(JSON.parse(raw));
      const old = localStorage.getItem(OLD_KEY);          // colors saved by the earlier version
      if (old) return sanitize({ colors: JSON.parse(old) });
    } catch (e) {}
    return { ...DEFAULTS };
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  let S = load();
  window.siteSettings = S;

  function readable(hex) {
    const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255]
      .map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] > 0.4 ? "#111111" : "#ffffff";
  }
  function apply() {
    window.siteSettings = S;
    const vars = ["--accent", "--bg", "--card", "--text", "--muted", "--border", "--on-accent"];
    const t = S.colors;
    if (!t) vars.forEach(v => root.style.removeProperty(v));
    else {
      root.style.setProperty("--accent", t.accent); root.style.setProperty("--bg", t.bg);
      root.style.setProperty("--card", t.card); root.style.setProperty("--text", t.text);
      root.style.setProperty("--muted", `color-mix(in srgb, ${t.text} 60%, ${t.bg})`);
      root.style.setProperty("--border", `color-mix(in srgb, ${t.text} 18%, ${t.bg})`);
      root.style.setProperty("--on-accent", readable(t.accent));
    }
    root.style.fontSize = S.size === 100 ? "" : S.size + "%";
    const f = FONTS[S.font][1];
    if (f) { root.dataset.font = S.font; root.style.setProperty("--site-font", f); }
    else { delete root.dataset.font; root.style.removeProperty("--site-font"); }
    const flag = (name, on, val) => { if (on) root.dataset[name] = val === undefined ? "1" : val; else delete root.dataset[name]; };
    flag("round", S.round !== "normal", S.round);
    flag("density", S.density !== "comfortable", S.density);
    flag("width", S.width !== "normal", S.width);
    flag("nothumbs", !S.thumbs); flag("nopoints", !S.points); flag("expand", S.expand);
    flag("still", !S.animations); flag("contrast", S.contrast);
  }
  apply();   // right away, so the page doesn't flash

  const css = `
    html[data-font] body, html[data-font] button, html[data-font] input, html[data-font] select, html[data-font] textarea { font-family: var(--site-font) !important; }
    html[data-font=easy] body { letter-spacing: .02em; word-spacing: .06em; }
    html[data-round=sharp] :is(nav button,.row,form.card,.btn,input,select,textarea,#menu-btn,#menu-drawer button,.thumb,.video,.bar,.bar span,.msg,#settings-box,#settings-box button,.notice) { border-radius: 0 !important; }
    html[data-round=round] :is(nav button,.btn,#menu-btn,#menu-drawer button,#settings-box button,input,select) { border-radius: 999px !important; }
    html[data-round=round] textarea { border-radius: 16px !important; }
    html[data-round=round] :is(.row,form.card,.video,.msg,#settings-box,.notice) { border-radius: 20px !important; }
    html[data-density=compact] .row-head { padding: 6px 12px !important; gap: 8px !important; }
    html[data-density=compact] .row { margin: 4px 0 !important; }
    html[data-density=compact] .thumb { width: 84px !important; height: 48px !important; }
    html[data-density=compact] h2 { margin: 16px 0 6px !important; }
    html[data-width=narrow] :is(main,.msg,.tools,.notice) { max-width: 640px !important; }
    html[data-width=wide] :is(main,.msg,.tools,.notice) { max-width: 1100px !important; }
    html[data-nothumbs] .thumb { display: none !important; }
    html[data-nopoints] .pts { display: none !important; }
    html[data-expand] .row .details { display: block !important; }
    html[data-still] *, html[data-still] *::before, html[data-still] *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
    html[data-contrast] { --muted: var(--text) !important; --border: var(--text) !important; }
    html[data-contrast] :is(.row,form.card,nav button,.btn) { border-width: 2px !important; }
    html[data-contrast] a { text-decoration: underline !important; font-weight: 600; }

    #settings-veil { position: fixed; inset: 0; z-index: 80; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; padding: 14px; }
    #settings-veil[hidden] { display: none; }
    #settings-box { background: var(--card); color: var(--text); border: 1px solid var(--border); border-radius: 14px; width: 680px; max-width: 100%;
      max-height: 90vh; display: flex; flex-direction: column; box-shadow: 0 10px 40px rgba(0,0,0,.45); overflow: hidden; }
    #settings-head { display: flex; align-items: center; justify-content: space-between; padding: 14px 18px; border-bottom: 1px solid var(--border); }
    #settings-head h2 { margin: 0; font-size: 1.2rem; color: var(--text); text-transform: none; letter-spacing: 0; }
    #settings-x { border: 0; background: transparent; color: var(--text); font-size: 1.6rem; line-height: 1; cursor: pointer; padding: 0 6px; }
    #settings-body { display: flex; min-height: 0; flex: 1; }
    #settings-cats { display: flex; flex-direction: column; gap: 4px; padding: 12px; border-right: 1px solid var(--border); min-width: 150px; }
    #settings-cats button { text-align: left; border: 0; background: transparent; color: var(--text); padding: 9px 12px; border-radius: 8px; cursor: pointer; font-size: .95rem; }
    #settings-cats button.on { background: var(--accent); color: var(--on-accent, #fff); }
    #settings-pane { padding: 6px 18px 18px; overflow-y: auto; flex: 1; }
    #settings-pane h3 { margin: 18px 0 4px; font-size: 1rem; }
    #settings-pane .hint { color: var(--muted); font-size: .85rem; margin: 0 0 8px; }
    .srow { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--border); flex-wrap: wrap; }
    .srow .lbl { flex: 1; min-width: 150px; }
    .srow .lbl small { display: block; color: var(--muted); font-size: .8rem; }
    .seg { display: inline-flex; border: 1px solid var(--border); border-radius: 8px; overflow: hidden; flex-wrap: wrap; }
    .seg button { border: 0; background: var(--bg); color: var(--text); padding: 6px 12px; cursor: pointer; font-size: .85rem; }
    .seg button.on { background: var(--accent); color: var(--on-accent, #fff); }
    .switch { position: relative; width: 44px; height: 24px; flex-shrink: 0; }
    .switch input { opacity: 0; width: 100%; height: 100%; margin: 0; position: absolute; cursor: pointer; z-index: 1; }
    .switch i { position: absolute; inset: 0; background: var(--border); border-radius: 999px; transition: background .15s; }
    .switch i::after { content: ""; position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%; background: var(--bg); transition: transform .15s; }
    .switch input:checked + i { background: var(--accent); }
    .switch input:checked + i::after { transform: translateX(20px); }
    .switch input:focus-visible + i { outline: 2px solid var(--accent); outline-offset: 2px; }
    #settings-pane input[type=color] { width: 52px; height: 30px; padding: 0; border: 1px solid var(--border); border-radius: 6px; background: none; cursor: pointer; }
    #settings-pane input[type=range] { width: 160px; }
    #settings-pane select { width: auto; }
    #settings-pane textarea { width: 100%; min-height: 90px; font-family: ui-monospace, Consolas, monospace; font-size: .8rem; margin-top: 6px; }
    .schip { border: 1px solid var(--border); background: var(--bg); color: var(--text); padding: 5px 12px; border-radius: 999px; cursor: pointer; font-size: .85rem; margin: 0 6px 6px 0; }
    .schip:hover, .sbtn:hover { border-color: var(--accent); }
    .sbtn { border: 1px solid var(--border); background: var(--bg); color: var(--text); padding: 7px 14px; border-radius: 8px; cursor: pointer; font-size: .9rem; margin: 6px 6px 0 0; }
    .sbtn.danger { border-color: #d6293e; color: #d6293e; }
    @media (max-width: 560px) {
      #settings-body { flex-direction: column; }
      #settings-cats { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--border); min-width: 0; }
      #settings-cats button { white-space: nowrap; }
    }`;

  const CATS = [["appearance", "Appearance"], ["layout", "Layout"], ["access", "Accessibility"], ["data", "Backup & reset"]];
  let veil, pane, cat = "appearance", saveTimer;

  const seg = (key, opts, cur) => `<div class="seg" data-seg="${key}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" class="${String(cur) === String(v) ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const toggle = (key, label, sub, cur) => `<div class="srow"><div class="lbl">${label}${sub ? `<small>${sub}</small>` : ""}</div>
    <label class="switch"><input type="checkbox" data-tog="${key}" ${cur ? "checked" : ""}><i></i></label></div>`;
  const row = (label, sub, ctl) => `<div class="srow"><div class="lbl">${label}${sub ? `<small>${sub}</small>` : ""}</div>${ctl}</div>`;

  function currentColors() {
    if (S.colors) return S.colors;
    const cs = getComputedStyle(root), probe = document.createElement("span");
    document.body.appendChild(probe);
    const out = {};
    COLOR_FIELDS.forEach(([k]) => {
      const raw = cs.getPropertyValue("--" + k).trim();
      if (HEX.test(raw)) { out[k] = raw; return; }
      probe.style.color = raw;
      const m = getComputedStyle(probe).color.match(/\d+/g) || [0, 0, 0];
      out[k] = "#" + m.slice(0, 3).map(x => (+x).toString(16).padStart(2, "0")).join("");
    });
    probe.remove();
    return out;
  }

  function view() {
    if (cat === "appearance") {
      const c = currentColors();
      const mode = !S.colors ? "auto" : (JSON.stringify(S.colors) === JSON.stringify(PRESETS.Light) ? "light" : JSON.stringify(S.colors) === JSON.stringify(PRESETS.Dark) ? "dark" : "custom");
      return `<h3>Theme</h3><p class="hint">Follows your device by default.</p>
        ${row("Mode", "", seg("mode", [["auto", "Auto"], ["light", "Light"], ["dark", "Dark"], ["custom", "Custom"]], mode))}
        <h3>Colors</h3><p class="hint">Pick any color you want. It changes right away.</p>
        ${COLOR_FIELDS.map(([k, l]) => row(l, "", `<input type="color" data-color="${k}" value="${c[k]}">`)).join("")}
        <h3>Presets</h3>
        <div>${Object.keys(PRESETS).map(n => `<button type="button" class="schip" data-preset="${n}">${n}</button>`).join("")}</div>
        <h3>Text</h3>
        ${row("Font", "", seg("font", Object.keys(FONTS).map(k => [k, FONTS[k][0]]), S.font))}
        ${row("Text size", S.size + "%", `<input type="range" min="80" max="140" step="5" value="${S.size}" data-range="size">`)}
        <h3>Shape</h3>
        ${row("Corners", "", seg("round", [["sharp", "Sharp"], ["normal", "Normal"], ["round", "Round"]], S.round))}`;
    }
    if (cat === "layout") {
      return `<h3>Layout</h3>
        ${row("Page width", "", seg("width", [["narrow", "Narrow"], ["normal", "Normal"], ["wide", "Wide"]], S.width))}
        ${row("Spacing", "", seg("density", [["comfortable", "Comfortable"], ["compact", "Compact"]], S.density))}
        <h3>What to show</h3>
        ${toggle("thumbs", "Video thumbnails", "The little pictures next to each level", S.thumbs)}
        ${toggle("points", "Points", "Show point values on levels and players", S.points)}
        ${toggle("expand", "Open everything", "Show each level's details without clicking it", S.expand)}
        <h3>Startup</h3>
        ${row("Open this page first", "", `<select data-select="startTab">${Object.keys(TABS).map(k => `<option value="${k}" ${S.startTab === k ? "selected" : ""}>${TABS[k]}</option>`).join("")}</select>`)}`;
    }
    if (cat === "access") {
      return `<h3>Accessibility</h3>
        ${toggle("animations", "Animations", "Turn off to stop things sliding and spinning slowly", S.animations)}
        ${toggle("contrast", "High contrast", "Stronger outlines and brighter secondary text", S.contrast)}
        <p class="hint" style="margin-top:12px">Tip: the Appearance page has text size and an Easy read font.</p>`;
    }
    return `<h3>Backup</h3><p class="hint">Move your settings to another device, or send them to a friend.</p>
      <button type="button" class="sbtn" data-act="export">Show my settings</button>
      <button type="button" class="sbtn" data-act="import">Import settings</button>
      <div id="backup-area"></div>
      <h3>Reset</h3><p class="hint">Put every setting back the way it was.</p>
      <button type="button" class="sbtn danger" data-act="reset">Reset all settings</button>`;
  }
  function render() {
    pane.innerHTML = view();
    veil.querySelectorAll("#settings-cats button").forEach(b => b.classList.toggle("on", b.dataset.cat === cat));
  }
  function change(patch, rerender) {
    Object.assign(S, patch); save(); apply();
    if (rerender !== false) { const y = pane.scrollTop; render(); pane.scrollTop = y; }
  }

  function build() {
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
    veil = document.createElement("div"); veil.id = "settings-veil"; veil.hidden = true;
    veil.innerHTML = `<div id="settings-box" role="dialog" aria-modal="true" aria-label="Site settings">
      <div id="settings-head"><h2>Site settings</h2><button type="button" id="settings-x" aria-label="Close">&times;</button></div>
      <div id="settings-body"><div id="settings-cats">${CATS.map(([k, l]) => `<button type="button" data-cat="${k}">${l}</button>`).join("")}</div><div id="settings-pane"></div></div></div>`;
    document.body.appendChild(veil);
    pane = veil.querySelector("#settings-pane");

    veil.addEventListener("click", e => {
      if (e.target === veil || e.target.id === "settings-x") { veil.hidden = true; return; }
      const c = e.target.closest("[data-cat]"); if (c) { cat = c.dataset.cat; render(); return; }
      const p = e.target.closest("[data-preset]"); if (p) { change({ colors: { ...PRESETS[p.dataset.preset] } }); return; }
      const sg = e.target.closest("[data-seg] button");
      if (sg) {
        const key = sg.parentElement.dataset.seg, v = sg.dataset.v;
        if (key === "mode") change({ colors: v === "auto" ? null : v === "light" ? { ...PRESETS.Light } : v === "dark" ? { ...PRESETS.Dark } : currentColors() });
        else change({ [key]: v });
        return;
      }
      const a = e.target.closest("[data-act]"); if (!a) return;
      const area = pane.querySelector("#backup-area");
      if (a.dataset.act === "reset") { if (confirm("Reset all your site settings?")) { S = { ...DEFAULTS }; save(); apply(); render(); } }
      else if (a.dataset.act === "export") {
        area.innerHTML = `<textarea readonly id="bk-text"></textarea><button type="button" class="sbtn" data-act="copy">Copy</button>`;
        area.querySelector("textarea").value = JSON.stringify(S);
      } else if (a.dataset.act === "copy") {
        const t = area.querySelector("textarea"); t.select();
        try { navigator.clipboard.writeText(t.value); } catch (er) { document.execCommand("copy"); }
        a.textContent = "Copied!";
      } else if (a.dataset.act === "import") {
        area.innerHTML = `<textarea id="bk-text" placeholder="Paste your settings here"></textarea><button type="button" class="sbtn" data-act="apply">Apply</button><span id="bk-msg" class="hint"></span>`;
      } else if (a.dataset.act === "apply") {
        try { S = sanitize(JSON.parse(area.querySelector("textarea").value)); save(); apply(); render(); }
        catch (er) { area.querySelector("#bk-msg").textContent = " That didn't look right. Paste exactly what you copied."; }
      }
    });
    veil.addEventListener("input", e => {
      const t = e.target;
      if (t.dataset.color) { const c = { ...currentColors(), [t.dataset.color]: t.value }; S.colors = c; save(); apply(); }
      else if (t.dataset.range) { S[t.dataset.range] = Number(t.value); save(); apply(); t.closest(".srow").querySelector("small").textContent = t.value + "%"; }
    });
    veil.addEventListener("change", e => {
      const t = e.target;
      if (t.dataset.tog) change({ [t.dataset.tog]: t.checked }, false);
      else if (t.dataset.select) change({ [t.dataset.select]: t.value }, false);
      else if (t.dataset.color) render();   // refresh the Mode buttons
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && !veil.hidden) veil.hidden = true; });
    window.openSiteSettings = () => { render(); veil.hidden = false; };
  }

  document.addEventListener("DOMContentLoaded", build);
  window.addEventListener("load", () => {   // open on the page the visitor picked
    if (!location.hash && S.startTab !== "levels" && typeof showTab === "function") showTab(S.startTab);
  });
})();
