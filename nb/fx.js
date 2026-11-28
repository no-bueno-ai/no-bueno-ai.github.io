/* NB_FX_V1 — pointeur pixel + petits sons de clic (synthétisés, aucun fichier audio)
   - ordinateur : curseur pixel (flèche, main sur les éléments cliquables) + petit éclat de carrés au clic
   - téléphone : un petit pointeur pixel apparaît au bout du doigt et le suit
   - son : un « tic » très doux à chaque clic, un « click » net sur les boutons et éléments cliquables
   Réglable dans Paramètres (« Sons des clics », « Pointeur pixel et effets »), clés soundFx / pixelCursor de localStorage « nb.prefs ». */
"use strict";
(() => {
if (window.NBFX) return;
const DEF = { soundFx: true, pixelCursor: true, reduceMotion: false };
const readPrefs = () => { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem("nb.prefs") || "{}")); } catch { return Object.assign({}, DEF); } };
let cfg = readPrefs();

// ------------------------------------------------------------------ sprites (pixel-art)
const ARROW = ["X.........", "XX........", "XWX.......", "XWWX......", "XWWWX.....", "XWWWWX....", "XWWWWWX...", "XWWWWWWX..", "XWWWWWWWX.", "XWWWWXXXX.", "XWWXWWX...", "XWX.XWWX..", "XX..XWWX..", "X....XWWX.", ".....XWWX.", "......XX.."];
const HAND = [".....XX......", "....XWWX.....", "....XWWX.....", "....XWWX.....", "....XWWXXX...", "....XWWXWWXX.", ".XX.XWWXWWXWX", "XWWXXWWWWWWWX", "XWWWXWWWWWWWX", ".XWWWWWWWWWWX", "..XWWWWWWWWX.", "..XWWWWWWWWX.", "...XWWWWWWX..", "...XWWWWWWX..", "....XXXXXX..."];
function svgOf(rows, map, scale) {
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
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${out}</svg>`;
}
const uri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const ARROW_SVG = svgOf(ARROW, { X: "#1A1918", W: "#D94E28" }, 1.5);
const HAND_SVG = svgOf(HAND, { X: "#1A1918", W: "#FFFFFF" }, 1.5);

// éléments cliquables (main + « click » sonore)
const BTN = 'button,a[href],[role="button"],summary,select,input[type="checkbox"],input[type="radio"],input[type="range"],input[type="file"],label.switch,.switch,.btn,.pill,.tool,.idx-row,.space-row,.nav-a,.conv-item,.mp-item,.tm-item,.game-row,.cap-tile,.drop,.fc,.as-it,.gm-choice,.rv-tab,.quota-box,.ptype,.rv-item,.back-menu,.model-chip';
const style = document.createElement("style");
style.id = "nb-fx-css";
style.textContent = `
html.nbc,html.nbc body,html.nbc *{cursor:${uri(ARROW_SVG)} 0 0,default}
html.nbc :is(${BTN}),html.nbc :is(${BTN}) *{cursor:${uri(HAND_SVG)} 7 0,pointer}
html.nbc :is(button:disabled,.btn:disabled,[aria-disabled="true"]),html.nbc :is(button:disabled,.btn:disabled) *{cursor:${uri(ARROW_SVG)} 0 0,not-allowed}
html.nbc :is(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]),textarea,[contenteditable="true"]){cursor:text}
#nb-ptr{position:fixed;left:0;top:0;z-index:2147483000;pointer-events:none;opacity:0;transition:opacity .16s;will-change:transform}
#nb-ptr.on{opacity:1}
#nb-ptr svg{display:block}
#nb-ptr .ring{position:absolute;left:-15px;top:-15px;width:30px;height:30px;border:2px solid #D94E28;opacity:.9;animation:nbring .38s steps(4) infinite}
@keyframes nbring{from{transform:scale(.55);opacity:1}to{transform:scale(1.2);opacity:0}}
.nb-spark{position:fixed;z-index:2147482999;width:5px;height:5px;pointer-events:none}
@media(prefers-reduced-motion:reduce){#nb-ptr .ring{animation:none}}
`;
document.head.appendChild(style);

// ------------------------------------------------------------------ son (WebAudio, très discret)
let ac = null, noiseBuf = null, lastSound = 0;
function audio() {
    if (!ac) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        try { ac = new C(); } catch { return null; }
    }
    if (ac.state === "suspended") ac.resume().catch(() => {});
    return ac;
}
// joue dès que le contexte audio tourne (au 1er geste ou sous Safari il démarre « suspendu » : on attend sa reprise au lieu d'abandonner)
function withAudio(fn) {
    const a = audio();
    if (!a) return;
    if (a.state === "running") { fn(a); return; }
    a.resume().then(() => { if (a.state === "running") fn(a); }).catch(() => {});
}
// « tic » : petit blip carré qui descend, ~50 ms, volume très bas
function tick() { withAudio(tickNow); }
function tickNow(a) {
    const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
    o.type = "square";
    o.frequency.setValueAtTime(560, t);
    o.frequency.exponentialRampToValueAtTime(240, t + 0.045);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
    o.connect(g); g.connect(master(a));
    o.start(t); o.stop(t + 0.07);
}
// « click » de bouton : craquement bref (bruit filtré) + tic aigu, ~25 ms
const CLICK_GAIN = 5;   // volume du « click » (timbre d'origine, plus fort ; limiteur transparent ci-dessous)
let bus = null;
function master(a) {
    if (bus && bus.ctx === a) return bus.in;
    const ws = a.createGain();
    const lim = a.createDynamicsCompressor();
    lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0; lim.release.value = 0.05;
    const out = a.createGain(); out.gain.value = 1;
    ws.connect(lim); lim.connect(out); out.connect(a.destination);
    bus = { ctx: a, in: ws };
    return ws;
}
function click() { withAudio(clickNow); }
function clickNow(a) {
    const t = a.currentTime;
    if (!noiseBuf) {
        noiseBuf = a.createBuffer(1, Math.floor(a.sampleRate * 0.03), a.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
    }
    const n = a.createBufferSource(), hp = a.createBiquadFilter(), gn = a.createGain();
    n.buffer = noiseBuf; hp.type = "highpass"; hp.frequency.value = 1800;
    gn.gain.setValueAtTime(0.7, t); gn.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    n.connect(hp); hp.connect(gn); gn.connect(master(a)); n.start(t);
    const o = a.createOscillator(), g = a.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(2100, t); o.frequency.exponentialRampToValueAtTime(1300, t + 0.02);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.002); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);
    o.connect(g); g.connect(master(a)); o.start(t); o.stop(t + 0.05);
}
const isDisabled = (el) => !!(el.disabled || el.getAttribute("aria-disabled") === "true" || el.closest(":disabled"));
function play(target) {
    if (!cfg.soundFx) return;
    const now = performance.now();
    if (now - lastSound < 35) return;
    lastSound = now;
    const el = target && target.closest ? target.closest(BTN) : null;
    if (el && !isDisabled(el)) click(); else tick();
}

// ------------------------------------------------------------------ éclat de carrés au clic + pointeur au bout du doigt
const COLORS = ["#D94E28", "#1A1918", "#D94E28", "#E4DFD3"];
function burst(x, y) {
    if (!cfg.pixelCursor || cfg.reduceMotion || !document.body || !document.body.animate) return;
    for (let i = 0; i < 7; i++) {
        const s = document.createElement("div");
        s.className = "nb-spark";
        s.style.left = x - 2 + "px"; s.style.top = y - 2 + "px";
        s.style.background = COLORS[i % COLORS.length];
        const ang = (Math.PI * 2 * i) / 7 + Math.random() * 0.5, dist = 14 + Math.random() * 12;
        document.body.appendChild(s);
        const a = s.animate([{ transform: "translate(0,0)", opacity: 1 }, { transform: `translate(${Math.round(Math.cos(ang) * dist)}px,${Math.round(Math.sin(ang) * dist)}px)`, opacity: 0 }], { duration: 300, easing: "steps(5)" });
        a.onfinish = () => s.remove();
    }
}
let ptr = null, hideTimer = 0;
function ensurePtr() {
    if (ptr) return ptr;
    ptr = document.createElement("div");
    ptr.id = "nb-ptr";
    ptr.setAttribute("aria-hidden", "true");
    ptr.innerHTML = `<div class="ring"></div>${ARROW_SVG}`;
    document.body.appendChild(ptr);
    return ptr;
}
function movePtr(x, y) { ensurePtr().style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`; }
function showTouch(x, y) {
    if (!cfg.pixelCursor) return;
    clearTimeout(hideTimer);
    const p = ensurePtr();
    p.style.transition = ""; p.style.opacity = "";
    movePtr(x, y);
    p.classList.add("on");
}
function hideSoon() { clearTimeout(hideTimer); hideTimer = setTimeout(() => ptr && ptr.classList.remove("on"), 380); }
// masquage immédiat (défilement, geste à deux doigts, annulation) : pas de fondu
function hideNow() {
    clearTimeout(hideTimer);
    if (tp) clearTimeout(tp.timer);
    if (ptr) { ptr.style.transition = "none"; ptr.style.opacity = "0"; ptr.classList.remove("on"); }
}

