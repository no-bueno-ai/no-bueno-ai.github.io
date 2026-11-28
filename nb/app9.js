/* NB_SITE_V3 — No Bueno AI : application (accueil public, connexion, navigation, outils, compte).
   Direction artistique « éditorial magazine » : voir nb.css. Réviser est dans revise.js. */
"use strict";
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LOGO = "/no-bueno-ai-logo-128.png";
const fmtCredits = (n) => (Math.round(Number(n || 0) * 10) / 10).toLocaleString("fr-FR");
const timeFr = (t) => new Date(t).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
const dateFr = (t) => new Date(t).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

// ------------------------------------------------------------------ icônes au trait (aucun emoji dans l'interface)
const ICON_PATHS = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
    book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M16 7l3 3M14 9l2 2"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7"/><rect x="13.5" y="3.5" width="7" height="7"/><rect x="3.5" y="13.5" width="7" height="7"/><rect x="13.5" y="13.5" width="7" height="7"/>',
    sliders: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
    card: '<rect x="3" y="5" width="18" height="14"/><path d="M3 10h18M7 15h4"/>',
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    logout: '<path d="M15 4h4v16h-4M10 17l5-5-5-5M15 12H3"/>',
    clip: '<path d="M21 11.5 12.6 19.9a5.5 5.5 0 0 1-7.8-7.8l8.5-8.5a3.7 3.7 0 0 1 5.2 5.2l-8.5 8.5a1.8 1.8 0 0 1-2.6-2.6l7.8-7.8"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    image: '<rect x="3" y="4" width="18" height="16"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    film: '<rect x="3" y="4" width="18" height="16"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    phone: '<rect x="6" y="2.5" width="12" height="19" rx="1.5"/><path d="M11 18h2"/>',
    layout: '<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M9 9v11"/>',
    deep: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5M11 8v6M8 11h6"/>',
    onion: '<path d="M12 3c-4 4-7 7-7 11a7 7 0 0 0 14 0c0-4-3-7-7-11z"/><path d="M12 9c-1.8 1.8-3 3.4-3 5a3 3 0 0 0 6 0c0-1.6-1.2-3.2-3-5z"/>',
    speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9a4 4 0 0 1 0 6M19.5 6.5a7.5 7.5 0 0 1 0 11"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5V16h8v-2.5A6 6 0 0 0 12 3z"/>',
    model: '<rect x="6" y="6" width="12" height="12"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
    erase: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
    shuffle: '<path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/>',
    redo: '<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5"/>',
    left: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    file: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    game: '<rect x="3" y="7" width="18" height="11"/><path d="M8 10v5M5.5 12.5h5M15 11h2M17 14h2"/>',
    coin: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10h4M9.5 14h4"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
    check: '<path d="M4 12.5l5 5L20 6.5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
};
const ic = (n, cls = "") => `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON_PATHS[n] || ""}</svg>`;
const STOP_SVG = '<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14"/></svg>';
const mono = (name) => `<span class="mono">${esc((String(name || "?").trim()[0] || "?").toUpperCase())}</span>`;

// ------------------------------------------------------------------ pixel-art et mosaïques (aucune photo)
const PX = {
    book: [".XXXXXXXXX.", "XAXXXXXXXXX", "XAX.......X", "XAX.XXXXX.X", "XAX.......X", "XAX.XXX...X", "XAX.......X", "XAXXXXXXXXX", ".XXXXXXXXX."],
    chat: ["XXXXXXXXXXX", "X.........X", "X.A..A..A.X", "X.........X", "XXXXXX.XXXX", ".....XX....", "......X...."],
    lock: ["..XXXXX....", ".X.....X...", ".X.........", ".X.........", "XXXXXXXXXXX", "X.........X", "X....A....X", "X....A....X", "X.........X", "XXXXXXXXXXX"],
    pen: ["........XX", ".......XAX", "......XAX.", ".....XAX..", "....XAX...", "...XAX....", "..XAX.....", ".XXX......", "XX........"],
    eye: ["...XXXXXXX...", ".XXX.....XXX.", "X....XXX....X", "X...XXAXX...X", "X....XXX....X", ".XXX.....XXX.", "...XXXXXXX..."],
    grid: ["XXXX.XXXX", "X..X.X..X", "X..X.X..X", "XXXX.XXXX", ".........", "XXXX.AAAA", "X..X.AAAA", "X..X.AAAA", "XXXX.AAAA"],
};
const ROBOT = {
    rows: [".......KK.......", ".......KK.......", "...GGGGGGGGGG...", "..GGGGGGGGGGGG..", "RRGGGGGGGGGGGGRR", "RRGGKKGGGGKKGGRR", "RRGGKKGGGGKKGGRR", "RRGGGGGGGGGGGGRR", "..GGKGGGGGGKGG..", "..GGGKKKKKKGGG..", "..gGGGGGGGGGGg..", "...gggggggggg..."],
    map: { K: "#1A1918", G: "#B8C2CF", g: "#8793A3", R: "#D94E28" },
};
function pxSvg(rows, map, px, extra = "") {
    const w = rows[0].length, h = rows.length;
    let out = "";
    rows.forEach((row, y) => {
        let x = 0;
        while (x < w) {
            const c = row[x];
            if (c === ".") { x++; continue; }
            let n = 1;
            while (x + n < w && row[x + n] === c) n++;
            out += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${map[c]}"/>`;
            x += n;
        }
    });
    return `<svg class="px ${extra}" viewBox="0 0 ${w} ${h}" width="${w * px}" height="${h * px}" aria-hidden="true" shape-rendering="crispEdges">${out}</svg>`;
}
const pxi = (name, px = 4) => pxSvg(PX[name], { X: "currentColor", A: "#D94E28" }, px);
const tileArt = (name, size = 72, px = 5, cls = "tint") => `<span class="tile ${cls}" style="width:${size}px;height:${size}px">${pxi(name, px)}</span>`;
function rng(seed) {
    let a = seed >>> 0;
    return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const MOS_COLORS = ["#EFECE6", "#EFECE6", "#EFECE6", "#EFECE6", "#E4DFD3", "#E4DFD3", "#E4DFD3", "#F5E1D7", "#F5E1D7", "#F5E1D7", "#D94E28", "#1A1918"];
// mosaïque en escalier montant vers la droite, avec un plateau où pose un sprite
function scene({ cols, rows, cell = 24, seed = 1, plateau = null, sprite = null, stars = 4 }) {
    const r = rng(seed), W = cols * cell, H = rows * cell;
    let out = "";
    const rect = (x, y, s, c, o = 1) => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${c}"${o < 1 ? ` opacity="${o}"` : ""}/>`;
    for (let x = 0; x < cols; x++) {
        let h = Math.round(2 + Math.pow(x / (cols - 1), 1.15) * rows * 0.6) + (r() < 0.35 ? 1 : 0) - (r() < 0.25 ? 1 : 0);
        if (plateau && x >= plateau[0] && x <= plateau[1]) h = plateau[2];
        h = Math.max(1, Math.min(rows - 2, h));
        for (let y = rows - h; y < rows; y++) out += rect(x * cell + 1, y * cell + 1, cell - 2, MOS_COLORS[Math.floor(r() * MOS_COLORS.length)]);
        if (!(plateau && x >= plateau[0] && x <= plateau[1]) && r() < 0.35) out += rect(x * cell + 1, (rows - h - 1) * cell + 1, cell - 2, MOS_COLORS[Math.floor(r() * 7)], 0.85);
    }
    for (let i = 0; i < stars; i++) {
        const sx = Math.floor(cols * (0.5 + r() * 0.5)), sy = Math.floor(r() * rows * 0.35);
        out += rect(sx * cell + cell / 4, sy * cell + cell / 4, cell / 2, i % 3 === 0 ? "#D94E28" : i % 3 === 1 ? "#1A1918" : "#E4DFD3");
    }
    if (sprite) {
        const inner = sprite.rows.map((row, y) => { let s = "", x = 0; while (x < row.length) { const c = row[x]; if (c === ".") { x++; continue; } let n = 1; while (x + n < row.length && row[x + n] === c) n++; s += `<rect x="${x}" y="${y}" width="${n}" height="1" fill="${sprite.map[c]}"/>`; x += n; } return s; }).join("");
        out += `<g transform="translate(${sprite.col * cell} ${sprite.row * cell}) scale(${sprite.px})">${inner}</g>`;
    }
    return `<svg class="art" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="width:100%;height:auto" aria-hidden="true" shape-rendering="crispEdges">${out}</svg>`;
}
const heroScene = (cols = 18, rows = 16, seed = 11) => scene({ cols, rows, seed, plateau: [1, 9, 5], sprite: { rows: ROBOT.rows, map: ROBOT.map, px: 12, col: 1.5, row: rows - 5 - 6 } });
function skyline(seed) {
    const r = rng(seed), cols = 72, cw = 20, H = 72;
    let h = 2, out = "";
    for (let x = 0; x < cols; x++) {
        if (r() < 0.35) h = Math.max(0, Math.min(5, h + (r() < 0.5 ? -1 : 1) * (1 + (r() < 0.3 ? 1 : 0))));
        const hh = h * 12;
        if (hh) out += `<rect x="${x * cw}" y="${H - hh}" width="${cw}" height="${hh}" fill="#1A1918"/>`;
    }
    return `<svg class="sky" viewBox="0 0 ${cols * cw} ${H}" preserveAspectRatio="none" aria-hidden="true" shape-rendering="crispEdges" style="height:72px">${out}</svg>`;
}
const chip = (icon, text, cls = "") => `<span class="chip ${cls}">${ic(icon)}${esc(text)}</span>`;

// ------------------------------------------------------------------ préférences (navigateur)
const PREF_DEF = { enterSend: true, showReasoning: true, thinkDefault: false, reduceMotion: false, readAloud: false, soundFx: true, pixelCursor: true };
const prefs = Object.assign({}, PREF_DEF, (() => { try { return JSON.parse(localStorage.getItem("nb.prefs") || "{}"); } catch { return {}; } })());
// hauteur réelle visible (clavier du téléphone ouvert) pour que la zone de saisie reste à l'écran
function syncVh() { const h = window.visualViewport ? window.visualViewport.height : window.innerHeight; document.documentElement.style.setProperty("--vh", Math.round(h) + "px"); }
syncVh();
window.addEventListener("resize", syncVh);
if (window.visualViewport) { window.visualViewport.addEventListener("resize", () => { syncVh(); if (document.activeElement && document.activeElement.tagName === "TEXTAREA") window.scrollTo(0, 0); }); }
const savePrefs = () => { try { localStorage.setItem("nb.prefs", JSON.stringify(prefs)); } catch {} document.body.classList.toggle("reduce", !!prefs.reduceMotion); if (window.NBFX) window.NBFX.refresh(); };

// ------------------------------------------------------------------ API
class ApiError extends Error { constructor(msg, status, data) { super(msg); this.status = status; this.data = data || {}; } }
async function api(url, opts = {}) {
    const o = { method: opts.method || (opts.body !== undefined || opts.form ? "POST" : "GET"), headers: {}, credentials: "same-origin", cache: "no-store", signal: opts.signal };
    if (opts.form) o.body = opts.form;
    else if (opts.body !== undefined) { o.headers["Content-Type"] = "application/json"; o.body = JSON.stringify(opts.body); }
    let res;
    try { res = await fetch(url, o); } catch (e) { if (e.name === "AbortError") throw e; throw new ApiError("Connexion au serveur impossible. Vérifie ta connexion Internet.", 0); }
    const d = await res.json().catch(() => ({}));
    if (!res.ok) { handleAuthError(res.status, d); throw new ApiError(d.error || `Erreur ${res.status}`, res.status, d); }
    return d;
}
function handleAuthError(status, d) {
    if (status === 401 && d && d.auth && state.me) { state.me = null; toast("Ta session a expiré. Reconnecte-toi."); go("#/connexion"); }
    if (status === 403 && d && (d.blocked || /banni/i.test(d.error || "")) && state.me) { state.me = null; showBlocked(d); }
}
async function readNd(res, on) {
    const reader = res.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buf += dec.decode(value, { stream: true });
        let i;
        while ((i = buf.indexOf("\n")) >= 0) {
            const line = buf.slice(0, i).trim();
            buf = buf.slice(i + 1);
            if (line) { let j; try { j = JSON.parse(line); } catch { continue; } on(j); }
        }
    }
    if (buf.trim()) { try { on(JSON.parse(buf)); } catch {} }
}

// ------------------------------------------------------------------ UI de base
function toast(text, kind) {
    const t = document.createElement("div");
    t.className = "toast" + (kind === "err" ? " err" : "");
    t.textContent = text;
    $("#toasts").appendChild(t);
    setTimeout(() => t.remove(), kind === "err" ? 5200 : 3000);
}
function modal({ title, body, wide, foot, onOpen, dismissible = true }) {
    const bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = `<div class="modal${wide ? " wide" : ""}" role="dialog" aria-modal="true"><div class="modal-h"><h3>${esc(title)}</h3>${dismissible ? `<button class="icon-btn" data-x aria-label="Fermer">${ic("x")}</button>` : ""}</div><div class="modal-b">${body}</div>${foot ? `<div class="modal-f">${foot}</div>` : ""}</div>`;
    const close = () => { bg.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (e) => { if (e.key === "Escape" && dismissible) close(); };
    document.addEventListener("keydown", onKey);
    bg.addEventListener("mousedown", (e) => { if (e.target === bg && dismissible) close(); });
    const x = bg.querySelector("[data-x]");
    if (x) x.onclick = close;
    document.body.appendChild(bg);
    if (onOpen) onOpen(bg.querySelector(".modal"), close);
    return { el: bg.querySelector(".modal"), close };
}
function confirmBox(title, text, okLabel = "Confirmer", danger = true) {
    return new Promise((resolve) => {
        modal({ title, body: `<p style="margin:0;color:var(--ink2)">${text}</p>`, foot: `<button class="btn ghost" data-no>Annuler</button><button class="btn ${danger ? "danger" : "primary"}" data-ok>${esc(okLabel)}</button>`, onOpen: (m, close) => {
            m.querySelector("[data-no]").onclick = () => { close(); resolve(false); };
            m.querySelector("[data-ok]").onclick = () => { close(); resolve(true); };
        } });
    });
}
function busy(btn, on, label) {
    if (!btn) return;
    if (on) { btn.dataset.label = btn.innerHTML; btn.disabled = true; btn.innerHTML = `<span class="spin"></span>${label ? esc(label) : ""}`; }
    else { btn.disabled = false; if (btn.dataset.label) btn.innerHTML = btn.dataset.label; }
}
function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(() => toast("Copié"));
    const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("Copié"); } catch {} ta.remove();
    return Promise.resolve();
}
const kicker = (t) => `<span class="kicker">${esc(t)}</span>`;

// ------------------------------------------------------------------ Markdown (sûr : tout est échappé d'abord)
function inlineMd(s) {
    let out = esc(s);
    const codes = [];
    out = out.replace(/`([^`\n]+)`/g, (_, c) => { codes.push(c); return `\u0001${codes.length - 1}\u0001`; });
    out = out.replace(/\*\*([^*\n]+)\*\*/g, "<strong>$1</strong>").replace(/__([^_\n]+)__/g, "<strong>$1</strong>");
    out = out.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>").replace(/(^|[^_\w])_([^_\n]+)_(?!\w)/g, "$1<em>$2</em>");
    out = out.replace(/~~([^~\n]+)~~/g, "<del>$1</del>");
    out = out.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, t, u) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`);
    out = out.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, (_, p, u) => `${p}<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
    out = out.replace(/\u0001(\d+)\u0001/g, (_, i) => `<code>${codes[+i]}</code>`);
    return out;
}
function md(src) {
    const blocks = [];
    let s = String(src ?? "").replace(/\r/g, "");
    s = s.replace(/```([\w+#.-]*)[^\n]*\n([\s\S]*?)(?:```|$)/g, (_, lang, code) => { blocks.push({ lang, code: code.replace(/\n$/, "") }); return `\n\u0002${blocks.length - 1}\u0002\n`; });
    const lines = s.split("\n");
    const out = [];
    let i = 0;
    const isTableSep = (l) => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?\s*$/.test(l);
    const cells = (l) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
    while (i < lines.length) {
        const l = lines[i];
        let m;
        if (!l.trim()) { i++; continue; }
        if ((m = l.match(/^\u0002(\d+)\u0002$/))) {
            const b = blocks[+m[1]];
            out.push(`<div class="code"><div class="code-h"><span>${esc(b.lang || "code")}</span><button type="button" data-copy>Copier</button></div><pre><code>${esc(b.code)}</code></pre></div>`);
            i++; continue;
        }
        if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { out.push(`<h${m[1].length}>${inlineMd(m[2])}</h${m[1].length}>`); i++; continue; }
        if (/^\s*([-*_])\s*(\1\s*){2,}$/.test(l)) { out.push("<hr>"); i++; continue; }
        if (/^\s*>/.test(l)) {
            const q = [];
            while (i < lines.length && /^\s*>/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, ""));
            out.push(`<blockquote>${md(q.join("\n"))}</blockquote>`); continue;
        }
        if (l.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
            const head = cells(l);
            i += 2;
            const rows = [];
            while (i < lines.length && lines[i].includes("|") && lines[i].trim()) rows.push(cells(lines[i++]));
            out.push(`<table><thead><tr>${head.map((c) => `<th>${inlineMd(c)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inlineMd(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);
            continue;
        }
        if (/^\s*([-*+]|\d+[.)])\s+/.test(l)) {
            const ordered = /^\s*\d+[.)]/.test(l);
            const items = [];
            while (i < lines.length && /^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) {
                let item = lines[i++].replace(/^\s*([-*+]|\d+[.)])\s+/, "");
                while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*+]|\d+[.)])\s+/.test(lines[i])) item += " " + lines[i++].trim();
                items.push(`<li>${inlineMd(item)}</li>`);
            }
            out.push(ordered ? `<ol>${items.join("")}</ol>` : `<ul>${items.join("")}</ul>`);
            continue;
        }
        const para = [];
        while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|\s*>|\s*([-*+]|\d+[.)])\s+|\u0002\d+\u0002$)/.test(lines[i]) && !(lines[i].includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1]))) para.push(lines[i++]);
        if (para.length) out.push(`<p>${para.map(inlineMd).join("<br>")}</p>`); else i++;
    }
    return out.join("");
}
document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-copy]");
    if (b) { const pre = b.closest(".code").querySelector("code"); copyText(pre.textContent); }
});

// ------------------------------------------------------------------ état & routeur
const state = { me: null, models: [], spaces: [], spaceModels: [], maxSpaces: 1, cleanup: null, checked: false };
const go = (h) => { if (location.hash !== h) location.hash = h; else route(); };
function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const [p, q] = raw.split("?");
    return { parts: p.split("/").filter(Boolean), query: new URLSearchParams(q || "") };
}
const PAGES = {};
const AUTH_ROUTES = new Set(["connexion", "inscription", "verification", "mot-de-passe"]);
window.addEventListener("hashchange", () => route());

async function route() {
    const { parts, query } = parseHash();
    const name = parts[0] || "";
    if (typeof state.cleanup === "function") { try { state.cleanup(); } catch {} state.cleanup = null; }
    document.body.classList.remove("side-open", "fullh");
    $$(".popover").forEach((p) => p.remove());
    if (!state.me && !state.checked) { state.checked = true; await loadMe(); }
    if (!state.me) {
        if (AUTH_ROUTES.has(name)) return showAuth(name, query);
        if (state.pendingCaptcha) return go("#/verification");
        if (!name || name === "bienvenue") return showLanding();
        if (await loadMe()) return route();
        return go("#/connexion");
    }
    if (AUTH_ROUTES.has(name) && name !== "verification") return go("#/accueil");
    if (!name || name === "bienvenue") return go("#/accueil");
    showShell();
    const page = PAGES[name] || PAGES.accueil;
    if (!PAGES[name]) history.replaceState(null, "", "#/accueil");
    setActiveNav(PAGES[name] ? name : "accueil", parts[1]);
    const bb = $("#backBtn"); if (bb) bb.classList.toggle("hidden", !PAGES[name] || name === "accueil");
    document.body.classList.toggle("fullh", ["multichat", "sans-censure", "psychologie", "space", "reviser"].includes(name));
    const view = $("#view");
    view.innerHTML = "";
    window.scrollTo(0, 0);
    try { await page(view, parts.slice(1), query); mountAds(view, name); } catch (e) { console.error(e); view.innerHTML = `<div class="page"><div class="msg err">${esc(e.message || "Erreur")}</div></div>`; }
}
// ------------------------------------------------------------------ publicités (offre Gratuit uniquement, pages hors chat, cadres isolés)
const AD_PAGES = new Set(["accueil", "spaces", "compte", "parametres", "abonnements", "api"]);
let adsOn = null;
function adFrame(slot, w, h) {
    return `<iframe class="adframe" src="/nb/ad/${slot}" width="${w || "100%"}" height="${h}" title="Publicité" loading="lazy" referrerpolicy="no-referrer" sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" scrolling="no" style="border:0;max-width:100%;${w ? "" : "width:100%;"}display:block;margin:0 auto"></iframe>`;
}
async function mountAds(view, name) {
    const me = state.me;
    if (!AD_PAGES.has(name) || !me || me.owner || me.plan !== "free") return;
    if (adsOn === null) { try { adsOn = !!(await api("/api/nb/ads")).enabled; } catch { adsOn = false; } }
    if (!adsOn || !view.isConnected) return;
    const page = view.querySelector(".page");
    if (!page || page.querySelector(".nb-ads")) return;
    const wide = window.innerWidth >= 780;
    const box = document.createElement("aside");
    box.className = "nb-ads";
    box.setAttribute("aria-label", "Publicité");
    box.innerHTML = `<div class="nb-ads-k">Publicité</div>${wide ? adFrame("b728", 728, 90) : adFrame("b320", 320, 50)}${name === "accueil" ? `<div class="nb-ads-row">${adFrame("r300", 300, 250)}${wide ? adFrame("native", 0, 260) : ""}</div>` : ""}<div class="nb-ads-k"><a class="link" href="#/abonnements">Supprimer la publicité avec Plus ou Pro</a></div>`;
    page.appendChild(box);
}
async function loadMe() {
    try {
        const r = await fetch("/api/nb/me", { cache: "no-store", credentials: "same-origin" });
        const d = await r.json().catch(() => ({}));
        if (r.status === 403) { showBlocked(d); return false; }
        if (!r.ok) { state.pendingCaptcha = !!d.pendingCaptcha; return false; }
        state.me = d;
        state.pendingCaptcha = false;
        refreshSpaces();
        api("/api/nb/models").then((m) => { state.models = m.models || []; }).catch(() => {});
        return true;
    } catch { return false; }
}
async function refreshMe() { try { state.me = await api("/api/nb/me"); renderSideFoot(); } catch {} }
async function refreshSpaces() {
    try {
        const d = await api("/api/nb/spaces");
        state.spaces = d.spaces || []; state.spaceModels = d.models || []; state.maxSpaces = d.max || 1;
        renderSpaceNav();
    } catch {}
}
function showBlocked(d) {
    const n = d.notice;
    document.body.innerHTML = `<div style="min-height:100vh;display:grid;place-items:center;padding:24px"><div style="max-width:480px">${kicker("Accès suspendu")}<h1 class="serif" style="font-size:48px;letter-spacing:-.03em;line-height:1;margin:12px 0">${esc(n ? n.title : "Accès suspendu")}</h1><p style="color:var(--ink2)">${esc(n ? n.reason : d.error || "Ce compte n'a plus accès à No Bueno AI.")}</p>${n && n.rules ? `<p class="msg info">${esc(n.rules)}</p>` : ""}${n ? `<p><b>Fin : ${esc(new Date(n.endsAt).toLocaleString("fr-FR"))}</b></p>` : ""}<button class="btn" onclick="fetch('/api/nb/auth/logout',{method:'POST'}).then(()=>location.replace('/'))">Changer de compte</button></div></div>`;
}

// ------------------------------------------------------------------ page d'accueil publique
function wordmark(withLogo = true) { return `<a class="wordmark" href="#/">${withLogo ? `<img src="${LOGO}" alt="">` : ""}No Bueno <em>AI</em></a>`; }
function showLanding() {
    $("#boot") && $("#boot").remove();
    $("#shell").classList.add("hidden");
    document.title = "No Bueno AI — révise, discute, construis";
    const a = $("#auth");
    a.classList.remove("hidden");
    a.style.display = "block";
    a.innerHTML = `
    <div class="lp">
      <div class="gridbg lp-top">
        <div class="lp-wrap">
          <header class="lp-nav">
            ${wordmark()}
            <nav aria-label="Navigation principale"><a class="ulink" href="#outils" data-scroll>Outils</a><a class="ulink" href="#approche" data-scroll>Approche</a><a class="ulink" href="#/connexion">Se connecter</a></nav>
            <a class="btn sm primary" href="#/inscription">Créer un compte</a>
          </header>
          <section class="lp-hero">
            <div>
              ${kicker("Plateforme d'IA en français · 2026")}
              <h1>Tes cours deviennent des fiches. Tes idées deviennent <em>des sites.</em></h1>
              <p class="sub">No Bueno AI réunit cinq outils d'IA : réviser à partir d'une photo de cours, discuter avec huit modèles, faire coder un projet complet, parler sans filtre, et se faire lire entre les lignes.</p>
              <div class="lp-cta"><a class="btn primary" href="#/inscription">Créer un compte gratuit</a><a class="ulink" href="#/connexion">J'ai déjà un compte →</a></div>
            </div>
            <div class="lp-art">${heroScene(18, 16, 11)}<div class="cap"><span>Fig. 01 · La mascotte, en 8 bits</span><span>No Bueno AI</span></div></div>
          </section>
        </div>
      </div>
      <div class="lp-wrap">
        <section class="lp-manifeste" id="approche">
          <div class="lp-art">${scene({ cols: 12, rows: 12, seed: 21, plateau: [1, 8, 4], sprite: { rows: PX.book, map: { X: "#1A1918", A: "#D94E28" }, px: 16, col: 2.3, row: 3.3 }, stars: 3 })}<div class="cap"><span>Fig. 02 · Prendre des notes</span></div></div>
          <div>
            ${kicker("Approche")}
            <p class="quote">L'IA n'a pas besoin d'être spectaculaire. Elle doit <em>faire le travail</em>, et te rendre le reste de ta journée.</p>
            <div class="cols">
              <p>Chaque outil part d'un geste concret : une photo de cours, une question, une description de projet. Pas de tableau de bord à apprendre, pas de jargon. Tu envoies, No Bueno AI rend une fiche, une réponse, un site en ligne.</p>
              <p>Derrière, plusieurs modèles travaillent pour toi : Nemotron pour réviser, DeepSeek pour coder, Qwen, GLM et Nex pour discuter, un modèle abliteré pour les questions que les autres esquivent. Tu choisis, ou tu laisses faire.</p>
            </div>
            <div class="facts"><div class="blk sm"><b>5</b><span>outils</span></div><div class="blk sm tint"><b>8</b><span>modèles au choix</span></div><div class="blk sm"><b>20</b><span>crédits offerts par jour</span></div></div>
          </div>
        </section>
        <section class="lp-index" id="outils">
          <div class="head"><h2>Index des outils</h2>${kicker("Sélection · 3 sur 5")}</div>
          <a class="idx-row" href="#/inscription"><span class="no">01</span>${tileArt("book")}<h3>Réviser</h3><div class="desc"><p>Photographie ton cours, même manuscrit. No Bueno AI en tire une fiche de révision, des flashcards et quatre mini-jeux, puis répond à tes questions.</p><div class="tags">${chip("model", "Nemotron 3.5 Super VL")}${chip("clip", "Photos, PDF")}${chip("coin", "2 crédits")}</div></div><span class="arr">&gt;</span></a>
          <a class="idx-row" href="#/inscription"><span class="no">02</span>${tileArt("chat")}<h3>Multichat</h3><div class="desc"><p>Une conversation, huit modèles. Passe de Qwen à GLM en plein échange, avec une recherche qui comprend même « qwem ».</p><div class="tags">${chip("model", "8 modèles")}${chip("search", "Recherche tolérante")}${chip("coin", "0,5 à 1 crédit")}</div></div><span class="arr">&gt;</span></a>
          <a class="idx-row" href="#/inscription"><span class="no">03</span>${tileArt("pen")}<h3>Création</h3><div class="desc"><p>Décris un site, une application ou un jeu. L'agent planifie, écrit chaque fichier et te livre un aperçu en ligne et une archive .zip.</p><div class="tags">${chip("code", "Agent de code")}${chip("layout", "Sites, apps, jeux")}${chip("clip", "Export .zip")}</div></div><span class="arr">&gt;</span></a>
          <p class="idx-more">Et aussi : <b>Sans censure</b>, le modèle sans filtre · <b>Psychologie</b>, qui retourne tes questions · <b>Spaces</b>, ton propre assistant · une <b>API</b> compatible OpenAI.</p>
        </section>
      </div>
      <footer class="lp-foot">
        ${skyline(4)}
        <div class="lp-wrap">
          <div class="grid">
            <div>${wordmark(false)}<p style="font-size:14px;color:rgba(248,247,244,.7);max-width:300px;margin:14px 0 0">Des outils d'IA en français, conçus et hébergés par JDInfinity.</p></div>
            <div><h4>Outils</h4><ul><li><a href="#/inscription">Réviser</a></li><li><a href="#/inscription">Multichat</a></li><li><a href="#/inscription">Création</a></li><li><a href="#/inscription">Sans censure</a></li><li><a href="#/inscription">Psychologie</a></li></ul></div>
            <div><h4>Compte</h4><ul><li><a href="#/connexion">Se connecter</a></li><li><a href="#/inscription">Créer un compte</a></li><li><a href="#/mot-de-passe">Mot de passe oublié</a></li></ul></div>
            <div><h4>Informations</h4><ul><li><a href="/conditions.html">Conditions d'utilisation</a></li><li><a href="/conditions.html">Données personnelles</a></li></ul></div>
          </div>
          <div class="base"><span>© ${new Date().getFullYear()} No Bueno AI · JDInfinity</span><span>Hébergé en France</span></div>
        </div>
      </footer>
    </div>`;
    $$("[data-scroll]", a).forEach((l) => l.onclick = (e) => { e.preventDefault(); const t = $(l.getAttribute("href"), a); if (t) t.scrollIntoView({ behavior: prefs.reduceMotion ? "auto" : "smooth" }); });
    window.scrollTo(0, 0);
}