function unlock() { if (cfg.soundFx) audio(); }
// Souris : effets dès l'appui. Doigt : le pointeur n'apparaît que si le doigt reste appuyé sans bouger (>140 ms) ou lors d'un tap ;
// dès que le doigt glisse (défilement) ou que la page défile, il disparaît, et aucun son/éclat n'est joué.
let tp = null;
const MOVE_TOL = 12;
function onDown(e) {
    if (e.pointerType === "mouse") {
        if (e.button !== 0) return;
        unlock(); burst(e.clientX, e.clientY); play(e.target);
        return;
    }
    unlock();
    if (tp && tp.id !== e.pointerId) { tp.moved = true; hideNow(); return; }   // deuxième doigt : zoom / geste
    const x0 = e.clientX, y0 = e.clientY;
    tp = { id: e.pointerId, x0, y0, moved: false, shown: false, timer: setTimeout(() => { if (tp && !tp.moved) { tp.shown = true; showTouch(x0, y0); } }, 140) };
}
function onMove(e) {
    if (e.pointerType === "mouse" || !tp || e.pointerId !== tp.id) return;
    if (!tp.moved && Math.hypot(e.clientX - tp.x0, e.clientY - tp.y0) > MOVE_TOL) { tp.moved = true; hideNow(); return; }
    if (tp.shown && !tp.moved) movePtr(e.clientX, e.clientY);
}
function onUp(e) {
    if (e.pointerType === "mouse" || !tp || e.pointerId !== tp.id) return;
    clearTimeout(tp.timer);
    const t = tp; tp = null;
    if (t.moved) { hideNow(); return; }
    showTouch(e.clientX, e.clientY); hideSoon();   // tap confirmé
    burst(e.clientX, e.clientY);
    play(e.target);
}
function onCancel(e) {
    if (e.pointerType === "mouse") return;
    if (tp) { clearTimeout(tp.timer); tp.moved = true; tp = null; }
    hideNow();
}
document.addEventListener("pointerdown", onDown, { capture: true, passive: true });
document.addEventListener("pointermove", onMove, { capture: true, passive: true });
document.addEventListener("pointerup", onUp, { capture: true, passive: true });
document.addEventListener("pointercancel", onCancel, { capture: true, passive: true });
window.addEventListener("scroll", () => { if (tp) tp.moved = true; if (ptr && ptr.classList.contains("on")) hideNow(); }, { capture: true, passive: true });
// iOS : le son n'est débloqué qu'après un geste « terminé » ; le clic au clavier fait aussi son « click »
["touchend", "click"].forEach((t) => document.addEventListener(t, unlock, { capture: true, passive: true }));
// filet de sécurité : un clic (souris, doigt, clavier) qui n'a pas déjà fait de bruit dans les 350 ms en fait un maintenant
document.addEventListener("click", (e) => {
    if (!cfg.soundFx || !e.isTrusted) return;
    if (performance.now() - lastSound < 350) return;
    lastSound = 0; play(e.target);
}, { capture: true });
document.addEventListener("visibilitychange", () => { if (!document.hidden && ac && ac.state === "suspended") ac.resume().catch(() => {}); });
// déblocage de l'audio dès le premier contact, quel que soit l'appareil
["pointerdown", "keydown", "touchstart"].forEach((t) => document.addEventListener(t, unlock, { capture: true, passive: true, once: false }));

function apply() {
    document.documentElement.classList.toggle("nbc", !!cfg.pixelCursor && matchMedia("(hover:hover) and (pointer:fine)").matches);
}
window.NBFX = { refresh() { cfg = readPrefs(); apply(); }, tick, click };
apply();
})();