// ------------------------------------------------------------------ connexion / inscription
const OAUTH_ICONS = {
    google: '<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.9z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"/></svg>',
    apple: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M16.37 12.62c-.02-2.3 1.88-3.4 1.96-3.46-1.07-1.56-2.73-1.78-3.32-1.8-1.41-.14-2.76.83-3.48.83-.72 0-1.82-.81-3-.79-1.54.02-2.96.9-3.76 2.28-1.6 2.78-.41 6.9 1.15 9.16.76 1.1 1.67 2.34 2.86 2.3 1.15-.05 1.58-.74 2.97-.74 1.38 0 1.77.74 2.98.72 1.23-.02 2.01-1.12 2.76-2.23.87-1.28 1.230-2.52 1.25-2.58-.03-.01-2.4-.92-2.42-3.66zM14.1 5.86c.63-.77 1.06-1.83.94-2.89-.91.04-2.01.61-2.66 1.37-.58.67-1.09 1.75-.96 2.79 1.02.08 2.05-.52 2.68-1.27z"/></svg>',
    microsoft: '<svg viewBox="0 0 23 23"><path fill="#f35325" d="M1 1h10v10H1z"/><path fill="#81bc06" d="M12 1h10v10H12z"/><path fill="#05a6f0" d="M1 12h10v10H1z"/><path fill="#ffba08" d="M12 12h10v10H12z"/></svg>',
};
const AUTH_ERRORS = {
    "non-configure-google": "La connexion avec Google n'est pas encore activée sur No Bueno AI. Utilise ton adresse e-mail en attendant.",
    "non-configure-microsoft": "La connexion avec Microsoft n'est pas encore activée sur No Bueno AI. Utilise ton adresse e-mail en attendant.",
    "non-configure-apple": "La connexion avec Apple n'est pas encore activée sur No Bueno AI. Utilise ton adresse e-mail en attendant.",
    annule: "Connexion annulée.", "session-expiree": "La connexion a expiré. Réessaie.",
    echange: "Le fournisseur n'a pas pu confirmer ta connexion. Réessaie.", "jeton-invalide": "Réponse de connexion invalide. Réessaie.",
    "email-absent": "Ce compte ne fournit pas d'adresse e-mail. Utilise une autre méthode de connexion.",
    "email-non-verifie": "L'adresse e-mail de ce compte n'est pas vérifiée chez le fournisseur. Utilise une autre méthode de connexion.",
    suspendu: "Ce compte est temporairement suspendu.", banni: "Ce compte est banni.",
    fournisseur: "Le fournisseur de connexion a renvoyé une erreur.", "trop-de-tentatives": "Trop de tentatives. Réessaie dans quelques minutes.",
    interne: "Erreur interne pendant la connexion. Réessaie.",
};
const auth = { email: "" };
function authShell(inner) {
    $("#boot") && $("#boot").remove();
    $("#shell").classList.add("hidden");
    const a = $("#auth");
    a.classList.remove("hidden");
    a.style.display = "";
    a.innerHTML = `
    <aside class="auth-side gridbg">
      ${wordmark()}
      <div class="art-wrap">${heroScene(14, 14, 5)}</div>
      <blockquote>Révise, discute, construis. <em>Une seule adresse.</em></blockquote>
    </aside>
    <main class="auth-main"><div class="top"><a class="ulink" href="#/">← Retour au site</a></div><div class="auth-card">${inner}</div><div></div></main>`;
    return a;
}
function oauthButtons() {
    return `<div class="divider">ou</div><div class="oauth">
      <a class="btn" href="/auth/google/start" data-oauth="google">${OAUTH_ICONS.google}Se connecter avec Google</a>
      <a class="btn" href="/auth/apple/start" data-oauth="apple">${OAUTH_ICONS.apple}Se connecter avec Apple</a>
      <a class="btn" href="/auth/microsoft/start" data-oauth="microsoft">${OAUTH_ICONS.microsoft}Se connecter avec Microsoft</a>
    </div>`;
}
function setMsg(root, text, kind = "err") { const box = $("[data-msg]", root); if (box) box.innerHTML = text ? `<div class="msg ${kind}">${text}</div>` : ""; }
function pwField(id, placeholder, autocomplete) {
    return `<div class="pw-wrap"><input class="input" id="${id}" type="password" placeholder="${esc(placeholder)}" autocomplete="${autocomplete}" required><button type="button" class="icon-btn" data-eye="${id}" aria-label="Afficher le mot de passe">${ic("eye")}</button></div>`;
}
function wireEyes(root) { $$("[data-eye]", root).forEach((b) => b.onclick = () => { const i = $("#" + b.dataset.eye, root); i.type = i.type === "password" ? "text" : "password"; }); }
function showAuth(name, query) {
    document.title = "Connexion · No Bueno AI";
    if (name === "inscription") return authSignup();
    if (name === "verification") return authCaptcha();
    if (name === "mot-de-passe") return authReset(query);
    return authLogin(query);
}
function authLogin(query) {
    const err = query.get("erreur");
    const a = authShell(`
      ${kicker("Compte")}
      <h2>Se connecter</h2>
      <p class="sub">Content de te revoir.</p>
      <div data-msg>${err ? `<div class="msg err">${esc(AUTH_ERRORS[err] || "La connexion a échoué.")}</div>` : ""}</div>
      <form id="fEmail" novalidate>
        <label class="field"><span>Adresse e-mail</span><input class="input" id="email" type="email" inputmode="email" autocomplete="username email" placeholder="toi@exemple.com" value="${esc(auth.email)}"></label>
        <div id="pwBlock" class="hidden">
          <label class="field"><span>Mot de passe</span>${pwField("pw", "Ton mot de passe", "current-password")}</label>
          <div class="auth-row"><a href="#/mot-de-passe" id="forgot" class="link" style="font-size:13px">Mot de passe oublié ?</a></div>
        </div>
        <button class="btn primary block" id="go" type="submit" style="height:46px">Continuer</button>
      </form>
      <p class="auth-create"><a href="#/inscription" class="link" id="toSignup">Créer un compte</a></p>
      ${oauthButtons()}
      <p class="auth-legal">En continuant, tu acceptes les <a href="/conditions.html" target="_blank">conditions d'utilisation</a>.</p>`);
    wireEyes(a);
    const emailI = $("#email", a), pwI = $("#pw", a), btn = $("#go", a);
    let stage = "email";
    emailI.addEventListener("input", () => { if (stage !== "email") { stage = "email"; $("#pwBlock", a).classList.add("hidden"); btn.textContent = "Continuer"; } });
    $("#toSignup", a).onclick = () => { auth.email = emailI.value.trim(); };
    $("#forgot", a).onclick = () => { auth.email = emailI.value.trim(); };
    $("#fEmail", a).addEventListener("submit", async (e) => {
        e.preventDefault();
        setMsg(a, "");
        const email = emailI.value.trim().toLowerCase();
        auth.email = email;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setMsg(a, "Entre une adresse e-mail valide."); emailI.focus(); return; }
        if (stage === "email") {
            busy(btn, true);
            try {
                const d = await api("/api/nb/auth/lookup", { body: { email } });
                busy(btn, false);
                if (!d.exists) {
                    setMsg(a, `Aucun compte n'est associé à <b>${esc(email)}</b>. <button type="button" class="link" id="mk">Créer un compte</button>`, "info");
                    $("#mk", a).onclick = () => go("#/inscription");
                    return;
                }
                if (d.legacy) {
                    setMsg(a, `Ton compte vient de l'ancienne version de No Bueno AI et ton historique est conservé. Choisis un mot de passe pour le récupérer : on t'envoie un code.<br><br><button type="button" class="btn sm primary" id="claim">Récupérer mon compte</button>`, "info");
                    $("#claim", a).onclick = () => go("#/mot-de-passe?ancien=1");
                    return;
                }
                if (!d.methods.includes("password")) {
                    const names = d.methods.map((m) => ({ google: "Google", apple: "Apple", microsoft: "Microsoft" }[m])).join(" ou ");
                    setMsg(a, `Ce compte utilise la connexion avec <b>${esc(names)}</b>. Utilise le bouton correspondant ci-dessous.`, "info");
                    d.methods.forEach((m) => { const b = $(`[data-oauth="${m}"]`, a); if (b) b.style.borderColor = "var(--ink)"; });
                    return;
                }
                stage = "password";
                $("#pwBlock", a).classList.remove("hidden");
                btn.textContent = "Se connecter";
                pwI.focus();
            } catch (er) { busy(btn, false); setMsg(a, esc(er.message)); }
            return;
        }
        if (!pwI.value) { setMsg(a, "Entre ton mot de passe."); pwI.focus(); return; }
        busy(btn, true, "Connexion…");
        try {
            const d = await api("/api/nb/auth/login", { body: { email, password: pwI.value } });
            if (d.captcha) return go("#/verification");
            await afterLogin();
        } catch (er) {
            busy(btn, false);
            if (er.data && er.data.legacy) { go("#/mot-de-passe?ancien=1"); return; }
            setMsg(a, esc(er.message));
            pwI.select();
        }
    });
    emailI.focus();
}
async function afterLogin() {
    state.me = null;
    if (await loadMe()) go("#/accueil"); else go("#/connexion");
}
function codeStep(a, email, { onVerify, onResend }) {
    a.querySelector(".auth-card").innerHTML = `
      ${kicker("Vérification")}
      <h2>Vérifie ton e-mail</h2>
      <p class="sub">Un code à 6 chiffres vient d'être envoyé à <b>${esc(email)}</b>. S'il n'est pas dans ta boîte de réception, regarde dans « Promotions » ou « Spam ».</p>
      <div data-msg></div>
      <form id="fCode" novalidate>
        <label class="field"><span>Code de vérification</span><input class="input code-input" id="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="······"></label>
        <button class="btn primary block" id="vgo" type="submit" style="height:46px">Vérifier</button>
      </form>
      <p class="auth-create"><button class="link" id="resend" type="button">Renvoyer le code</button> · <a class="link" href="#/connexion">Annuler</a></p>`;
    const c = $("#code", a), btn = $("#vgo", a);
    c.focus();
    c.addEventListener("input", () => { c.value = c.value.replace(/\D/g, "").slice(0, 6); if (c.value.length === 6) $("#fCode", a).requestSubmit(); });
    $("#fCode", a).addEventListener("submit", async (e) => {
        e.preventDefault();
        if (c.value.length !== 6) { setMsg(a, "Le code contient 6 chiffres."); return; }
        busy(btn, true, "Vérification…");
        try { await onVerify(c.value); } catch (er) { busy(btn, false); setMsg(a, esc(er.message)); c.select(); }
    });
    $("#resend", a).onclick = async (e) => {
        busy(e.target, true);
        try { await onResend(); setMsg(a, "Nouveau code envoyé.", "ok"); } catch (er) { setMsg(a, esc(er.message)); }
        busy(e.target, false);
    };
}
const pwOk = (pw) => pw.length >= 8 && /[A-Za-z]/.test(pw) && /\d/.test(pw);
function authSignup() {
    const a = authShell(`
      ${kicker("Nouveau compte")}
      <h2>Créer un compte</h2>
      <p class="sub">Gratuit. 20 crédits offerts chaque jour.</p>
      <div data-msg></div>
      <form id="fSign" novalidate>
        <label class="field"><span>Adresse e-mail</span><input class="input" id="email" type="email" inputmode="email" autocomplete="email" placeholder="toi@exemple.com" value="${esc(auth.email)}"></label>
        <label class="field"><span>Mot de passe</span>${pwField("pw", "8 caractères minimum, lettres et chiffres", "new-password")}</label>
        <label class="field"><span>Confirmation du mot de passe</span>${pwField("pw2", "Retape ton mot de passe", "new-password")}</label>
        <label class="check" style="margin:0 0 18px"><input type="checkbox" id="terms"><span>J'accepte les <a href="/conditions.html" target="_blank">conditions d'utilisation</a> et la politique de confidentialité.</span></label>
        <button class="btn primary block" id="sgo" type="submit" style="height:46px">Créer mon compte</button>
      </form>
      <p class="auth-create">Déjà un compte ? <a href="#/connexion" class="link">Se connecter</a></p>
      ${oauthButtons()}`);
    wireEyes(a);
    $("#fSign", a).addEventListener("submit", async (e) => {
        e.preventDefault();
        setMsg(a, "");
        const email = $("#email", a).value.trim().toLowerCase(), pw = $("#pw", a).value, pw2 = $("#pw2", a).value;
        auth.email = email;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMsg(a, "Entre une adresse e-mail valide.");
        if (!pwOk(pw)) return setMsg(a, "Le mot de passe doit contenir au moins 8 caractères, dont une lettre et un chiffre.");
        if (pw !== pw2) return setMsg(a, "Les deux mots de passe ne sont pas identiques.");
        if (!$("#terms", a).checked) return setMsg(a, "Accepte les conditions d'utilisation pour continuer.");
        const btn = $("#sgo", a);
        busy(btn, true, "Envoi du code…");
        try {
            await api("/api/nb/auth/signup/start", { body: { email, password: pw, confirm: pw2, acceptTerms: true } });
            codeStep(a, email, {
                onVerify: async (code) => { const d = await api("/api/nb/auth/signup/verify", { body: { email, code } }); if (d.captcha) go("#/verification"); else afterLogin(); },
                onResend: () => api("/api/nb/auth/signup/resend", { body: { email } }),
            });
        } catch (er) {
            busy(btn, false);
            setMsg(a, esc(er.message) + (er.status === 409 ? ` <a href="#/connexion" class="link">Se connecter</a>` : ""));
        }
    });
}
function authReset(query) {
    const legacy = query.get("ancien") === "1";
    const a = authShell(`
      ${kicker(legacy ? "Ancien compte" : "Mot de passe")}
      <h2>${legacy ? "Récupérer mon compte" : "Mot de passe oublié"}</h2>
      <p class="sub">${legacy ? "Ton historique, dont tes conversations Sans censure, sera conservé. Choisis le mot de passe de ton compte." : "Choisis un nouveau mot de passe. Un code t'est envoyé pour confirmer que l'adresse est à toi."}</p>
      <div data-msg></div>
      <form id="fReset" novalidate>
        <label class="field"><span>Adresse e-mail</span><input class="input" id="email" type="email" autocomplete="email" value="${esc(auth.email)}"></label>
        <label class="field"><span>Nouveau mot de passe</span>${pwField("pw", "8 caractères minimum, lettres et chiffres", "new-password")}</label>
        <label class="field"><span>Confirmation</span>${pwField("pw2", "Retape le mot de passe", "new-password")}</label>
        <button class="btn primary block" id="rgo" type="submit" style="height:46px">Recevoir le code</button>
      </form>
      <p class="auth-create"><a href="#/connexion" class="link">Retour à la connexion</a></p>`);
    wireEyes(a);
    $("#fReset", a).addEventListener("submit", async (e) => {
        e.preventDefault();
        const email = $("#email", a).value.trim().toLowerCase(), pw = $("#pw", a).value, pw2 = $("#pw2", a).value;
        auth.email = email;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setMsg(a, "Entre une adresse e-mail valide.");
        if (!pwOk(pw)) return setMsg(a, "Le mot de passe doit contenir au moins 8 caractères, dont une lettre et un chiffre.");
        if (pw !== pw2) return setMsg(a, "Les deux mots de passe ne sont pas identiques.");
        const btn = $("#rgo", a);
        busy(btn, true, "Envoi du code…");
        try {
            await api("/api/nb/auth/reset/start", { body: { email } });
            codeStep(a, email, {
                onVerify: async (code) => { const d = await api("/api/nb/auth/reset/verify", { body: { email, code, password: pw, confirm: pw2 } }); if (d.captcha) go("#/verification"); else afterLogin(); },
                onResend: () => api("/api/nb/auth/reset/start", { body: { email } }),
            });
        } catch (er) { busy(btn, false); setMsg(a, esc(er.message)); }
    });
}

// SHA-256 (preuve de travail du captcha, sans dépendre de crypto.subtle)
function sha256(msg) {
    const K = sha256.K || (sha256.K = Uint32Array.from([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]));
    const bytes = new TextEncoder().encode(msg);
    const len = bytes.length, bitLen = len * 8;
    const total = ((len + 9 + 63) >> 6) << 6;
    const buf = new Uint8Array(total); buf.set(bytes); buf[len] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(total - 4, bitLen >>> 0); dv.setUint32(total - 8, Math.floor(bitLen / 4294967296));
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a, h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);
    for (let off = 0; off < total; off += 64) {
        for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4);
        for (let i = 16; i < 64; i++) {
            const x = w[i - 15], y = w[i - 2];
            const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
            const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
        }
        let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
        for (let i = 0; i < 64; i++) {
            const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
            const t1 = (h + S1 + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
            const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
            const t2 = (S0 + ((a & b) ^ (a & c) ^ (b & c))) | 0;
            h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
        }
        h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0; h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }
    return [h0 >>> 0, h1 >>> 0];
}
function solvePow(salt, bits, onProgress) {
    return new Promise((resolve) => {
        let nonce = 0;
        const mask = bits >= 32 ? 0xffffffff : (0xffffffff << (32 - bits)) >>> 0;
        const step = () => {
            const end = nonce + 4000;
            for (; nonce < end; nonce++) { if ((sha256(`${salt}:${nonce}`)[0] & mask) === 0) return resolve(String(nonce)); }
            onProgress && onProgress(Math.min(0.97, nonce / (Math.pow(2, bits) * 1.5)));
            setTimeout(step, 0);
        };
        step();
    });
}
async function authCaptcha() {
    const a = authShell(`
      ${kicker("Dernière étape")}
      <h2>Vérification</h2>
      <p class="sub">Prouve que tu n'es pas un robot : <b>clique sur l'image qui n'est pas une vraie photo de chien.</b></p>
      <div data-msg></div>
      <div class="cap-grid" id="capGrid"></div>
      <div class="cap-pow"><span>Vérification automatique</span><div class="bar"><i id="powBar"></i></div><span id="powTxt">…</span></div>
      <p class="auth-create"><button class="link" type="button" id="capNew">Autres images</button> · <a href="#/connexion" class="link" id="capQuit">Annuler</a></p>`);
    $("#capQuit", a).onclick = () => fetch("/api/nb/auth/logout", { method: "POST" });
    let cur = null;
    async function load() {
        setMsg(a, "");
        $("#capGrid", a).innerHTML = "";
        let d;
        try { d = await api("/api/nb/captcha/new"); }
        catch (er) { setMsg(a, esc(er.message) + ' <a class="link" href="#/connexion">Se reconnecter</a>'); return; }
        cur = { id: d.id, nonce: null, choice: null };
        const mine = cur;
        $("#capGrid", a).innerHTML = d.tiles.map((src, i) => `<button type="button" class="cap-tile" data-i="${i}"><img src="${src}" alt="Image ${i + 1}" draggable="false"></button>`).join("");
        $("#powBar", a).style.width = "0%"; $("#powTxt", a).textContent = "en cours";
        solvePow(d.pow.salt, d.pow.bits, (p) => { if (cur === mine) $("#powBar", a).style.width = Math.round(p * 100) + "%"; }).then((n) => {
            if (cur !== mine) return;
            mine.nonce = n; $("#powBar", a).style.width = "100%"; $("#powTxt", a).textContent = "terminée";
            if (mine.choice != null) submit();
        });
    }
    async function submit() {
        if (!cur || cur.nonce == null || cur.choice == null || cur.sent) return;
        cur.sent = true;
        try {
            await api("/api/nb/captcha/verify", { body: { id: cur.id, choice: cur.choice, nonce: cur.nonce } });
            setMsg(a, "Vérification réussie. Bienvenue sur No Bueno AI.", "ok");
            setTimeout(afterLogin, 500);
        } catch (er) {
            if (er.data && er.data.retry) { toast(er.message, "err"); load(); }
            else setMsg(a, esc(er.message) + ' <a class="link" href="#/connexion">Se reconnecter</a>');
        }
    }
    $("#capGrid", a).addEventListener("click", (e) => {
        const t = e.target.closest(".cap-tile");
        if (!t || !cur || cur.sent) return;
        $$(".cap-tile", a).forEach((x) => x.classList.toggle("sel", x === t));
        cur.choice = +t.dataset.i;
        if (cur.nonce == null) $("#powTxt", a).textContent = "presque…";
        submit();
    });
    $("#capNew", a).onclick = load;
    load();
}

// ------------------------------------------------------------------ coquille de l'application
const NAV = [
    { sec: null, items: [{ id: "accueil", icon: "home", label: "Accueil" }] },
    { sec: "Outils", items: [
        { id: "reviser", icon: "book", label: "Réviser" },
        { id: "multichat", icon: "chat", label: "Multichat" },
        { id: "sans-censure", icon: "key", label: "Sans censure" },
        { id: "creation", icon: "pen", label: "Création", href: "/creer/" },
        { id: "psychologie", icon: "eye", label: "Psychologie" },
    ] },
    { sec: "Mon espace", items: [
        { id: "compte", icon: "user", label: "Mon compte" },
        { id: "spaces", icon: "grid", label: "Mes spaces" },
        { id: "parametres", icon: "sliders", label: "Paramètres" },
        { id: "abonnements", icon: "card", label: "Abonnements" },
        { id: "api", icon: "code", label: "Jetons API" },
    ] },
];
function showShell() {
    $("#boot") && $("#boot").remove();
    const a = $("#auth");
    a.classList.add("hidden"); a.innerHTML = ""; a.style.display = "";
    const sh = $("#shell");
    if (!sh.dataset.ready) {
        sh.dataset.ready = "1";
        sh.innerHTML = `
        <aside id="side" aria-label="Navigation">
          <div class="side-head">${wordmark()}</div>
          <nav class="side-nav" id="sideNav">${NAV.map((g) => `${g.sec ? `<div class="side-sec">${g.sec}</div>` : ""}${g.items.map((it) => `<a class="nav-a" data-nav="${it.id}" href="${it.href || "#/" + it.id}">${ic(it.icon)}${it.label}${it.id === "spaces" ? '<span class="nb" id="spCount"></span>' : ""}</a>${it.id === "spaces" ? '<div class="nav-sub" id="spaceNav"></div>' : ""}`).join("")}`).join("")}</nav>
          <div class="side-foot" id="sideFoot"></div>
        </aside>
        <div id="scrimSide"></div>
        <div id="main">
          <header id="top">
            <button class="icon-btn" id="menuBtn" aria-label="Menu">${ic("menu")}</button>
            <a class="btn sm ghost hidden" id="backBtn" href="#/accueil" title="Revenir au menu des outils">${ic("left")}<span class="lbl">Menu</span></a>
            <div class="crumb" id="crumb"></div>
            <div class="grow"></div>
            <button class="btn sm primary" id="newSpaceBtn" title="Créer un space">${ic("plus")}<span class="lbl">Créer un space</span></button>
          </header>
          <div id="view"></div>
        </div>`;
        $(".side-head .wordmark", sh).setAttribute("href", "#/accueil");
        $("#menuBtn").onclick = () => document.body.classList.toggle("side-open");
        $("#scrimSide").onclick = () => document.body.classList.remove("side-open");
        $("#newSpaceBtn").onclick = () => openSpaceEditor();
    }
    sh.classList.remove("hidden");
    renderSideFoot();
    renderSpaceNav();
}
function setCrumb(...parts) { const c = $("#crumb"); if (c) c.innerHTML = parts.map((p, i) => i === parts.length - 1 ? `<b>${esc(p)}</b>` : `<span>${esc(p)}</span><span>/</span>`).join(""); }
function setActiveNav(id, sub) {
    $$(".nav-a[data-nav]").forEach((a) => a.classList.toggle("on", a.dataset.nav === id));
    $$("#spaceNav .nav-a").forEach((a) => a.classList.toggle("on", id === "space" && a.dataset.sp === sub));
}
function renderSideFoot() {
    const f = $("#sideFoot");
    if (!f || !state.me) return;
    const me = state.me, q = me.quota || {};
    const pct = q.unlimited ? 0 : q.percent || 0;
    const name = me.displayName || me.email.split("@")[0];
    f.innerHTML = `
      <div class="quota-box" id="quotaBox" title="Crédits du jour">
        <div class="row"><span>Crédits du jour</span><b>${q.unlimited ? "Illimités" : `${fmtCredits(q.limit - q.used)} / ${fmtCredits(q.limit)}`}</b></div>
        <div class="bar${pct >= 85 ? " warn" : ""}"><i style="width:${q.unlimited ? 100 : 100 - pct}%"></i></div>
      </div>
      <div class="me-row"><div class="avatar">${esc(name[0].toUpperCase())}</div><div class="who"><b>${esc(name)}</b><span>${esc(q.planName || "Gratuit")}</span></div>
      <button class="icon-btn" id="logoutBtn" title="Se déconnecter" aria-label="Se déconnecter">${ic("logout")}</button></div>`;
    $("#quotaBox").onclick = () => go("#/abonnements");
    $("#logoutBtn").onclick = logout;
}
async function logout() {
    await fetch("/api/nb/auth/logout", { method: "POST" }).catch(() => {});
    state.me = null;
    $("#shell").classList.add("hidden");
    go("#/");
}
function renderSpaceNav() {
    const box = $("#spaceNav");
    if (!box) return;
    $("#spCount").textContent = state.spaces.length ? (state.me && state.me.owner ? `${state.spaces.length}` : `${state.spaces.length}/${state.maxSpaces}`) : "";
    box.innerHTML = state.spaces.length
        ? state.spaces.map((s) => `<a class="nav-a" data-sp="${s.id}" href="#/space/${s.id}">${mono(s.name)}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(s.name)}</span></a>`).join("")
        : `<div class="nav-empty">Aucun space pour l'instant</div>`;
}
function applyQuota(q) { if (q && state.me) { state.me.quota = q; renderSideFoot(); } }

// ------------------------------------------------------------------ tableau de bord
const TOOLS = [
    { id: "reviser", px: "book", title: "Réviser avec No Bueno AI", desc: "Envoie tes cours en photo, PDF ou fiche. L'IA en tire une fiche de révision, des flashcards, quatre mini-jeux, ou en discute avec toi.", tags: [["model", "Nemotron 3.5 Super VL"], ["clip", "Photos, PDF"], ["coin", "2 crédits par action"]] },
    { id: "multichat", px: "chat", title: "Multichat", desc: "Discute avec une IA textuelle et change de modèle à tout moment parmi les modèles NVIDIA et ModelScope.", tags: [["model", "Nemotron, Mistral, Qwen, GLM"], ["search", "Recherche tolérante"], ["coin", "0,5 à 1 crédit"]] },
    { id: "sans-censure", px: "lock", title: "Sans censure", desc: "Le modèle abliteré : conversation sans filtre, images, vidéos, sites, applications, recherche Web et Dark Web, voix.", tags: [["image", "Images, vidéos"], ["globe", "Web, Dark Web"], ["coin", "1 crédit par message"]] },
    { id: "creation", href: "/creer/", px: "pen", title: "Création d'applications, de sites et de projets", desc: "Décris ton projet : l'agent le planifie, écrit chaque fichier et te livre un aperçu en ligne et une archive .zip, directement dans ton navigateur.", tags: [["code", "Agent de code"], ["layout", "Sites, apps, jeux, 3D"], ["coin", "2 crédits par étape"]] },
    { id: "psychologie", px: "eye", title: "Psychologie", desc: "Une IA qui ne se contente pas de répondre : elle retourne tes questions pour révéler ce qu'elles disent de toi.", tags: [["eye", "Perception"], ["coin", "1 crédit par message"], ["bulb", "Aucun historique visible"]] },
];
PAGES.accueil = async (view) => {
    document.title = "Accueil · No Bueno AI";
    setCrumb("Accueil");
    const me = state.me;
    const hour = new Date().getHours();
    const hello = hour >= 18 || hour < 5 ? "Bonsoir" : "Bonjour";
    const name = me.displayName || "";
    const today = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const q = me.quota || {};
    view.innerHTML = `<div class="page gridbg-page">
      <div class="dash-head blk"><div class="mos">${scene({ cols: 9, rows: 5, cell: 18, seed: 3, stars: 0 })}</div><div>${kicker(today)}<h1 class="serif">${hello}${name ? `, <em>${esc(name)}</em>` : ""}.</h1></div><p class="side-note">${q.unlimited ? "Crédits illimités aujourd'hui." : `Il te reste <b>${fmtCredits(q.limit - q.used)} crédits</b> aujourd'hui.`} <a class="link" href="#/abonnements">Détails</a></p></div>
      <div class="tools">${TOOLS.map((t, i) => `
        <a class="tool" href="${t.href || "#/" + t.id}">
          <span class="no">${String(i + 1).padStart(2, "0")}</span>
          ${tileArt(t.px)}
          <span class="body"><h3>${esc(t.title)}</h3><p>${esc(t.desc)}</p><span class="tags">${t.tags.map(([ic2, tx]) => chip(ic2, tx)).join("")}</span></span>
          <span class="arr">&gt;</span>
        </a>`).join("")}</div>
      <div class="sec-title"><h2>Mes spaces</h2><button class="btn sm" id="hsNew">${ic("plus")}<span class="lbl">Créer un space</span></button></div>
      <div id="homeSpaces"></div>
    </div>`;
    $("#hsNew").onclick = () => openSpaceEditor();
    const draw = () => {
        const box = $("#homeSpaces");
        if (!box) return;
        box.innerHTML = state.spaces.map(spaceRow).join("") + (state.spaces.length < state.maxSpaces || me.owner ? `<button class="space-row new" id="hsNew2"><span class="mono">+</span><span><b>Créer un space</b><p>Ton propre assistant : un modèle à 0,5 crédit et le prompt système de ton choix.</p></span><span></span><span class="arr">&gt;</span></button>` : "");
        const n = $("#hsNew2"); if (n) n.onclick = () => openSpaceEditor();
    };
    draw();
    await refreshSpaces();
    draw();
};
function spaceRow(s) {
    const m = state.spaceModels.find((x) => x.id === s.model);
    return `<a class="space-row" href="#/space/${s.id}">${mono(s.name)}<span style="min-width:0"><b>${esc(s.name)}</b><p>${esc(s.description || s.systemPrompt)}</p></span><span class="chip">${ic("model")}${esc(m ? m.name : s.model)} · ${s.messages} message${s.messages > 1 ? "s" : ""}</span><span class="arr">&gt;</span></a>`;
}
PAGES.spaces = async (view) => {
    document.title = "Mes spaces · No Bueno AI";
    setCrumb("Mon espace", "Mes spaces");
    await refreshSpaces();
    view.innerHTML = `<div class="page">${kicker("Mon espace")}<h1>Mes spaces</h1><p class="lead">Un space est ton propre assistant : un modèle d'IA ModelScope à 0,5 crédit par requête et le prompt système de ton choix. ${state.me.owner ? "" : `Tu peux en avoir ${state.maxSpaces} au maximum et le supprimer à tout moment.`}</p><div style="border-top:1px solid var(--ink)">${state.spaces.map(spaceRow).join("")}${state.spaces.length < state.maxSpaces || state.me.owner ? `<button class="space-row new" id="spNew"><span class="mono">+</span><span><b>Créer un space</b><p>Choisis un modèle et écris son prompt système.</p></span><span></span><span class="arr">&gt;</span></button>` : ""}</div></div>`;
    const n = $("#spNew"); if (n) n.onclick = () => openSpaceEditor();
};

// ------------------------------------------------------------------ éditeur de space
const SPACE_TEMPLATES = [
    { n: "Prof d'anglais", p: "Tu es un professeur d'anglais patient. Tu corriges mes phrases, expliques mes erreurs simplement en français, puis continues la conversation en anglais avec des phrases de mon niveau." },
    { n: "Coach sportif", p: "Tu es un coach sportif motivant. Tu me proposes des séances adaptées à mon niveau et à mon matériel, avec échauffement, exercices (séries, répétitions) et retour au calme." },
    { n: "Chef cuisinier", p: "Tu es un chef cuisinier. À partir des ingrédients que je te donne, tu proposes des recettes simples, avec quantités, étapes numérotées et temps de préparation." },
    { n: "Rédacteur", p: "Tu es un rédacteur professionnel. Tu reformules mes textes pour qu'ils soient clairs, polis et efficaces (e-mails, lettres, posts LinkedIn), en gardant mon idée." },
];
async function openSpaceEditor(existing) {
    if (!existing) {
        await refreshSpaces();
        if (state.spaces.length >= state.maxSpaces && !state.me.owner) {
            const s = state.spaces[0];
            modal({ title: "Limite atteinte", body: `<p style="margin:0">Tu as déjà un space (<b>${esc(s.name)}</b>). Supprime-le pour en créer un nouveau.</p>`, foot: `<a class="btn primary" href="#/space/${s.id}" data-x2>Ouvrir mon space</a>`, onOpen: (m, close) => { m.querySelector("[data-x2]").onclick = close; } });
            return;
        }
    }
    const models = state.spaceModels.length ? state.spaceModels : (await api("/api/nb/spaces")).models;
    const s = existing || { name: "", description: "", model: models[0] && models[0].id, systemPrompt: "" };
    modal({
        title: existing ? "Modifier le space" : "Créer un space", wide: true,
        body: `
        <div data-msg></div>
        <div class="grid2" style="gap:14px">
          <label class="field"><span>Nom</span><input class="input" id="spName" maxlength="50" placeholder="Ex. : Mon prof d'anglais" value="${esc(s.name)}"></label>
          <div class="field"><span>Modèle</span><div class="chip" style="height:44px;width:100%;padding:0 12px;font-size:14px">${ic("model")}Nemotron 3.5 Super VL · NVIDIA · 0,5 crédit par message</div></div>
        </div>
        <label class="field"><span>Description courte (facultatif)</span><input class="input" id="spDesc" maxlength="160" placeholder="À quoi sert ce space ?" value="${esc(s.description)}"></label>
        <label class="field" style="margin-bottom:8px"><span>Prompt système</span></label>
        ${existing ? "" : `<div class="tpl" id="spTpl">${SPACE_TEMPLATES.map((t, i) => `<button type="button" data-i="${i}">${esc(t.n)}</button>`).join("")}</div>`}
        <textarea class="textarea" id="spPrompt" maxlength="8000" rows="7" placeholder="Décris le rôle, le ton et les règles de ton assistant. Ex. : Tu es…">${esc(s.systemPrompt)}</textarea>
        <p style="font-size:12px;color:var(--muted);margin:8px 0 0">Ton space apparaît dans « Mes spaces », dans le menu de gauche et sur l'accueil. Tu peux le supprimer à tout moment.</p>`,
        foot: `<button class="btn ghost" data-cancel>Annuler</button><button class="btn primary" id="spSave">${existing ? "Enregistrer" : "Créer le space"}</button>`,
        onOpen: (m, close) => {
            m.querySelector("[data-cancel]").onclick = close;
            const tpl = m.querySelector("#spTpl");
            if (tpl) tpl.onclick = (e) => { const b = e.target.closest("[data-i]"); if (!b) return; const t = SPACE_TEMPLATES[+b.dataset.i]; $("#spPrompt", m).value = t.p; if (!$("#spName", m).value) $("#spName", m).value = t.n; };
            m.querySelector("#spSave").onclick = async (e) => {
                const body = { name: $("#spName", m).value, description: $("#spDesc", m).value, systemPrompt: $("#spPrompt", m).value };
                busy(e.target, true);
                try {
                    const d = existing ? await api(`/api/nb/spaces/${existing.id}`, { method: "PATCH", body }) : await api("/api/nb/spaces", { body });
                    close();
                    await refreshSpaces();
                    toast(existing ? "Space enregistré" : "Space créé");
                    go(`#/space/${d.space.id}`);
                    if (existing) route();
                } catch (er) { busy(e.target, false); m.querySelector("[data-msg]").innerHTML = `<div class="msg err">${esc(er.message)}</div>`; }
            };
            setTimeout(() => $("#spName", m).focus(), 50);
        },
    });
}

// ------------------------------------------------------------------ composant de chat
// opts : { placeholder, attach, tools(html), note, avatar, render, onSay, onSend(text, files, ctx) }
function chatUI(container, opts) {
    container.innerHTML = `
      <div class="chat-scroll"><div class="chat-inner"><div class="chat-banner"></div><div class="msgs"></div></div></div>
      <div class="composer-wrap">
        <div class="composer">
          <div class="mode-chips"></div>
          <div class="attach-list"></div>
          <textarea rows="1" placeholder="${esc(opts.placeholder || "Écris ton message…")}" aria-label="Message"></textarea>
          <div class="comp-bar">
            ${opts.attach ? `<button type="button" class="icon-btn" data-attach title="Joindre des fichiers" aria-label="Joindre des fichiers">${ic("clip")}</button><input type="file" multiple hidden data-file accept="${esc(opts.accept || "")}">` : ""}
            <span class="tools">${opts.tools || ""}</span>
            <span class="grow"></span>
            <button type="button" class="send-btn" data-send disabled aria-label="Envoyer">${ic("up")}</button>
          </div>
        </div>
        ${opts.note ? `<div class="comp-note">${opts.note}</div>` : ""}
      </div>`;
    const scroll = $(".chat-scroll", container), msgs = $(".msgs", container), ta = $("textarea", container), send = $("[data-send]", container);
    const files = [];
    let busyFlag = false, abortCtl = null;
    const atBottom = () => scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight < 80;
    const toBottom = (force) => { if (force || atBottom()) scroll.scrollTop = scroll.scrollHeight; };
    const autosize = () => { ta.style.height = "auto"; ta.style.height = Math.min(ta.scrollHeight, 220) + "px"; };
    const update = () => {
        send.disabled = !busyFlag && !ta.value.trim() && !files.length;
        send.classList.toggle("stop", busyFlag);
        send.innerHTML = busyFlag ? STOP_SVG : ic("up");
        send.setAttribute("aria-label", busyFlag ? "Arrêter" : "Envoyer");
    };
    const drawFiles = () => { $(".attach-list", container).innerHTML = files.map((f, i) => `<span class="chip">${esc(f.name.slice(0, 32))}<button data-rm="${i}" aria-label="Retirer">×</button></span>`).join(""); update(); };
    const addFiles = (list) => { for (const f of list) if (files.length < 5) files.push(f); drawFiles(); };
    if (opts.attach) {
        $("[data-attach]", container).onclick = () => $("[data-file]", container).click();
        $("[data-file]", container).onchange = (e) => { addFiles(e.target.files); e.target.value = ""; };
        $(".attach-list", container).onclick = (e) => { const b = e.target.closest("[data-rm]"); if (b) { files.splice(+b.dataset.rm, 1); drawFiles(); } };
    }
    ta.addEventListener("input", () => { autosize(); update(); });
    ta.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.isComposing && (prefs.enterSend || e.ctrlKey || e.metaKey)) { e.preventDefault(); if (!busyFlag) doSend(); }
    });
    send.onclick = () => { if (busyFlag) { if (abortCtl) abortCtl.abort(); } else doSend(); };
    function avatar(role) { return role === "user" ? `<div class="av">${esc(((state.me && (state.me.displayName || state.me.email)) || "?")[0].toUpperCase())}</div>` : `<div class="av">${opts.avatar != null ? opts.avatar : `<img src="${LOGO}" alt="">`}</div>`; }
    function add(role, content, meta = {}) {
        const empty = $(".chat-empty", msgs); if (empty) empty.remove();
        const el = document.createElement("div");
        el.className = `m ${role}`;
        const filesHtml = meta.files && meta.files.length ? `<div class="files">${meta.files.map((f) => `<span class="chip">${esc(f.name || f)}</span>`).join("")}</div>` : "";
        el.innerHTML = `${avatar(role)}<div class="bd">${role === "user" ? filesHtml + esc(content) : `<div class="rs"></div><div class="md"></div><div class="meta"></div>`}</div>`;
        msgs.appendChild(el);
        if (role === "assistant") {
            const box = $(".md", el), rs = $(".rs", el), metaEl = $(".meta", el);
            let text = content || "", reasoning = meta.reasoning || "", raf = 0;
            const paint = () => { raf = 0; box.innerHTML = opts.render ? opts.render(text, el) : md(text); if (reasoning && prefs.showReasoning) { if (!rs.firstChild) rs.innerHTML = `<details class="reason"><summary>Réflexion du modèle</summary><div class="rt"></div></details>`; $(".rt", rs).textContent = reasoning; } toBottom(); };
            if (meta.streaming) box.innerHTML = `<span class="typing"><i></i><i></i><i></i></span>`; else paint();
            const setMeta = (html) => { metaEl.innerHTML = html; };
            const metaHtml = (label) => `${label ? `<span>${esc(label)}</span>` : ""}<button data-cp>Copier</button>${opts.onSay ? "<button data-say>Écouter</button>" : ""}`;
            if (!meta.streaming && text && !meta.noMeta && !/^\[\[NO_BUENO_SITE_Q:/.test(text)) setMeta(metaHtml(meta.label));
            metaEl.onclick = (e) => { if (e.target.closest("[data-cp]")) copyText(text); if (e.target.closest("[data-say]") && opts.onSay) opts.onSay(text); };
            return {
                el,
                append(t) { text += t; if (!raf) raf = requestAnimationFrame(paint); },
                reason(t) { reasoning += t; if (!raf) raf = requestAnimationFrame(paint); },
                set(t) { text = t; paint(); },
                html(h) { box.innerHTML = h; toBottom(); },
                done(label) { if (raf) cancelAnimationFrame(raf); paint(); if (!text.trim()) box.innerHTML = `<span style="color:var(--muted)">(réponse vide)</span>`; if (!/^\[\[NO_BUENO_SITE_Q:/.test(text)) setMeta(metaHtml(label)); },
                error(msg) { if (raf) cancelAnimationFrame(raf); el.classList.add("err"); if (text) paint(); else box.innerHTML = ""; box.insertAdjacentHTML("beforeend", `<div class="msg err" style="margin:6px 0 0">${esc(msg)}</div>`); toBottom(); },
                get text() { return text; },
            };
        }
        toBottom(true);
        return { el };
    }
    async function doSend(preset) {
        const text = preset != null ? preset : ta.value.trim();
        if (!text && !files.length) return;
        const sent = files.splice(0);
        ta.value = ""; autosize(); drawFiles();
        busyFlag = true; abortCtl = new AbortController(); update();
        try { await opts.onSend(text, sent, { add, signal: abortCtl.signal, toBottom }); }
        catch (e) { if (e.name !== "AbortError") toast(e.message || "Erreur", "err"); }
        finally { busyFlag = false; abortCtl = null; update(); }
    }
    function setEmpty(html) { msgs.innerHTML = `<div class="chat-empty">${html}</div>`; $$(".sugg button", msgs).forEach((b) => b.onclick = () => { ta.value = b.dataset.p || b.textContent; autosize(); update(); ta.focus(); }); }
    return {
        add, setEmpty, msgs, ta, scroll, toBottom, files, addFiles, update,
        banner: $(".chat-banner", container), chips: $(".mode-chips", container), send: doSend,
        clear() { msgs.innerHTML = ""; }, focus: () => { if (matchMedia("(pointer:fine)").matches) ta.focus({ preventScroll: true }); }, get busy() { return busyFlag; },
        setBusy(v) { busyFlag = v; update(); },
        insert(t) { ta.value = (ta.value ? ta.value.replace(/\s*$/, " ") : "") + t; autosize(); update(); ta.focus(); },
    };
}
function emptyState({ art, kick, title, text, sugg }) {
    return `${art ? tileArt(art, 72, 5) : ""}${kick ? kicker(kick) : ""}<h2>${esc(title)}</h2><p>${text}</p>${sugg && sugg.length ? `<div class="sugg">${sugg.map((s) => `<button>${esc(s)}</button>`).join("")}</div>` : ""}`;
}
async function streamInto(res, bubble, label) {
    let err = null, quota = null;
    await readNd(res, (ev) => {
        if (ev.t === "c") bubble.append(ev.d);
        else if (ev.t === "r") bubble.reason(ev.d);
        else if (ev.t === "err") err = ev.error;
        else if (ev.t === "end") quota = ev.quota;
    });
    if (err) bubble.error(err); else bubble.done(label);
    applyQuota(quota);
    return !err;
}
async function postStream(url, form, signal) {
    const res = await fetch(url, { method: "POST", body: form, credentials: "same-origin", signal });
    if (!res.ok) { const d = await res.json().catch(() => ({})); handleAuthError(res.status, d); if (d.quota) applyQuota(d.quota); throw new ApiError(d.error || `Erreur ${res.status}`, res.status, d); }
    return res;
}

// ------------------------------------------------------------------ listes de conversations
function convColumn(newLabel) {
    return `<aside class="conv-col"><div class="cc-head"><button class="btn block sm" data-new>${ic("plus")}${esc(newLabel)}</button><button class="btn sm ghost cc-close" data-ccclose aria-label="Fermer la liste">${ic("x")}<span class="lbl">Fermer</span></button></div><div class="conv-list" data-list></div></aside>`;
}
function drawConvList(root, items, currentId, onOpen, onDelete) {
    const list = $("[data-list]", root);
    list.innerHTML = items.length ? items.map((c) => `<div class="conv-item${c.id === currentId ? " on" : ""}" data-id="${esc(c.id)}"><span>${esc(c.title || "Conversation")}</span><button class="icon-btn" data-del title="Supprimer" aria-label="Supprimer">${ic("trash")}</button></div>`).join("") : `<div class="conv-empty">Aucune conversation.</div>`;
    list.onclick = (e) => {
        const it = e.target.closest("[data-id]");
        if (!it) return;
        if (e.target.closest("[data-del]")) onDelete(it.dataset.id); else { onOpen(it.dataset.id); $(".conv-col", root).classList.remove("open"); }
    };
}
const chatHeadToggle = () => `<button class="btn sm ghost" data-convs aria-label="Historique des conversations">${ic("menu")}<span class="lbl">Historique</span></button>`;
function wireConvToggle(root) {
    const col = $(".conv-col", root);
    $("[data-convs]", root).onclick = () => col.classList.toggle("open");
    $("[data-ccclose]", root).onclick = () => col.classList.remove("open");
}

// ------------------------------------------------------------------ Multichat
function norm(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
function lev(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
        const cur = [i];
        for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        prev = cur;
    }
    return prev[n];
}
// recherche tolérante aux fautes : chaque mot de la recherche doit ressembler à un mot du modèle
function fuzzyScore(query, model) {
    const q = norm(query).replace(/[^a-z0-9.\s]/g, " ").split(/\s+/).filter(Boolean);
    if (!q.length) return 1;
    const hay = norm(`${model.name} ${model.vendor} ${model.id} ${model.desc}`);
    const words = [...new Set(hay.replace(/[^a-z0-9.]/g, " ").split(/\s+/).filter(Boolean))];
    const compact = hay.replace(/[^a-z0-9]/g, "");
    let total = 0;
    for (const t of q) {
        const tc = t.replace(/[^a-z0-9]/g, "");
        if (!tc) continue;
        if (compact.includes(tc)) { total += 1; continue; }
        let best = 0;
        for (const w of words) {
            const wc = w.replace(/[^a-z0-9]/g, "");
            if (!wc) continue;
            const s1 = 1 - lev(tc, wc) / Math.max(tc.length, wc.length);
            const s2 = tc.length >= 3 ? 1 - lev(tc, wc.slice(0, tc.length)) / tc.length : 0;
            best = Math.max(best, s1, s2 * 0.95);
        }
        if (best < 0.6) return 0;
        total += best;
    }
    return total / q.length;
}
function placePopover(pop, anchor) {
    const r = anchor.getBoundingClientRect();
    const h = pop.offsetHeight;
    const top = r.top - 8 > h ? r.top - h - 8 : r.bottom + 8;
    pop.style.top = Math.max(8, Math.min(top, window.innerHeight - h - 8)) + "px";
    pop.style.left = Math.max(8, Math.min(r.left, window.innerWidth - pop.offsetWidth - 8)) + "px";
}
function popoverClose(pop, anchor) {
    const close = () => { pop.remove(); document.removeEventListener("mousedown", outside, true); };
    const outside = (e) => { if (!pop.contains(e.target) && !anchor.contains(e.target)) close(); };
    document.addEventListener("mousedown", outside, true);
    return close;
}
function modelPicker(anchor, current, onPick, models) {
    const old = $(".popover.mp"); if (old) { old.remove(); return; }
    const pop = document.createElement("div");
    pop.className = "popover mp";
    pop.innerHTML = `<div class="mp-search">${ic("search")}<input placeholder="Rechercher un modèle (ex. : nemotron, qwen, glm…)" aria-label="Rechercher un modèle"></div><div class="mp-list"></div><div class="mp-foot">Modèles NVIDIA et ModelScope de 0,5 à 1 crédit par message. La recherche tolère les fautes de frappe.</div>`;
    document.body.appendChild(pop);
    const input = $("input", pop), list = $(".mp-list", pop);
    let kb = 0, shown = [];
    const draw = () => {
        const q = input.value.trim();
        shown = q ? models.map((m) => ({ m, s: fuzzyScore(q, m) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.m) : models.slice();
        kb = Math.min(kb, Math.max(0, shown.length - 1));
        list.innerHTML = shown.length ? shown.map((m, i) => `<div class="mp-item${m.id === current ? " on" : ""}${i === kb ? " kb" : ""}" data-id="${esc(m.id)}">${mono(m.vendor)}<div style="min-width:0"><b>${esc(m.name)}</b><span class="mid">${esc(m.id)}</span><span class="d">${esc(m.desc)}</span></div><span class="chip cost">${ic("coin")}${String(m.cubes).replace(".", ",")}</span></div>`).join("")
            : `<div class="mp-none">Aucun modèle ne correspond à « ${esc(q)} ».</div>`;
    };
    const close = popoverClose(pop, anchor);
    list.onclick = (e) => { const it = e.target.closest("[data-id]"); if (it) { onPick(models.find((m) => m.id === it.dataset.id)); close(); } };
    input.addEventListener("input", () => { kb = 0; draw(); });
    input.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") { kb = Math.min(shown.length - 1, kb + 1); draw(); e.preventDefault(); }
        else if (e.key === "ArrowUp") { kb = Math.max(0, kb - 1); draw(); e.preventDefault(); }
        else if (e.key === "Enter" && shown[kb]) { onPick(shown[kb]); close(); e.preventDefault(); }
        else if (e.key === "Escape") close();
    });
    draw();
    placePopover(pop, anchor);
    input.focus();
}
PAGES.multichat = async (view, args) => {
    document.title = "Multichat · No Bueno AI";
    setCrumb("Outils", "Multichat");
    if (!state.models.length) state.models = (await api("/api/nb/models")).models;
    const models = state.models;
    let model = models.find((m) => m.id === localStorage.getItem("nb.mcModel")) || models[0];
    let thinking = !!prefs.thinkDefault;
    let convId = args[0] || null, convs = [];
    view.innerHTML = `<div class="chat-layout">${convColumn("Nouvelle conversation")}<section class="chat-col"><div class="chat-head">${chatHeadToggle()}<div class="ch-t"><span data-title>Nouvelle conversation</span></div><div class="grow"></div></div><div class="chat-body" style="flex:1;display:flex;flex-direction:column;min-height:0"></div></section></div>`;
    wireConvToggle(view);
    const ui = chatUI($(".chat-body", view), {
        attach: true, placeholder: "Pose ta question…",
        tools: `<button type="button" class="pill" data-model title="Changer de modèle d'IA">${ic("model")}<span data-mname></span>${ic("down")}</button><button type="button" class="pill" data-think title="Laisser le modèle réfléchir avant de répondre (modèles Qwen)">${ic("bulb")}<span>Réflexion</span></button>`,
        note: "Les modèles peuvent se tromper : vérifie les informations importantes.",
        onSend: async (text, files, { add, signal }) => {
            add("user", text, { files: files.map((f) => ({ name: f.name })) });
            const bubble = add("assistant", "", { streaming: true });
            const form = new FormData();
            form.append("content", text); form.append("model", model.id); form.append("thinking", thinking && model.thinking ? "1" : "0");
            if (convId) form.append("convId", convId);
            for (const f of files) form.append("files", f, f.name);
            try {
                const res = await postStream("/api/nb/mc/send", form, signal);
                const newId = res.headers.get("X-NB-Conv");
                if (newId && newId !== convId) { convId = newId; history.replaceState(null, "", `#/multichat/${convId}`); }
                await streamInto(res, bubble, model.name);
            } catch (e) { if (e.name === "AbortError") bubble.done(model.name + " · arrêté"); else bubble.error(e.message); }
            loadList();
        },
    });
    const mBtn = $("[data-model]", view), tBtn = $("[data-think]", view);
    const drawModel = () => { $("[data-mname]", view).textContent = model.name; tBtn.classList.toggle("on", thinking && model.thinking); tBtn.style.display = model.thinking ? "" : "none"; };
    mBtn.onclick = () => modelPicker(mBtn, model.id, (m) => { model = m; localStorage.setItem("nb.mcModel", m.id); drawModel(); toast(`Modèle : ${m.name}`); }, models);
    tBtn.onclick = () => { thinking = !thinking; drawModel(); };
    drawModel();
    const empty = () => ui.setEmpty(emptyState({ art: "chat", kick: `${models.length} modèles · NVIDIA + ModelScope`, title: "Multichat", text: "Une conversation, plusieurs modèles. Change de modèle à tout moment avec le bouton en bas à gauche.", sugg: ["Explique-moi la relativité simplement", "Écris un poème sur l'automne", "Compare Python et JavaScript", "Aide-moi à organiser ma semaine"] }));
    async function loadList() {
        try { convs = (await api("/api/nb/mc/convs")).convs; } catch { convs = []; }
        drawConvList(view, convs, convId, openConv, delConv);
        $("[data-title]", view).textContent = (convs.find((x) => x.id === convId) || {}).title || "Nouvelle conversation";
    }
    async function openConv(id) {
        if (ui.busy) return toast("Attends la fin de la réponse.");
        convId = id; history.replaceState(null, "", `#/multichat/${id}`);
        ui.clear();
        try {
            const { conv } = await api(`/api/nb/mc/convs/${id}`);
            const m = models.find((x) => x.id === conv.model); if (m) { model = m; drawModel(); }
            for (const msg of conv.messages) {
                if (msg.role === "user") ui.add("user", msg.content, { files: msg.files });
                else { const mm = models.find((x) => x.id === msg.model); ui.add("assistant", msg.content, { reasoning: msg.reasoning, label: mm ? mm.name : "" }); }
            }
            if (!conv.messages.length) empty();
            ui.toBottom(true);
        } catch (e) { toast(e.message, "err"); convId = null; empty(); }
        drawConvList(view, convs, convId, openConv, delConv);
        $("[data-title]", view).textContent = (convs.find((x) => x.id === convId) || {}).title || "Nouvelle conversation";
    }
    async function delConv(id) {
        if (!(await confirmBox("Supprimer la conversation ?", "Elle sera définitivement effacée.", "Supprimer"))) return;
        await api(`/api/nb/mc/convs/${id}`, { method: "DELETE" }).catch((e) => toast(e.message, "err"));
        if (id === convId) { convId = null; history.replaceState(null, "", "#/multichat"); ui.clear(); empty(); }
        loadList();
    }
    $("[data-new]", view).onclick = () => { if (ui.busy) return; convId = null; history.replaceState(null, "", "#/multichat"); ui.clear(); empty(); loadList(); ui.focus(); };
    await loadList();
    if (convId) await openConv(convId); else empty();
    ui.focus();
};

// ------------------------------------------------------------------ Space (chat)
PAGES.space = async (view, args) => {
    const id = args[0];
    let s;
    try { s = (await api(`/api/nb/spaces/${id}`)).space; } catch (e) { view.innerHTML = `<div class="page"><div class="msg err">${esc(e.message)}</div><a class="btn" href="#/spaces">Mes spaces</a></div>`; return; }
    document.title = `${s.name} · No Bueno AI`;
    setCrumb("Mes spaces", s.name);
    setActiveNav("space", id);
    const model = state.spaceModels.find((m) => m.id === s.model) || { name: s.model };
    view.innerHTML = `<div class="chat-layout"><section class="chat-col"><div class="chat-head"><div class="ch-t">${mono(s.name)}<span>${esc(s.name)}</span></div><span class="chip">${ic("model")}${esc(model.name)} · 0,5 crédit</span><div class="grow"></div><button class="btn sm ghost" data-edit>${ic("edit")}<span class="lbl">Modifier</span></button><button class="btn sm ghost" data-clear>${ic("erase")}<span class="lbl">Effacer</span></button><button class="btn sm danger" data-del>${ic("trash")}<span class="lbl">Supprimer</span></button></div><div class="chat-body" style="flex:1;display:flex;flex-direction:column;min-height:0"></div></section></div>`;
    const ui = chatUI($(".chat-body", view), {
        attach: true, placeholder: `Écris à ${s.name}…`, avatar: mono(s.name),
        note: "Space personnel : ton prompt système est appliqué à chaque message.",
        onSend: async (text, files, { add, signal }) => {
            add("user", text, { files: files.map((f) => ({ name: f.name })) });
            const bubble = add("assistant", "", { streaming: true });
            const form = new FormData();
            form.append("content", text);
            for (const f of files) form.append("files", f, f.name);
            try { await streamInto(await postStream(`/api/nb/spaces/${id}/send`, form, signal), bubble, s.name); }
            catch (e) { if (e.name === "AbortError") bubble.done("arrêté"); else bubble.error(e.message); }
        },
    });
    const empty = () => ui.setEmpty(emptyState({ art: "grid", kick: "Space personnel", title: s.name, text: esc(s.description || "Ton assistant personnel est prêt. Écris-lui ci-dessous.") }));
    if (s.messages.length) for (const m of s.messages) ui.add(m.role, m.content, { files: m.files }); else empty();
    ui.toBottom(true);
    $("[data-edit]", view).onclick = () => openSpaceEditor(s);
    $("[data-clear]", view).onclick = async () => { if (!(await confirmBox("Effacer la conversation ?", "Les messages de ce space seront supprimés. Le space et son prompt sont conservés.", "Effacer"))) return; await api(`/api/nb/spaces/${id}/clear`, { method: "POST" }); ui.clear(); empty(); };
    $("[data-del]", view).onclick = async () => {
        if (!(await confirmBox("Supprimer ce space ?", `<b>${esc(s.name)}</b> et toute sa conversation seront définitivement supprimés.`, "Supprimer le space"))) return;
        await api(`/api/nb/spaces/${id}`, { method: "DELETE" });
        await refreshSpaces();
        toast("Space supprimé");
        go("#/accueil");
    };
    ui.focus();
};

// ------------------------------------------------------------------ Sans censure (Abliteration, routes /api/ai/*)
const SITE_RE = /^\[\[NO_BUENO_SITE:([a-f0-9]{32}):(\d{4,5})\]\]/;
function b64urlJson(s) {
    const b = atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(b, (c) => c.charCodeAt(0))));
}
function renderLegacy(text) {
    let t = String(text || "").replace(/<think>[\s\S]*?(<\/think>|$)/g, "").trim();
    const site = t.match(SITE_RE);
    if (site) {
        const url = (t.split("\n").map((l) => l.trim()).find((l) => /^https?:\/\/\S+$/.test(l))) || `http://${window.NB_API ? new URL(window.NB_API).hostname : location.hostname}:${site[2]}`;
        return `<p><b>Ton site web est en ligne.</b></p><p><a class="btn sm primary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${ic("globe")}Ouvrir le site</a></p><p style="font-size:13px;color:var(--muted)">${esc(url)}</p>`;
    }
    const parts = [];
    t = t.replace(/\[\[NO_BUENO_IMAGE:([\w.-]+)\]\]/g, (_, f) => { parts.push(`<img class="gen" src="/api/ai/images/${encodeURIComponent(f)}" alt="Image générée" loading="lazy">`); return `\u0003${parts.length - 1}\u0003`; });
    t = t.replace(/\[\[NO_BUENO_VIDEO:([\w.-]+)\]\]/g, (_, f) => { parts.push(`<video src="/api/ai/videos/${encodeURIComponent(f)}" controls playsinline preload="metadata"></video>`); return `\u0003${parts.length - 1}\u0003`; });
    t = t.replace(/\[\[NO_BUENO_PROJECT:([\w-]+):(\w+)\]\]/g, (_, id, kind) => { parts.push(`<a class="btn sm" href="/api/ai/projects/${encodeURIComponent(id)}/download">${kind === "site" ? "Télécharger le site (.zip)" : "Télécharger l'application (.zip)"}</a>`); return `\u0003${parts.length - 1}\u0003`; });
    t = t.replace(/\[\[NO_BUENO_[A-Z_]+:[^\]]*\]\]/g, "");
    t = t.replace(/^(?:✅|⚠️|⚠|🌐|⬇️)\s*/gmu, "");
    return md(t).replace(/\u0003(\d+)\u0003/g, (_, i) => parts[+i]);
}
const stripStatus = (raw) => raw.replace(/\u001eNBSTATUS:[^\u001e]*\u001e/g, "").replace(/\u001eNBSTATUS:[^\u001e]*$/, "").replace(/\u001e[^\u001e]{0,8}$/, "");
function isImageRequest(text) {
    const n = norm(text);
    return /\b(gener(?:e|er|ez)|generate|cre(?:e|er|ez)|dessin(?:e|er|ez)|fais|faire|produis|produire|create|draw|make)\b/.test(n) && /\b(image|illustration|photo|dessin|portrait|paysage|picture|artwork)\b/.test(n);
}
function isImageEdit(text) {
    const t = norm(text);
    return isImageRequest(t) || /\b(transform(?:e|er|ez)|modifi(?:e|er|ez)|edit(?:e|er|ez)|retouch(?:e|er|ez)|chang(?:e|er|ez)|remplac(?:e|er|ez)|ajout(?:e|er|ez)|enlev(?:e|er|ez)|redessin(?:e|er|ez)|refais|convertis|stylis(?:e|er|ez)|colori(?:e|er|ez)|dans le style|edit|modify|transform|convert|redraw)\b/.test(t);
}
function isSiteRequest(text) {
    const t = norm(text).trim();
    if (/\?\s*$/.test(t) && !/^(peux|pourrais|tu peux)/.test(t)) return false;
    if (/\b(image|photo|dessin|illustration|logo|picture)\b/.test(t)) return false;
    return /^(?:(?:peux-tu|peux tu|pourrais-tu|pourrais tu|tu peux|stp|svp|je veux que tu|je voudrais que tu|j'aimerais que tu)\s+)?(?:me\s+)?(?:gener(?:e|er|es|ez)|cree?[rsz]?|fais|fait|faire|realise[rsz]?|construi[st]|developpe[rsz]?|code[rsz]?)(?:-moi|\s+moi)?\b[^?\n]{0,70}\b(?:site|landing page|page web|portfolio en ligne)\b/.test(t);
}
// options du menu Outils (reprises de l'ancien Abliteration)
const UNC_MODES = {
    image: { icon: "image", label: "Générer une image", hint: "Décris l'image, ou joins une photo à transformer", exclusive: true },
    deep: { icon: "deep", label: "Analyse approfondie", hint: "Réponse plus fouillée (2 crédits)" },
    web: { icon: "globe", label: "Recherche sur le Web", hint: "Cherche des sources récentes avant de répondre" },
    dark: { icon: "onion", label: "Recherche Dark Web", hint: "Recherche documentaire via Tor dans des services publics" },
    site: { icon: "layout", label: "Générer un site web", hint: "Quelques questions, puis un site publié en ligne", exclusive: true },
    app: { icon: "phone", label: "Générer une application", hint: "Une application complète en archive .zip", exclusive: true },
};
PAGES["sans-censure"] = async (view, args) => {
    document.title = "Sans censure · No Bueno AI";
    setCrumb("Outils", "Sans censure");
    let chatId = args[0] || null, chats = [];
    const modes = {};
    let listening = null, audio = null;
    view.innerHTML = `<div class="chat-layout">${convColumn("Nouvelle conversation")}<section class="chat-col"><div class="chat-head">${chatHeadToggle()}<div class="ch-t"><span data-title>Nouvelle conversation</span></div><div class="grow"></div><span class="chip" data-limit title="Coût en crédits"></span></div><div class="chat-body" style="flex:1;display:flex;flex-direction:column;min-height:0"></div></section></div>`;
    wireConvToggle(view);
    const ensureChat = async () => {
        if (chatId) return chatId;
        const d = await api("/api/ai/chats", { body: {} });
        chatId = d.id; history.replaceState(null, "", `#/sans-censure/${chatId}`);
        loadList();
        return chatId;
    };
    const render = (text, el) => {
        const q = String(text || "").match(/^\[\[NO_BUENO_SITE_Q:([A-Za-z0-9_-]+)\]\]$/);
        if (q) { setTimeout(() => siteQuestion(el, q[1]), 0); return ""; }
        return renderLegacy(text);
    };
    const ui = chatUI($(".chat-body", view), {
        attach: true, render, placeholder: "Demande ce que tu veux…",
        tools: `<button type="button" class="pill" data-tools aria-haspopup="menu">${ic("plus")}<span>Outils</span></button><button type="button" class="pill" data-mic title="Dicter un message">${ic("mic")}<span>Dicter</span></button>`,
        note: "Modèle sans censure : il peut produire des contenus sensibles ou inexacts. Tu es responsable de son utilisation.",
        onSay: (t) => speak(t),
        onSend: async (text, files, ctx) => {
            const snap = { ...modes };
            Object.keys(modes).forEach((k) => delete modes[k]);
            drawChips();
            await ensureChat();
            const editFile = files.find((f) => /^image\/(png|jpe?g|webp)$/i.test(f.type));
            if (snap.site && text) return sendSite(text, ctx);
            if (snap.app && text) return sendApp(text, ctx);
            if (editFile && text && (snap.image || isImageEdit(text))) return sendImage(text, editFile, ctx);
            if (text && !files.length && (snap.image || isImageRequest(text))) return sendImage(text, null, ctx);
            if (!files.length && isSiteRequest(text)) return sendSite(text, ctx);
            return sendText(text, files, snap, ctx);
        },
    });
    const empty = () => ui.setEmpty(emptyState({ art: "lock", kick: "Abliteration", title: "Sans censure", text: "Le modèle abliteré de No Bueno AI. Ouvre <b>Outils</b> pour générer une image, une vidéo, un site ou une application, lancer une recherche Web ou Dark Web, ou faire lire les réponses à voix haute.", sugg: ["Génère une image d'un phare sous la tempête, style peinture à l'huile", "Raconte-moi une histoire sombre", "Explique-moi un sujet tabou sans détour"] }));

    // ---- puces des options actives
    function drawChips() {
        ui.chips.innerHTML = Object.keys(modes).filter((k) => modes[k]).map((k) => `<span class="chip">${esc(UNC_MODES[k].label)}<button data-off="${k}" aria-label="Retirer">×</button></span>`).join("");
        ui.ta.placeholder = modes.image ? "Décris l'image à créer…" : modes.site ? "Décris le site web à créer…" : modes.app ? "Décris l'application à créer…" : modes.web ? "Que faut-il chercher sur le Web ?" : modes.dark ? "Que faut-il chercher sur le Dark Web ?" : "Demande ce que tu veux…";
    }
    ui.chips.onclick = (e) => { const b = e.target.closest("[data-off]"); if (b) { delete modes[b.dataset.off]; drawChips(); } };
    function toggleMode(k) {
        const on = !modes[k];
        if (on && UNC_MODES[k].exclusive) Object.keys(modes).forEach((x) => delete modes[x]);
        if (on && !UNC_MODES[k].exclusive) ["image", "site", "app"].forEach((x) => delete modes[x]);
        if (k === "web" && on) delete modes.dark;
        if (k === "dark" && on) delete modes.web;
        if (on) modes[k] = true; else delete modes[k];
        drawChips();
    }

    // ---- menu Outils
    const toolsBtn = $("[data-tools]", view);
    toolsBtn.onclick = () => {
        const old = $(".popover.tm"); if (old) { old.remove(); return; }
        const pop = document.createElement("div");
        pop.className = "popover tm";
        pop.setAttribute("role", "menu");
        const item = (k) => `<button class="tm-item${modes[k] ? " on" : ""}" data-mode="${k}" role="menuitemcheckbox">${ic(UNC_MODES[k].icon)}<span>${esc(UNC_MODES[k].label)}<small>${esc(UNC_MODES[k].hint)}</small></span><span class="ck">${modes[k] ? "✓" : ""}</span></button>`;
        pop.innerHTML = `<button class="tm-item" data-act="attach" role="menuitem">${ic("clip")}<span>Joindre un fichier<small>Texte, PDF, documents, images (5 max)</small></span></button>
          <button class="tm-item" data-act="video" role="menuitem">${ic("film")}<span>Générer une vidéo<small>Image + description, vidéo de 2 à 20 s</small></span></button>
          <div class="tm-sec">Options du prochain message</div>
          ${["image", "deep", "web", "dark", "site", "app"].map(item).join("")}
          <div class="tm-sec">Voix</div>
          <button class="tm-item${prefs.readAloud ? " on" : ""}" data-act="read" role="menuitemcheckbox">${ic("speaker")}<span>Lire les réponses à voix haute<small>Voix française, après chaque réponse</small></span><span class="ck">${prefs.readAloud ? "✓" : ""}</span></button>
          <div class="tm-hint">Les options s'affichent au-dessus du message et se désactivent après l'envoi.</div>`;
        document.body.appendChild(pop);
        const close = popoverClose(pop, toolsBtn);
        pop.onclick = (e) => {
            const m = e.target.closest("[data-mode]"), a = e.target.closest("[data-act]");
            if (m) { toggleMode(m.dataset.mode); close(); ui.focus(); }
            else if (a && a.dataset.act === "attach") { close(); $("[data-file]", view).click(); }
            else if (a && a.dataset.act === "video") { close(); startVideo(); }
            else if (a && a.dataset.act === "read") { prefs.readAloud = !prefs.readAloud; savePrefs(); close(); toast(prefs.readAloud ? "Les réponses seront lues à voix haute" : "Lecture à voix haute désactivée"); }
        };
        placePopover(pop, toolsBtn);
    };

    // ---- texte (avec analyse approfondie, recherche Web, Dark Web)
    async function sendText(text, files, snap, { add, signal }) {
        add("user", text, { files: files.map((f) => ({ name: f.name })) });
        const bubble = add("assistant", "", { streaming: true });
        const form = new FormData();
        form.append("content", snap.web && text ? `Recherche sur le Web : ${text}` : text);
        form.append("deepAnalysis", snap.deep ? "true" : "false");
        form.append("darkSearch", snap.dark ? "true" : "false");
        for (const f of files) form.append("files", f, f.name);
        if (snap.web || snap.dark || snap.deep) bubble.html(`<div class="gen-box"><div class="gen-t"><span>${snap.dark ? "Connexion au Dark Web via Tor…" : snap.web ? "Recherche sur le Web…" : "Analyse approfondie en cours…"}</span><span></span></div></div>`);
        try {
            const res = await fetch(`/api/ai/chats/${chatId}/message`, { method: "POST", body: form, signal });
            if (!res.ok || !res.body) { const d = await res.json().catch(() => ({})); handleAuthError(res.status, d); throw new Error(limitText(d) || d.error || "Erreur de l'IA."); }
            const reader = res.body.getReader(), dec = new TextDecoder();
            let raw = "";
            for (;;) { const { done, value } = await reader.read(); if (done) break; raw += dec.decode(value, { stream: true }); const shown = stripStatus(raw); if (shown.trim()) bubble.set(shown); }
            raw += dec.decode();
            const final = stripStatus(raw);
            if (/\u001eNBSTATUS:browser:/.test(raw) && !final.trim()) bubble.error("Le quota du modèle est épuisé pour le moment. Réessaie plus tard.");
            else { bubble.set(final); bubble.done("Sans censure"); if (prefs.readAloud) speak(final); }
        } catch (e) { if (e.name === "AbortError") bubble.done("arrêté"); else bubble.error(e.message); }
        loadLimit(); loadList();
    }
    // ---- image (création ou transformation d'une photo jointe)
    async function sendImage(text, editFile, { add, signal }) {
        add("user", text, { files: editFile ? [{ name: editFile.name }] : [] });
        const bubble = add("assistant", "", { streaming: true });
        const t0 = Date.now();
        bubble.html(`<div class="gen-box"><div class="gen-t"><span>${editFile ? "Transformation de l'image" : "Génération de l'image"}</span><span data-t>0 s</span></div><div class="bar"><i data-b></i></div><div class="sub">Compte en général 20 à 60 secondes.</div></div>`);
        const tick = setInterval(() => { const s = (Date.now() - t0) / 1000; const t = $("[data-t]", bubble.el), b = $("[data-b]", bubble.el); if (t) t.textContent = Math.round(s) + " s"; if (b) b.style.width = Math.min(95, s / 0.6) + "%"; }, 300);
        try {
            let res;
            if (editFile) { const f = new FormData(); f.append("prompt", text); f.append("image", editFile, editFile.name); res = await fetch(`/api/ai/chats/${chatId}/image`, { method: "POST", body: f, signal }); }
            else res = await fetch(`/api/ai/chats/${chatId}/image`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: text }), signal });
            const d = await res.json().catch(() => ({}));
            if (!res.ok) { handleAuthError(res.status, d); throw new Error(limitText(d) || d.error || "La génération d'image a échoué."); }
            bubble.set(d.assistantContent); bubble.done("Image");
        } catch (e) { bubble.error(e.name === "AbortError" ? "Génération arrêtée." : e.message); }
        finally { clearInterval(tick); loadLimit(); loadList(); }
    }
    // ---- application (.zip)
    async function sendApp(text, { add, signal }) {
        add("user", text);
        const bubble = add("assistant", "", { streaming: true });
        const steps = ["Préparation de l'espace de travail", "Analyse de la demande", "Génération du code", "Vérification du projet", "Préparation de l'archive .zip"];
        let step = 0;
        const draw = () => bubble.html(`<div class="gen-box"><div class="gen-t"><span>Génération d'une application</span><span></span></div><ol class="steps">${steps.map((s, i) => `<li class="${i < step ? "ok" : i === step ? "on" : ""}">${esc(s)}</li>`).join("")}</ol><div class="sub">Compte quelques minutes.</div></div>`);
        draw();
        const timers = [setTimeout(() => { step = 1; draw(); }, 1600), setTimeout(() => { step = 2; draw(); }, 4200)];
        try {
            const res = await fetch(`/api/ai/chats/${chatId}/project`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: "application", prompt: text, originalContent: text }), signal });
            const d = await res.json().catch(() => ({}));
            if (!res.ok) { handleAuthError(res.status, d); throw new Error(limitText(d) || d.error || "La génération du projet a échoué."); }
            bubble.set(d.assistantContent); bubble.done("Application");
        } catch (e) { bubble.error(e.name === "AbortError" ? "Génération arrêtée." : e.message); }
        finally { timers.forEach(clearTimeout); loadLimit(); loadList(); }
    }
    // ---- site web : questions à choix, puis génération suivie en pourcentage
    async function sendSite(text, ctx) {
        ctx.add("user", text);
        await siteStep({ request: text, qa: [], originalContent: text, first: true });
    }
    async function siteStep(st) {
        const bubble = ui.add("assistant", "", { streaming: true });
        bubble.html(`<div class="gen-box"><div class="gen-t"><span>${st.finish ? "Préparation du cahier des charges…" : st.qa.length ? "Je réfléchis à la suite…" : "Analyse de ta demande…"}</span><span></span></div></div>`);
        ui.setBusy(true);
        try {
            const r = await fetch(`/api/ai/chats/${chatId}/site-interview`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ request: st.request, qa: st.qa, finish: !!st.finish, answered: st.answered !== false, originalContent: st.originalContent || st.request, storeRequest: !!st.first }) });
            const d = await r.json().catch(() => ({}));
            if (!r.ok) { handleAuthError(r.status, d); throw new Error(limitText(d) || d.error || "L'analyse de la demande a échoué."); }
            if (d.done) { bubble.el.remove(); if (d.progressId) watchSite(d.progressId); return; }
            bubble.set(d.content);
            if (!/^\[\[NO_BUENO_SITE_Q:/.test(d.content || "")) bubble.done("Site web");
        } catch (e) { bubble.error(e.message); }
        finally { ui.setBusy(false); loadList(); }
    }
    function siteQuestion(el, encoded) {
        const host = $(".md", el);
        if (!host || host.dataset.q) return;
        let q;
        try { q = b64urlJson(encoded); } catch { host.textContent = "Question illisible."; return; }
        host.dataset.q = "1";
        $$(".site-q:not(.answered)", ui.msgs).forEach((x) => x.classList.add("answered"));
        host.innerHTML = `<div class="site-q"><div class="k">Question ${esc(q.n || "")}</div><div class="q">${esc(q.q)}</div><div class="ch">${(q.choices || []).map((c) => `<button type="button">${esc(c)}</button>`).join("")}</div><form><input class="input" maxlength="400" placeholder="Autre réponse…"><button class="btn sm" type="submit">OK</button></form><button class="link skip" type="button">Générer le site maintenant avec ces informations</button></div>`;
        const box = $(".site-q", host);
        const answer = (value, skip) => {
            if (box.classList.contains("answered") || ui.busy) return;
            box.classList.add("answered");
            if (skip) { ui.add("user", "Génère le site maintenant"); siteStep({ request: q.request, qa: q.qa || [], finish: true, answered: false }); }
            else { $$(".ch button", box).forEach((b) => b.classList.toggle("chosen", b.textContent === value)); ui.add("user", value); siteStep({ request: q.request, qa: [...(q.qa || []), { q: q.q, a: value }] }); }
        };
        $$(".ch button", box).forEach((b) => b.onclick = () => answer(b.textContent));
        $("form", box).onsubmit = (e) => { e.preventDefault(); const v = $("input", box).value.trim(); if (v) answer(v); };
        $(".skip", box).onclick = () => answer(null, true);
    }
    const siteWatch = new Map();
    function watchSite(pid) {
        if (siteWatch.has(pid)) return;
        const bubble = ui.add("assistant", "", { streaming: true, noMeta: true });
        bubble.html(`<div class="gen-box"><div class="gen-t"><span>Création de ton site web</span><span data-p>0 %</span></div><div class="bar"><i data-b></i></div><div class="sub" data-l>Préparation…</div><div class="sub">Un site complet et sur mesure : compte en général 3 à 8 minutes.</div></div>`);
        const started = Date.now();
        const job = { timer: null };
        siteWatch.set(pid, job);
        const poll = async () => {
            if (!document.body.contains(bubble.el)) { clearInterval(job.timer); siteWatch.delete(pid); return; }
            try {
                const r = await fetch(`/api/ai/site-progress/${pid}`, { cache: "no-store" });
                const d = await r.json().catch(() => ({}));
                if (r.status === 404 && Date.now() - started < 45000) return;
                if (r.status === 404) { clearInterval(job.timer); siteWatch.delete(pid); bubble.error(d.error || "Génération introuvable."); return; }
                if (!r.ok) return;
                if (d.done) { clearInterval(job.timer); siteWatch.delete(pid); if (d.error) bubble.error(d.error); else { bubble.set(d.assistantContent); bubble.done("Site web"); } loadList(); loadLimit(); return; }
                const pct = Math.max(0, Math.min(100, d.percent || 0));
                const p = $("[data-p]", bubble.el), b = $("[data-b]", bubble.el), l = $("[data-l]", bubble.el);
                if (p) p.textContent = pct + " %"; if (b) b.style.width = pct + "%"; if (l && d.label) l.textContent = d.label;
            } catch {}
        };
        job.timer = setInterval(poll, 1500);
        poll();
    }
    // ---- vidéo (notebook Kaggle JDInfinity, image → vidéo)
    const videoWatch = new Map();
    function watchVideo(jobId) {
        if (videoWatch.has(jobId)) return;
        const bubble = ui.add("assistant", "", { streaming: true, noMeta: true });
        const job = { timer: null };
        videoWatch.set(jobId, job);
        const draw = (d) => bubble.html(`<div class="gen-box"><div class="gen-t"><span>Préparation de la machine GPU</span><span>${Math.round(d.prepPercent || 0)} %</span></div><div class="bar"><i style="width:${d.prepPercent || 0}%"></i></div><div class="sub">${esc(d.prepLabel || "")}</div>
            <div class="gen-t" style="margin-top:14px"><span>Génération de la vidéo</span><span>${Math.round(d.genPercent || 0)} %</span></div><div class="bar"><i style="width:${d.genPercent || 0}%"></i></div><div class="sub">${esc(d.genLabel || "")}</div>
            <div class="acts">${d.needsInput ? `<button class="btn sm primary" data-vopen>Choisir l'image et le texte</button>` : ""}<button class="btn sm ghost" data-vcancel>Annuler</button></div></div>`);
        draw({ prepLabel: "Démarrage du notebook JDInfinity…", genLabel: "En attente…", needsInput: true });
        bubble.el.addEventListener("click", (e) => {
            if (e.target.closest("[data-vopen]")) videoForm(jobId);
            if (e.target.closest("[data-vcancel]")) { fetch(`/api/ai/kaggle-video/${jobId}`, { method: "DELETE" }).catch(() => {}); clearInterval(job.timer); videoWatch.delete(jobId); bubble.error("Demande annulée."); }
        });
        const poll = async () => {
            if (!document.body.contains(bubble.el)) { clearInterval(job.timer); videoWatch.delete(jobId); return; }
            try {
                const r = await fetch(`/api/ai/kaggle-image/${jobId}`, { cache: "no-store" });
                const d = await r.json().catch(() => ({}));
                if (!r.ok) { clearInterval(job.timer); videoWatch.delete(jobId); bubble.error(d.error || "Génération introuvable."); return; }
                if (d.state === "done") { clearInterval(job.timer); videoWatch.delete(jobId); bubble.set(d.assistantContent || ""); bubble.done(d.kind === "video" ? "Vidéo" : "Image"); loadList(); return; }
                if (d.state === "error") { clearInterval(job.timer); videoWatch.delete(jobId); bubble.error(d.error || "La génération a échoué."); return; }
                draw(d);
            } catch {}
        };
        job.timer = setInterval(poll, 3000);
        poll();
    }
    async function startVideo() {
        try {
            await ensureChat();
            const r = await fetch(`/api/ai/chats/${chatId}/kaggle-video/start`, { method: "POST" });
            const d = await r.json().catch(() => ({}));
            if (!r.ok) throw new Error(d.error || "Impossible de démarrer la génération vidéo.");
            watchVideo(d.jobId);
            videoForm(d.jobId);
        } catch (e) { toast(e.message, "err"); }
    }
    function videoForm(jobId) {
        let blob = null;
        modal({
            title: "Générer une vidéo",
            body: `<p style="margin:0 0 16px;color:var(--ink2);font-size:14px">La machine GPU démarre pendant que tu choisis. Donne une image de départ et décris le mouvement.</p>
              <div data-msg></div>
              <label class="field"><span>Image de départ</span><input class="input" type="file" accept="image/png,image/jpeg,image/webp" id="vImg" style="padding-top:9px"></label>
              <div id="vPrev" style="margin:-6px 0 14px"></div>
              <label class="field"><span>Ce que la vidéo doit montrer</span><textarea class="textarea" id="vPrompt" rows="3" placeholder="Ex. : la caméra avance lentement, les vagues s'écrasent sur les rochers"></textarea></label>
              <label class="field"><span>Durée : <b id="vSecL">4 s</b></span><input type="range" id="vSec" min="2" max="20" value="4" style="width:100%;accent-color:var(--ink)"></label>`,
            foot: `<button class="btn ghost" data-c>Plus tard</button><button class="btn primary" data-go disabled>Lancer la génération</button>`,
            onOpen: (m, close) => {
                const go2 = $("[data-go]", m), pr = $("#vPrompt", m);
                const refresh = () => { go2.disabled = !blob || pr.value.trim().length < 3; };
                $("#vSec", m).oninput = (e) => { $("#vSecL", m).textContent = e.target.value + " s"; };
                pr.oninput = refresh;
                $("#vImg", m).onchange = (e) => {
                    const f = e.target.files[0]; if (!f) return;
                    const url = URL.createObjectURL(f), img = new Image();
                    img.onload = () => {
                        const s = Math.min(1, 1280 / Math.max(img.naturalWidth, img.naturalHeight));
                        const c = document.createElement("canvas"); c.width = Math.round(img.naturalWidth * s); c.height = Math.round(img.naturalHeight * s);
                        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); g.drawImage(img, 0, 0, c.width, c.height);
                        c.toBlob((b) => { blob = b; $("#vPrev", m).innerHTML = `<img src="${c.toDataURL("image/jpeg", .6)}" style="max-height:140px;border:1px solid var(--line)" alt="">`; refresh(); }, "image/jpeg", .92);
                        URL.revokeObjectURL(url);
                    };
                    img.onerror = () => { $("[data-msg]", m).innerHTML = `<div class="msg err">Impossible de lire cette image.</div>`; };
                    img.src = url;
                };
                $("[data-c]", m).onclick = close;
                go2.onclick = async () => {
                    busy(go2, true);
                    const fd = new FormData(); fd.append("image", blob, "image.jpg"); fd.append("prompt", pr.value.trim()); fd.append("seconds", $("#vSec", m).value);
                    try {
                        const r = await fetch(`/api/ai/kaggle-video/${jobId}/submit`, { method: "POST", body: fd });
                        const d = await r.json().catch(() => ({}));
                        if (!r.ok) throw new Error(d.limitReached ? "Tu as atteint ta limite d'utilisation." : d.error || "Envoi impossible.");
                        close(); toast("Vidéo en cours de génération"); loadLimit();
                    } catch (er) { busy(go2, false); $("[data-msg]", m).innerHTML = `<div class="msg err">${esc(er.message)}</div>`; }
                };
            },
        });
    }
    // ---- voix : dictée (transcription sur le serveur) et lecture (voix française)
    const micBtn = $("[data-mic]", view);
    micBtn.onclick = async () => {
        if (listening) { listening.stop(); return; }
        if (!navigator.mediaDevices || !window.MediaRecorder) return toast("La dictée n'est pas disponible dans ce navigateur.", "err");
        let stream;
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return toast("Autorise le micro pour dicter.", "err"); }
        const chunks = [];
        const rec = new MediaRecorder(stream);
        listening = rec;
        micBtn.classList.add("voice-rec"); $("span", micBtn).textContent = "Arrêter";
        rec.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
        rec.onstop = async () => {
            stream.getTracks().forEach((t) => t.stop());
            listening = null; micBtn.classList.remove("voice-rec"); $("span", micBtn).textContent = "Transcription…";
            try {
                const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
                const r = await fetch("/api/ai/voice/stt", { method: "POST", headers: { "Content-Type": blob.type }, body: blob });
                const d = await r.json().catch(() => ({}));
                if (!r.ok) throw new Error(d.error || "Transcription impossible.");
                if (d.text) ui.insert(d.text.trim()); else toast("Je n'ai rien entendu.");
            } catch (e) { toast(e.message, "err"); }
            $("span", micBtn).textContent = "Dicter";
        };
        rec.start();
        setTimeout(() => { if (listening === rec) rec.stop(); }, 60000);
    };
    async function speak(text) {
        const clean = String(text || "").replace(/\[\[[^\]]*\]\]/g, "").replace(/[`*_#>|]/g, " ").replace(/\s+/g, " ").trim().slice(0, 800);
        if (!clean) return;
        try {
            const r = await fetch("/api/ai/voice/tts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: clean }) });
            if (!r.ok) throw new Error("Synthèse vocale indisponible.");
            const url = URL.createObjectURL(await r.blob());
            if (audio) audio.pause();
            audio = new Audio(url);
            audio.onended = () => URL.revokeObjectURL(url);
            audio.play().catch(() => {});
        } catch (e) { toast(e.message, "err"); }
    }
    state.cleanup = () => { if (audio) audio.pause(); if (listening) listening.stop(); siteWatch.forEach((j) => clearInterval(j.timer)); videoWatch.forEach((j) => clearInterval(j.timer)); };

    // Plus de limite propre : tout passe par les crédits du compte (1 par message, 2 avec un outil)
    function limitText(d) { return d && d.limitReached ? (d.error || "Tu n'as plus assez de crédits aujourd'hui.") : ""; }
    async function loadLimit() {
        const chip = $("[data-limit]", view);
        if (chip) { chip.className = "chip"; chip.innerHTML = `${ic("coin")}1 crédit par message · 2 avec un outil`; }
        refreshMe();
    }
    async function loadList() {
        try { chats = (await api("/api/ai/chats")).chats; } catch { chats = []; }
        drawConvList(view, chats, chatId, openChat, delChat);
        $("[data-title]", view).textContent = (chats.find((x) => x.id === chatId) || {}).title || "Nouvelle conversation";
    }
    async function reattach(id) {
        try { const d = await api(`/api/ai/chats/${id}/site-jobs`); if (chatId === id) (d.sites || []).forEach(watchSite); } catch {}
        try { const d = await api(`/api/ai/chats/${id}/kaggle-jobs`); if (chatId === id) (d.jobs || []).forEach(watchVideo); } catch {}
    }
    async function openChat(id) {
        if (ui.busy) return toast("Attends la fin de la réponse.");
        chatId = id; history.replaceState(null, "", `#/sans-censure/${id}`);
        ui.clear();
        try {
            const { chat } = await api(`/api/ai/chats/${id}`);
            for (const m of chat.messages) {
                if (m.role === "user") ui.add("user", String(m.content || "").replace(/^Recherche sur le Web : /, ""));
                else if (m.role === "assistant") ui.add("assistant", m.content);
            }
            if (!chat.messages.length) empty();
            ui.toBottom(true);
            reattach(id);
        } catch (e) { toast(e.message, "err"); chatId = null; empty(); }
        drawConvList(view, chats, chatId, openChat, delChat);
        $("[data-title]", view).textContent = (chats.find((x) => x.id === chatId) || {}).title || "Nouvelle conversation";
    }
    async function delChat(id) {
        if (!(await confirmBox("Supprimer la conversation ?", "Elle sera définitivement effacée.", "Supprimer"))) return;
        await api(`/api/ai/chats/${id}`, { method: "DELETE" }).catch((e) => toast(e.message, "err"));
        if (id === chatId) { chatId = null; history.replaceState(null, "", "#/sans-censure"); ui.clear(); empty(); }
        loadList();
    }
    $("[data-new]", view).onclick = () => { if (ui.busy) return; chatId = null; history.replaceState(null, "", "#/sans-censure"); ui.clear(); empty(); loadList(); ui.focus(); };
    api("/api/ai/model-use", { body: { model: "abliteration" } }).catch(() => {});
    loadLimit();
    await loadList();
    if (chatId) await openChat(chatId); else empty();
    ui.focus();
};

// ------------------------------------------------------------------ Psychologie (Perception)
PAGES.psychologie = async (view) => {
    document.title = "Psychologie · No Bueno AI";
    setCrumb("Outils", "Psychologie");
    const session = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2));
    const convo = [];
    view.innerHTML = `<div class="psy"><div class="psy-head"><b>Perception</b><div style="flex:1"></div><span class="chip" data-limit></span><button class="btn sm" data-reset>Recommencer</button></div><div class="chat-body" style="flex:1;display:flex;flex-direction:column;min-height:0"></div></div>`;
    const ui = chatUI($(".chat-body", view), {
        placeholder: "Pose ta question… si tu oses.", avatar: "",
        note: "Rien de ce que tu dis ici n'apparaît dans un historique. Ferme la page et tout disparaît… presque.",
        onSend: async (text, files, { add, signal }) => {
            add("user", text);
            convo.push({ role: "user", content: text });
            const bubble = add("assistant", "", { streaming: true });
            try {
                const res = await fetch("/api/ai/perception", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: convo.slice(-16), sessionId: session }), signal });
                if (!res.ok || !res.body) { const d = await res.json().catch(() => ({})); handleAuthError(res.status, d); throw new Error(d.error || "La perception est troublée…"); }
                const reader = res.body.getReader(), dec = new TextDecoder();
                let full = "";
                for (;;) { const { done, value } = await reader.read(); if (done) break; const t = dec.decode(value, { stream: true }); full += t; bubble.append(t); }
                bubble.done("");
                convo.push({ role: "assistant", content: full });
            } catch (e) { convo.pop(); if (e.name === "AbortError") bubble.done(""); else bubble.error(e.message); }
            loadLimit();
        },
    });
    const empty = () => ui.setEmpty(emptyState({ art: "eye", kick: "Perception", title: "Que veux-tu savoir ?", text: "Pose une question. Je n'y répondrai pas vraiment ; je te montrerai plutôt ce qu'elle révèle de toi.", sugg: ["Pourquoi je repousse toujours tout ?", "Est-ce que je suis quelqu'un de bien ?", "Qu'est-ce que tu vois en moi ?"] }));
    empty();
    $("[data-reset]", view).onclick = () => { if (ui.busy) return; convo.length = 0; ui.clear(); empty(); };
    function loadLimit() {
        const c = $("[data-limit]", view);
        if (c) c.innerHTML = `${ic("coin")}1 crédit par message`;
        refreshMe();
    }
    api("/api/ai/model-use", { body: { model: "perception" } }).catch(() => {});
    loadLimit();
    ui.focus();
};

// Création : application à part entière (/creer/)
PAGES.creation = async () => { location.href = (window.NB_API || "") + "/creer/"; };

// ------------------------------------------------------------------ Mon compte
PAGES.compte = async (view) => {
    document.title = "Mon compte · No Bueno AI";
    setCrumb("Mon espace", "Mon compte");
    await refreshMe();
    const me = state.me;
    const METH = { password: "E-mail et mot de passe", google: "Google", microsoft: "Microsoft", apple: "Apple" };
    view.innerHTML = `<div class="page narrow">
      ${kicker("Mon espace")}<h1>Mon compte</h1><p class="lead">Tes informations personnelles et ta sécurité.</p>
      <section class="block"><h3>${esc(me.displayName || me.email.split("@")[0])}</h3><p class="hint">${me.owner ? "Compte propriétaire" : `Offre ${esc(me.quota.planName)}`}</p>
        <dl class="kv">
          <dt>Adresse e-mail</dt><dd>${esc(me.email)}</dd>
          <dt>Connexion</dt><dd>${me.methods.length ? me.methods.map((m) => esc(METH[m] || m)).join(", ") : "Ancien compte (code par e-mail)"}</dd>
          <dt>Compte créé le</dt><dd>${me.createdAt ? dateFr(me.createdAt) : "—"}</dd>
          <dt>Offre</dt><dd>${esc(me.quota.planName)} · <a class="link" href="#/abonnements">gérer</a></dd>
        </dl>
      </section>
      <section class="block"><h3>Nom affiché</h3><p class="hint">Utilisé pour te saluer sur l'accueil.</p><div style="display:flex;gap:8px"><input class="input" id="dn" maxlength="60" placeholder="Ton prénom ou pseudo" value="${esc(me.displayName)}"><button class="btn" id="dnSave">Enregistrer</button></div></section>
      <section class="block"><h3>${me.hasPassword ? "Changer le mot de passe" : "Définir un mot de passe"}</h3><p class="hint">${me.hasPassword ? "Au moins 8 caractères, avec des lettres et des chiffres." : "Ton compte utilise un fournisseur de connexion. Tu peux aussi définir un mot de passe pour te connecter avec ton e-mail."}</p>
        <div data-msg></div>
        ${me.hasPassword ? `<label class="field"><span>Mot de passe actuel</span>${pwField("cur", "Mot de passe actuel", "current-password")}</label>` : ""}
        <div class="grid2" style="gap:14px"><label class="field"><span>Nouveau mot de passe</span>${pwField("np", "Nouveau mot de passe", "new-password")}</label><label class="field"><span>Confirmation</span>${pwField("np2", "Confirmation", "new-password")}</label></div>
        <button class="btn" id="pwSave">${me.hasPassword ? "Changer le mot de passe" : "Définir le mot de passe"}</button>
      </section>
      <section class="block"><h3>Supprimer mon compte</h3><p class="hint">Supprime définitivement ton compte, tes conversations, tes cours, ton space et tes jetons API. Cette action est irréversible.</p><button class="btn danger" id="delAcc"${me.owner ? " disabled title=\"Impossible pour le compte propriétaire\"" : ""}>Supprimer mon compte</button></section>
    </div>`;
    wireEyes(view);
    $("#dnSave").onclick = async (e) => { busy(e.target, true); try { const d = await api("/api/nb/account/profile", { body: { displayName: $("#dn").value } }); state.me.displayName = d.displayName; renderSideFoot(); toast("Nom enregistré"); } catch (er) { toast(er.message, "err"); } busy(e.target, false); };
    $("#pwSave").onclick = async (e) => {
        const sec = e.target.closest(".block");
        busy(e.target, true);
        try {
            await api("/api/nb/account/password", { body: { current: $("#cur") ? $("#cur").value : "", password: $("#np").value, confirm: $("#np2").value } });
            sec.querySelector("[data-msg]").innerHTML = `<div class="msg ok">Mot de passe enregistré.</div>`;
            $$("input", sec).forEach((i) => i.value = "");
            state.me.hasPassword = true;
        } catch (er) { sec.querySelector("[data-msg]").innerHTML = `<div class="msg err">${esc(er.message)}</div>`; }
        busy(e.target, false);
    };
    $("#delAcc").onclick = () => modal({
        title: "Supprimer mon compte",
        body: `<p style="margin:0 0 12px;color:var(--ink2)">Recopie ton adresse e-mail <b>${esc(me.email)}</b> pour confirmer.</p><input class="input" id="delC" placeholder="${esc(me.email)}"><div data-msg style="margin-top:10px"></div>`,
        foot: `<button class="btn ghost" data-c>Annuler</button><button class="btn danger" data-ok>Supprimer</button>`,
        onOpen: (m, close) => {
            m.querySelector("[data-c]").onclick = close;
            m.querySelector("[data-ok]").onclick = async (e) => {
                busy(e.target, true);
                try { await api("/api/nb/account/delete", { body: { confirm: $("#delC", m).value } }); close(); state.me = null; toast("Compte supprimé. Au revoir."); go("#/"); }
                catch (er) { busy(e.target, false); m.querySelector("[data-msg]").innerHTML = `<div class="msg err">${esc(er.message)}</div>`; }
            };
        },
    });
};

// ------------------------------------------------------------------ Paramètres
PAGES.parametres = async (view) => {
    document.title = "Paramètres · No Bueno AI";
    setCrumb("Mon espace", "Paramètres");
    const me = state.me;
    const sw = (k) => `<label class="switch"><input type="checkbox" data-pref="${k}"${prefs[k] ? " checked" : ""}><i></i></label>`;
    const row = (icon, title, desc, control) => `<div class="set-row"><span class="tile">${ic(icon)}</span><div class="tx"><b>${title}</b><span>${desc}</span></div>${control}</div>`;
    view.innerHTML = `<div class="page narrow">
      ${kicker("Mon espace")}<h1>Paramètres</h1><p class="lead">Personnalise ton expérience No Bueno AI.</p>
      ${me.owner ? `<div class="owner-band blk tint"><div>${kicker("Propriétaire")}<h3>Diriger</h3><p>Ouvre directement Claude Code sur le serveur, sans mot de passe.</p></div><a class="btn primary" href="/diriger/claude">${ic("sliders")}Diriger</a></div>` : ""}
      ${me.owner ? zgBlock() + wheelBlock() : ""}
      <section class="block"><h3>Discussion</h3>
        ${row("chat", "Envoyer avec Entrée", "Sinon, Ctrl + Entrée envoie (Maj + Entrée va toujours à la ligne).", sw("enterSend"))}
        ${row("bulb", "Afficher la réflexion des modèles", "Montre le raisonnement des modèles qui réfléchissent avant de répondre.", sw("showReasoning"))}
        ${row("model", "Réflexion activée par défaut (Multichat)", "Les modèles Qwen réfléchissent avant de répondre : plus lent, souvent plus juste.", sw("thinkDefault"))}
        ${row("speaker", "Lire les réponses à voix haute (Sans censure)", "Voix française, après chaque réponse.", sw("readAloud"))}
      </section>
      <section class="block"><h3>Affichage</h3>
        ${row("speaker", "Sons des clics", "Un petit tic à chaque clic et un « click » sur les boutons.", sw("soundFx"))}
        ${row("bolt", "Pointeur pixel et effets de clic", "Remplace le curseur par un pointeur pixel (au bout du doigt sur téléphone) avec une petite animation au clic.", sw("pixelCursor"))}
        ${row("sliders", "Réduire les animations", "Désactive les transitions.", sw("reduceMotion"))}
      </section>
      <section class="block"><h3>Données et confidentialité</h3>
        ${row("file", "Conditions d'utilisation", "Ce que No Bueno AI fait de tes données.", `<a class="btn sm" href="/conditions.html" target="_blank">Lire</a>`)}
        ${row("pen", "Projets de Création", "Ils sont enregistrés dans ce navigateur.", `<a class="btn sm" href="/creer/">Ouvrir</a>`)}
        ${row("user", "Supprimer mon compte", "Depuis la page Mon compte.", `<a class="btn sm" href="#/compte">Mon compte</a>`)}
      </section>
      <section class="block"><h3>Session</h3>${row("logout", "Se déconnecter", `Connecté en tant que ${esc(me.email)}`, `<button class="btn sm" id="lo">Se déconnecter</button>`)}</section>
    </div>`;
    $$("[data-pref]", view).forEach((i) => i.onchange = () => { prefs[i.dataset.pref] = i.checked; savePrefs(); toast("Préférence enregistrée"); });
    $("#lo").onclick = logout;
    if (me.owner) { wheelInit(view); zgInit(view); }
};

// ------------------------------------------------------------------ Quota ZeroGPU de chaque compte Hugging Face (propriétaire)
function zgBlock() {
    return `<section class="block" id="zgBox"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h3 style="margin:0">Quota ZeroGPU (Hugging Face)</h3><button class="btn sm" id="zgRef">Actualiser</button></div><p class="hint" style="margin:6px 0 12px">Temps GPU restant et lancements restants de chaque compte du pool.</p><div id="zgList" class="hint">Chargement…</div></section>`;
}
function zgInit(view) {
    const box = $("#zgList", view);
    if (!box) return;
    const fmtT = (s) => s == null ? "?" : s >= 60 ? `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, "0")} s` : `${Math.round(s)} s`;
    const fmtD = (iso) => { const t = Date.parse(iso || ""); return Number.isFinite(t) ? new Date(t).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }) : "—"; };
    const load = async () => {
        box.textContent = "Chargement…";
        try {
            const d = await api("/api/nb/owner/zerogpu");
            const accs = d.accounts || [];
            const tot = accs.reduce((t, x) => t + (x.current || 0), 0), runs = accs.reduce((t, x) => t + (x.runsRemaining || 0), 0);
            box.innerHTML = `<div style="border-top:1px solid var(--line)">${accs.map((x) => {
                const base = x.cap + d.reserve, pct = x.current == null ? 0 : Math.max(0, Math.min(100, Math.round(x.current / base * 100)));
                return `<div style="display:grid;grid-template-columns:90px 1fr auto;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid var(--line)"><b>${esc(x.label)}</b><div><div class="bar${pct < 25 ? " warn" : ""}"><i style="width:${pct}%"></i></div><div class="hint" style="margin-top:4px">${x.available ? `${fmtT(x.current)} restants sur ${fmtT(base)}` : "Quota illisible"}${x.runsRemaining != null ? ` · ${x.runsRemaining}${x.runsLimit ? "/" + x.runsLimit : ""} lancements` : ""}${x.resetsAt ? ` · remise à zéro : ${esc(fmtD(x.resetsAt))}` : ""}</div></div><span class="chip">${x.usable == null ? "?" : fmtT(x.usable) + " utilisables"}</span></div>`;
            }).join("")}</div><p class="hint" style="margin:10px 0 0">Total : <b>${fmtT(tot)}</b> restants · <b>${runs}</b> lancements restants · réserve de sécurité par compte : ${fmtT(d.reserve)}.</p>`;
        } catch (e) { box.textContent = e.message || "Quota indisponible."; }
    };
    $("#zgRef", view).onclick = load;
    load();
}

// ------------------------------------------------------------------ Roue fictive (propriétaire) — aucun crédit n'est réellement donné
const WHEEL = [
    { label: "X", text: "Perdu…", w: 15, fill: [107, 114, 128], ink: [255, 255, 255] },
    { label: "0,5", w: 30, fill: [56, 189, 248], ink: [26, 25, 24] },
    { label: "1", w: 30, fill: [52, 211, 153], ink: [26, 25, 24] },
    { label: "2", w: 10, fill: [250, 204, 21], ink: [26, 25, 24] },
    { label: "3", w: 10, fill: [251, 146, 60], ink: [26, 25, 24] },
    { label: "4", w: 3, fill: [244, 63, 94], ink: [255, 255, 255] },
    { label: "5", w: 2, fill: [168, 85, 247], ink: [255, 255, 255] },
];
const GLYPH = {   // police pixel 3×5
    "0": ["111", "101", "101", "101", "111"], "1": ["010", "110", "010", "010", "111"], "2": ["111", "001", "111", "100", "111"],
    "3": ["111", "001", "111", "001", "111"], "4": ["101", "101", "111", "001", "001"], "5": ["111", "100", "111", "001", "111"],
    ",": ["0", "0", "0", "1", "1"], "X": ["101", "101", "010", "101", "101"],
};
function wheelBlock() {
    return `<section class="block" id="wheelBox"><h3>Roue de la chance</h3><p class="hint" style="margin:0 0 14px">Pour s'amuser : la roue est fictive, aucun crédit n'est réellement ajouté. Lance-la autant de fois que tu veux.</p><button class="btn primary" id="wheelOpen" style="height:42px">Ouvrir la roue</button></section>`;
}
function wheelCanvas() {
    const N = 96, C = N / 2, R = 46, n = WHEEL.length, step = 2 * Math.PI / n, S = 2;
    const cv = document.createElement("canvas");
    cv.width = cv.height = N;
    const ctx = cv.getContext("2d"), img = ctx.createImageData(N, N), d = img.data;
    const put = (x, y, c) => { const o = (y * N + x) * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; };
    const DARK = [26, 25, 24], LIGHT = [248, 247, 244];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
        const dx = x + .5 - C, dy = y + .5 - C, r = Math.hypot(dx, dy);
        if (r > R) continue;
        let ang = Math.atan2(dx, -dy); if (ang < 0) ang += 2 * Math.PI;      // 0 = haut, sens horaire
        const i = Math.min(n - 1, Math.floor(ang / step)), seg = WHEEL[i];
        if (r > R - 4) {                                                       // anneau extérieur avec « ampoules »
            const bulb = Math.floor(ang / (2 * Math.PI / 28)) % 2 === 0;
            put(x, y, r > R - 1.2 ? DARK : bulb ? [250, 204, 21] : [244, 63, 94]); continue;
        }
        if (r < 6) { put(x, y, r < 3 ? [217, 78, 40] : DARK); continue; }
        const edge = Math.min(ang - i * step, (i + 1) * step - ang) * r;      // distance à la frontière entre cases
        if (edge < 1.1) { put(x, y, DARK); continue; }
        const col = null;
        // damier discret pour accentuer l'effet pixel
        const chk = ((x >> 1) + (y >> 1)) & 1, f = seg.fill, sh = chk ? 0 : -14;
        put(x, y, col || [Math.max(0, f[0] + sh), Math.max(0, f[1] + sh), Math.max(0, f[2] + sh)]);
    }
    ctx.putImageData(img, 0, 0);
    cv.style.cssText = "width:100%;height:auto;display:block;image-rendering:pixelated;will-change:transform";
    return cv;
}
function wheelInit(view) {
    const open = $("#wheelOpen", view);
    if (!open) return;
    open.onclick = () => {
        const n = WHEEL.length, step = 360 / n, total = WHEEL.reduce((t, s) => t + s.w, 0);
        const ov = document.createElement("div");
        ov.className = "wheel-ov";
        ov.style.cssText = "position:fixed;inset:0;z-index:9500;background:rgba(26,25,24,.78);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto";
        ov.innerHTML = `<div style="background:var(--paper,#F8F7F4);border:2px solid #1A1918;box-shadow:6px 6px 0 #D94E28;padding:18px 18px 20px;display:flex;flex-direction:column;align-items:center;gap:12px;width:min(420px,100%);max-height:100%">
          <div style="display:flex;justify-content:space-between;align-items:center;width:100%"><b style="font-family:'Pixelify Sans',sans-serif;font-size:20px">Roue de la chance</b><button class="btn sm" id="wX">Fermer</button></div>
          <div id="wBox" style="position:relative;width:min(340px,78vw)"><div style="position:absolute;left:50%;top:-6px;transform:translateX(-50%);z-index:2;width:22px;height:26px;background:#D94E28;clip-path:polygon(0 0,100% 0,100% 55%,50% 100%,0 55%);outline:none"></div></div>
          <button class="btn primary" id="wGo" style="height:44px;min-width:190px">Lancer la roue</button>
          <div id="wRes" style="font-family:'Pixelify Sans',sans-serif;font-size:26px;min-height:34px" aria-live="polite"></div>
          <div class="hint" id="wStat"></div></div>`;
        document.body.appendChild(ov);
        const cv = document.createElement("div");   // élément qui tourne : canvas pixelisé + libellés lisses
        cv.style.cssText = "position:relative;width:100%;container-type:inline-size;will-change:transform";
        cv.appendChild(wheelCanvas());
        WHEEL.forEach((s, i) => {
            const lab = document.createElement("div"), v = parseFloat(String(s.label).replace(",", "."));
            lab.style.cssText = `position:absolute;left:50%;top:50%;width:0;height:0;transform:rotate(${((i + .5) * 360 / WHEEL.length).toFixed(2)}deg) translateY(-27cqw);pointer-events:none`;
            const c = `rgb(${s.ink.join(",")})`, sh = s.ink[0] > 200 ? "0 1px 0 rgba(26,25,24,.45)" : "0 1px 0 rgba(255,255,255,.35)";
            lab.innerHTML = `<div style="position:absolute;left:0;top:0;transform:translate(-50%,-50%);text-align:center;color:${c};text-shadow:${sh};font-family:Inter,system-ui,sans-serif;line-height:1;white-space:nowrap"><div style="font-weight:800;font-size:${s.label === "X" ? 12 : 9.5}cqw">${s.label}</div>${s.label === "X" ? "" : `<div style="font-weight:700;font-size:3.6cqw;margin-top:.4cqw">crédit${v > 1 ? "s" : ""}</div>`}</div>`;
            cv.appendChild(lab);
        });
        $("#wBox", ov).appendChild(cv);
        const btn = $("#wGo", ov), res = $("#wRes", ov), stat = $("#wStat", ov);
        let rot = 0, spinning = false, spins = 0, gain = 0, raf = 0;
        const rnd = () => crypto.getRandomValues(new Uint32Array(1))[0] / 4294967296;
        const close = () => { cancelAnimationFrame(raf); ov.remove(); document.removeEventListener("keydown", onKey); };
        const onKey = (e) => { if (e.key === "Escape") close(); };
        document.addEventListener("keydown", onKey);
        $("#wX", ov).onclick = close;
        ov.addEventListener("mousedown", (e) => { if (e.target === ov) close(); });
        btn.onclick = () => {
            if (spinning) return;
            spinning = true; btn.disabled = true; res.textContent = "";
            let r = rnd() * total, idx = 0;
            for (; idx < n - 1; idx++) { if (r < WHEEL[idx].w) break; r -= WHEEL[idx].w; }
            const within = (rnd() * .7 + .15) * step;
            const target = 360 - (idx * step + within);
            const start = rot, cur = ((rot % 360) + 360) % 360;
            const delta = (target - cur + 360) % 360 + 360 * (prefs.reduceMotion ? 1 : 7);
            const dur = prefs.reduceMotion ? 800 : 6500, t0 = performance.now();
            let last = Math.floor(start / step);
            const frame = (now) => {
                const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
                rot = start + delta * e;
                cv.style.transform = `rotate(${rot}deg)`;
                const k = Math.floor(rot / step);
                if (k !== last) { last = k; if (prefs.soundFx && window.NBFX) window.NBFX.click(); }   // « click » à chaque nouvelle case
                if (t < 1) { raf = requestAnimationFrame(frame); return; }
                const s = WHEEL[idx], v = idx === 0 ? 0 : parseFloat(s.label.replace(",", "."));
                spins += 1; gain += v;
                res.textContent = idx === 0 ? "Perdu…" : `+ ${s.label} crédit${v > 1 ? "s" : ""} (fictif)`;
                stat.textContent = `${spins} lancer${spins > 1 ? "s" : ""} · total fictif : ${String(gain).replace(".", ",")} crédits`;
                spinning = false; btn.disabled = false;
            };
            raf = requestAnimationFrame(frame);
        };
    };
}

// ------------------------------------------------------------------ Abonnements
PAGES.abonnements = async (view) => {
    document.title = "Abonnements · No Bueno AI";
    setCrumb("Mon espace", "Abonnements");
    await refreshMe();
    const { plans, paymentsEnabled } = await api("/api/nb/plans");
    const me = state.me, q = me.quota;
    view.innerHTML = `<div class="page">
      ${kicker("Mon espace")}<h1>Abonnements</h1><p class="lead">Les crédits servent à Réviser, Multichat, Spaces, Création et à l'API. Ils se renouvellent chaque jour à ${timeFr(q.resetAt)}.</p>
      <section class="block" style="padding-bottom:36px">
        <div class="grid2" style="align-items:end"><div>${kicker("Ton offre")}<h3 style="font-size:40px;margin-top:6px">${esc(q.planName)}</h3></div><div style="text-align:right">${kicker("Utilisés aujourd'hui")}<div class="serif" style="font-size:40px;letter-spacing:-.02em;line-height:1.1">${q.unlimited ? `${fmtCredits(q.used)} <span style="font-size:18px;color:var(--muted)">· illimités</span>` : `${fmtCredits(q.used)} <span style="font-size:18px;color:var(--muted)">/ ${fmtCredits(q.limit)}</span>`}</div></div></div>
        ${q.unlimited ? "" : `<div class="bar${q.percent >= 85 ? " warn" : ""}" style="margin-top:16px"><i style="width:${q.percent}%"></i></div>`}
        <p style="font-size:13px;color:var(--ink2);margin:16px 0 0">Réviser : 2 crédits par action · Multichat : 0,5 à 1 crédit par message · Space : 0,5 crédit par message · Sans censure : 1 crédit par message, 2 avec un outil (image, vidéo, site, application, analyse approfondie, recherche) · Psychologie : 1 crédit par message · Création : 2 crédits par étape.</p>
      </section>
      <div class="sec-title" style="margin-top:30px"><h2>Les offres</h2>${kicker("Par mois")}</div>
      <div>${plans.map((p) => `<div class="plan-r${p.id === q.plan ? " cur" : ""}"><div><h3>${esc(p.name)}</h3>${p.id === q.plan ? `<span class="tag">Ton offre</span>` : p.id === "plus" ? `<span class="tag">La plus choisie</span>` : ""}</div><div><div class="price">${esc(p.price)} <small>${esc(p.period || "")}</small></div><div class="cr">${p.cubesPerDay} crédits par jour</div></div><ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>${p.id === q.plan ? `<button class="btn" disabled>Offre actuelle</button>` : p.id === "free" ? `<button class="btn" disabled>Incluse</button>` : `<button class="btn primary" data-up="${esc(p.id)}" data-name="${esc(p.name)}">Passer à ${esc(p.name)}</button>`}</div>`).join("")}</div>
      ${me.owner ? `<p class="msg info" style="margin-top:24px">Compte propriétaire : crédits illimités, dans la limite de la capacité quotidienne du site.</p>` : ""}
    </div>`;
    $$("[data-up]", view).forEach((b) => b.onclick = () => modal({
        title: `Passer à ${b.dataset.name}`,
        body: paymentsEnabled ? "" : `<p style="margin:0 0 10px;color:var(--ink2)">Le paiement en ligne arrive très bientôt sur No Bueno AI.</p><p style="margin:0;color:var(--muted);font-size:14px">En attendant, l'équipe peut activer ton offre manuellement : contacte-nous en indiquant l'adresse de ton compte (<b>${esc(me.email)}</b>).</p>`,
        foot: `<button class="btn" data-x2>Fermer</button>`, onOpen: (m, close) => m.querySelector("[data-x2]").onclick = close,
    }));
};

// ------------------------------------------------------------------ Jetons API
PAGES.api = async (view) => {
    document.title = "Jetons API · No Bueno AI";
    setCrumb("Mon espace", "Jetons API");
    const base = window.NB_API || location.origin;
    if (!state.models.length) state.models = (await api("/api/nb/models")).models;
    const first = state.models[0] ? state.models[0].id : "Qwen/Qwen3.8-27B";
    view.innerHTML = `<div class="page narrow">
      ${kicker("Développeurs")}<h1>Jetons API</h1><p class="lead">Utilise les modèles de No Bueno AI depuis tes propres applications, avec une API compatible OpenAI. Chaque requête consomme les crédits de ton compte.</p>
      <section class="block"><div style="display:flex;justify-content:space-between;align-items:end;gap:12px;flex-wrap:wrap"><div><h3>Mes jetons</h3><p class="hint" style="margin:0" data-count></p></div><div style="display:flex;gap:8px"><input class="input" id="tkName" placeholder="Nom du jeton (ex. : Mon appli)" maxlength="40" style="height:36px;width:230px"><button class="btn sm primary" id="tkNew" style="height:36px">${ic("plus")}Créer un jeton</button></div></div><div id="tkList" style="margin-top:14px;border-top:1px solid var(--line)"></div></section>
      <section class="block"><h3>Démarrage rapide</h3><p class="hint">Point d'accès : <code class="kbd">${esc(base)}/api/v1</code> · modèles : <code class="kbd">GET /api/v1/models</code></p>
<pre class="snippet">curl ${esc(base)}/api/v1/chat/completions \\
  -H "Authorization: Bearer nb_TON_JETON" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "${esc(first)}",
    "messages": [{"role": "user", "content": "Bonjour !"}]
  }'</pre>
<p class="hint" style="margin:16px 0 8px">Avec la bibliothèque OpenAI (Python) :</p>
<pre class="snippet">from openai import OpenAI
client = OpenAI(base_url="${esc(base)}/api/v1", api_key="nb_TON_JETON")
r = client.chat.completions.create(model="${esc(first)}",
    messages=[{"role": "user", "content": "Bonjour !"}])
print(r.choices[0].message.content)</pre>
        <p class="hint" style="margin:16px 0 8px">Modèles disponibles :</p><div style="display:flex;gap:6px;flex-wrap:wrap">${state.models.map((m) => `<span class="chip" title="${esc(m.id)}">${esc(m.id)} · ${String(m.cubes).replace(".", ",")} cr.</span>`).join("")}</div>
        <p class="hint" style="margin:14px 0 0">Limites : 30 requêtes par minute et par jeton, et les crédits quotidiens de ton offre. <code class="kbd">"stream": true</code> est pris en charge.</p>
      </section></div>`;
    async function load() {
        const d = await api("/api/nb/tokens");
        $("[data-count]", view).textContent = `${d.tokens.length} sur ${d.max} jetons`;
        $("#tkList").innerHTML = d.tokens.length ? d.tokens.map((t) => `<div class="tok"><div class="tn"><b>${esc(t.name)}</b><span><code>${esc(t.prefix)}</code> · créé le ${dateFr(t.createdAt)} · ${t.lastUsedAt ? `dernière utilisation le ${new Date(t.lastUsedAt).toLocaleString("fr-FR")}` : "jamais utilisé"} · ${t.uses} requête(s)</span></div><button class="btn sm danger" data-del="${esc(t.id)}">Supprimer</button></div>`).join("") : `<p style="color:var(--muted);font-size:14px;margin:14px 0 0">Aucun jeton pour l'instant.</p>`;
        $$("[data-del]", view).forEach((b) => b.onclick = async () => { if (!(await confirmBox("Supprimer ce jeton ?", "Les applications qui l'utilisent ne pourront plus accéder à l'API.", "Supprimer"))) return; await api(`/api/nb/tokens/${b.dataset.del}`, { method: "DELETE" }); toast("Jeton supprimé"); load(); });
    }
    $("#tkNew").onclick = async (e) => {
        busy(e.target, true);
        try {
            const d = await api("/api/nb/tokens", { body: { name: $("#tkName").value } });
            $("#tkName").value = "";
            modal({ title: "Ton nouveau jeton", body: `<p class="msg info">Copie-le maintenant : pour ta sécurité, il ne sera plus jamais affiché.</p><div class="secret"><code>${esc(d.token)}</code><button class="btn sm" data-cp>Copier</button></div>`, foot: `<button class="btn primary" data-x2>J'ai copié mon jeton</button>`, dismissible: false, onOpen: (m, close) => { m.querySelector("[data-cp]").onclick = () => copyText(d.token); m.querySelector("[data-x2]").onclick = close; } });
            load();
        } catch (er) { toast(er.message, "err"); }
        busy(e.target, false);
    };
    load();
};

// ------------------------------------------------------------------ démarrage
window.NB = { api, md, esc, toast, modal, confirmBox, busy, chatUI, emptyState, streamInto, postStream, readNd, applyQuota, setCrumb, PAGES, LOGO, ic, kicker, pxi, tileArt, chip, state, go, copyText, $, $$ };
savePrefs();
const start = () => route();
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
