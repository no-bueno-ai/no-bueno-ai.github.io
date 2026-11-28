/* NB_SITE_V3 — Réviser avec No Bueno AI : cours (photos, PDF, fiches), fiche de révision, flashcards, mini-jeux, discussion.
   Même direction artistique que nb.css (éditorial, filets 1px, accent terracotta). */
"use strict";
(() => {
const { api, md, esc, toast, confirmBox, busy, chatUI, emptyState, streamInto, applyQuota, setCrumb, PAGES, ic, kicker, pxi, tileArt, $, $$ } = window.NB;
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const SUBJECTS = ["Maths", "Français", "Histoire-Géo", "SVT", "Physique-Chimie", "Anglais", "Espagnol", "Philosophie", "SES", "Informatique", "Droit", "Médecine", "Autre"];
const GAMES = [
    { id: "quiz", ic: "help", no: "I", title: "Quiz", desc: "Dix questions à choix multiples, de la plus simple à la plus difficile." },
    { id: "vraifaux", ic: "check", no: "II", title: "Vrai ou faux", desc: "Douze affirmations. Enchaîne les bonnes réponses pour faire une série." },
    { id: "association", ic: "link", no: "III", title: "Associations", desc: "Relie chaque notion à sa définition, sans te tromper." },
    { id: "trous", ic: "pen", no: "IV", title: "Texte à trous", desc: "Retrouve le mot clé qui manque dans chaque phrase du cours." },
];

const CSS = `
.rv{flex:1;display:flex;min-height:0;height:calc(100vh - var(--top));height:calc(100dvh - var(--top) - var(--sat));height:calc(var(--vh,100dvh) - var(--top) - var(--sat))}
.rv-side{width:260px;border-right:1px solid var(--line);display:flex;flex-direction:column;background:var(--paper);flex:none}
.rv-side .hd{padding:14px;border-bottom:1px solid var(--line)}
.rv-list{flex:1;overflow:auto}
.rv-item{display:block;padding:12px 14px;border-bottom:1px solid var(--line);border-left:2px solid transparent;color:var(--ink2)}
.rv-item:hover{background:var(--hover);color:var(--ink)}
.rv-item.on{border-left-color:var(--accent);background:var(--sand);color:var(--ink)}
.rv-item b{display:block;font-family:var(--serif);font-weight:400;font-size:19px;letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.rv-item span{font-family:var(--px);font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.rv-main{flex:1;overflow:auto;min-width:0}
.rv-wrap{max-width:920px;margin:0 auto;padding:40px 36px 70px}
.rv-intro{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:40px;align-items:end;padding-bottom:28px;border-bottom:1px solid var(--ink);margin-bottom:30px}
.rv-intro h1{font-family:var(--serif);font-weight:400;font-size:56px;letter-spacing:-.035em;line-height:.95;margin:12px 0 14px}
.rv-intro p{color:var(--ink2);margin:0}
.rv-art{aspect-ratio:4/3;display:grid;place-items:center;--s:8px}
.rv-art svg{max-width:80%;height:auto}
@media(max-width:900px){.rv-art{aspect-ratio:16/8}.rv-art svg{max-width:60%}}
.drop{border:2px dashed var(--ink);padding:36px 20px;text-align:center;background:#fff;cursor:pointer;transition:background-color .15s}
.drop:hover,.drop.over{background:var(--sand)}
.drop b{display:block;font-family:var(--serif);font-weight:400;font-size:28px;letter-spacing:-.02em;margin:0 0 4px}
.drop span{color:var(--muted);font-size:13px}
.fl{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0}
.fl .chip button{border:0;background:none;cursor:pointer;color:var(--muted)}
.subj{display:flex;gap:6px;flex-wrap:wrap}
.subj button{border:1px solid var(--line2);background:transparent;padding:5px 11px;font-size:13px;cursor:pointer;color:var(--ink2);border-radius:2px}
.subj button:hover{border-color:var(--ink);color:var(--ink)}
.subj button.on{background:var(--ink);color:var(--paper);border-color:var(--ink)}
.rv-head{display:flex;align-items:flex-end;gap:14px;padding-bottom:18px}
.rv-head h1{font-family:var(--serif);font-weight:400;font-size:52px;letter-spacing:-.03em;line-height:1;margin:8px 0 0}
.rv-head .meta{font-size:12px;color:var(--muted);margin-top:10px}
.rv-tabs{display:flex;gap:28px;border-bottom:1px solid var(--ink);margin-bottom:28px;overflow-x:auto}
.rv-tab{display:inline-flex;align-items:center;gap:8px;border:0;background:none;padding:12px 0;font-size:14px;color:var(--muted);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;white-space:nowrap}
.rv-tab:hover{color:var(--ink)}
.rv-tab.on{color:var(--ink);font-weight:600;border-bottom-color:var(--accent)}
.cta{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:24px;align-items:end;padding:30px 0;border-bottom:1px solid var(--line)}
.cta h3{font-family:var(--serif);font-weight:400;font-size:38px;letter-spacing:-.025em;margin:8px 0 8px;line-height:1}
.cta p{color:var(--ink2);margin:0;max-width:520px}
.fiche{background:#fff;border:1px solid var(--line);padding:40px 48px}
.fiche.md h1{font-size:44px;letter-spacing:-.03em;line-height:1;margin-bottom:18px}
.fiche.md h2{font-size:26px;border-top:1px solid var(--ink);padding-top:14px;margin-top:28px}
.tb-row{display:flex;gap:8px;justify-content:flex-end;margin-bottom:14px;flex-wrap:wrap}
.fc-stage{perspective:1400px;max-width:580px;margin:0 auto}
.fc{position:relative;height:320px;cursor:pointer;transform-style:preserve-3d;transition:transform .45s ease}
.fc.flip{transform:rotateY(180deg)}
.fc-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;flex-direction:column;justify-content:center;padding:36px 40px;border:1px solid var(--ink)}
.fc-front{background:var(--ink);color:var(--paper);font-family:var(--serif);font-size:30px;line-height:1.12;letter-spacing:-.02em}
.fc-back{background:#fff;transform:rotateY(180deg);font-size:17px;line-height:1.55}
.fc-flip{position:absolute;right:16px;bottom:14px;display:inline-flex;align-items:center;gap:6px;font-family:var(--px);font-size:12px;letter-spacing:.08em;text-transform:uppercase;opacity:.75}
.fc-flip svg.i{width:15px;height:15px}
.fc:hover .fc-flip{opacity:1}
.fc-face small{position:absolute;top:18px;left:22px;font-family:var(--sans);font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;opacity:.6}
.fc-nav{display:flex;align-items:center;justify-content:center;gap:12px;margin-top:20px;flex-wrap:wrap}
.fc-count{font-family:var(--px);font-size:20px;min-width:80px;text-align:center}
.fc-know{display:flex;gap:10px;justify-content:center;margin-top:12px}
.games{border-top:1px solid var(--ink)}
.game-row{display:grid;grid-template-columns:44px minmax(0,1fr) auto 24px;gap:20px;align-items:center;width:100%;padding:22px 0;border:0;border-bottom:1px solid var(--line);background:none;cursor:pointer;text-align:left;color:var(--ink)}
.game-row .no{width:44px;height:44px;color:var(--ink)}
.game-row:hover .no{background:var(--tint)}
.game-row b{display:block;font-family:var(--serif);font-weight:400;font-size:32px;letter-spacing:-.025em;line-height:1}
.game-row span.d{display:block;font-size:14px;color:var(--ink2);margin-top:6px}
.game-row .arr{font-family:var(--px);font-size:22px}
.game-row:hover b,.game-row:hover .arr{color:var(--accent)}
.gm{max-width:660px;margin:0 auto}
.gm-top{display:flex;align-items:center;gap:14px;margin-bottom:22px}
.gm-top .bar{flex:1;margin:0}
.gm-top .n{font-family:var(--px);font-size:14px;letter-spacing:.08em;color:var(--muted);white-space:nowrap}
.gm-score{font-family:var(--px);font-weight:600;font-size:20px;white-space:nowrap}
.gm-q{font-family:var(--serif);font-size:34px;line-height:1.1;letter-spacing:-.02em;margin:0 0 22px}
.gm-choices{border-top:1px solid var(--line)}
.gm-choice{display:flex;align-items:center;gap:14px;width:100%;padding:15px 4px;border:0;border-bottom:1px solid var(--line);background:none;cursor:pointer;font-size:15px;text-align:left;color:var(--ink);transition:background-color .12s,color .12s}
.gm-choice:hover:not(:disabled){background:var(--sand)}
.gm-choice .lt{width:26px;height:26px;border:1px solid var(--line2);display:grid;place-items:center;font-size:12px;font-weight:600;flex:none}
.gm-choice.good{background:var(--ink);color:var(--paper)}
.gm-choice.good .lt{border-color:var(--paper)}
.gm-choice.bad{background:var(--accent);color:#fff}
.gm-choice.bad .lt{border-color:#fff}
.gm-choice:disabled{cursor:default}
.gm-exp{margin-top:16px;padding:12px 0 12px 16px;border-left:2px solid var(--accent);font-size:14px;color:var(--ink2)}
.gm-next{display:flex;justify-content:flex-end;margin-top:18px}
.vf-card{border:1px solid var(--ink);padding:44px 32px;font-family:var(--serif);font-size:32px;line-height:1.15;letter-spacing:-.02em;background:#fff;min-height:200px;display:grid;place-items:center;text-align:center}
.vf-card.good{background:var(--ink);color:var(--paper)}
.vf-card.bad{background:var(--accent);border-color:var(--accent);color:#fff}
.vf-card .v{display:block;font-family:var(--sans);font-size:12px;letter-spacing:.14em;text-transform:uppercase;margin-bottom:12px;opacity:.85}
.vf-btns{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
.vf-btns .btn{height:54px;font-size:16px}
.vf-streak{text-align:center;margin-top:12px;font-size:13px;color:var(--accent);min-height:18px}
.as-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.as-col{display:flex;flex-direction:column;gap:8px}
.as-it{padding:13px 14px;border:1px solid var(--line2);background:#fff;cursor:pointer;font-size:14px;text-align:left;min-height:54px;transition:background-color .12s,border-color .12s,opacity .3s;color:var(--ink)}
.as-it:hover:not(:disabled){border-color:var(--ink)}
.as-it.sel{border-color:var(--ink);background:var(--sand)}
.as-it.done{background:var(--ink);border-color:var(--ink);color:var(--paper);opacity:.35;cursor:default}
.as-it.miss{border-color:var(--accent);color:var(--accent)}
.tr-text{font-family:var(--serif);font-size:30px;line-height:1.3;letter-spacing:-.015em;margin:0 0 24px}
.tr-blank{display:inline-block;min-width:120px;border-bottom:2px solid var(--ink);text-align:center;padding:0 6px;font-style:italic}
.tr-blank.good{color:var(--ink)}
.tr-blank.bad{color:var(--accent);border-color:var(--accent)}
.result{padding:40px 0;border-top:1px solid var(--ink)}
.result .score{font-family:var(--px);font-weight:600;font-size:88px;letter-spacing:-.04em;line-height:1}
.result .score small{font-size:36px;color:var(--muted)}
.result h2{font-family:var(--serif);font-weight:400;font-style:italic;font-size:34px;margin:8px 0 6px}
.result p{color:var(--ink2);margin:0 0 24px}
.result .btns{display:flex;gap:10px;flex-wrap:wrap}
.src{white-space:pre-wrap;font-size:14px;line-height:1.7;background:#fff;border:1px solid var(--line);padding:22px;max-height:60vh;overflow:auto}
.gen-wait{padding:60px 0;border-bottom:1px solid var(--line)}
.gen-wait b{display:block;font-family:var(--serif);font-weight:400;font-size:32px;letter-spacing:-.02em;margin:8px 0 6px}
.gen-wait .bar{max-width:320px;margin-top:16px}
.gen-wait .bar i{width:30%;animation:slide 1.4s ease-in-out infinite}
@keyframes slide{0%{transform:translateX(-100%)}100%{transform:translateX(340%)}}
.rv-mobile{display:none}
.rv-tabs{scrollbar-width:none}.rv-tabs::-webkit-scrollbar{display:none}
@media(max-width:900px){.rv-head{flex-wrap:wrap}.rv-head .btn .lbl{display:none}.game-row{grid-template-columns:44px minmax(0,1fr) 20px}.game-row .chip{display:none}.vf-card{font-size:26px;padding:30px 20px}.rv-side{display:none}.rv-side.open{display:flex;position:fixed;z-index:35;top:var(--top);bottom:0;left:0;border-right:1px solid var(--ink)}.rv-mobile{display:inline-flex}.rv-intro{grid-template-columns:1fr}.rv-intro h1,.rv-head h1{font-size:40px}.as-it{font-size:13px;padding:10px}.fc{height:270px}.fc-front{font-size:24px}.rv-wrap{padding:22px 16px 60px}.fiche{padding:24px 20px}.gm-q,.tr-text{font-size:26px}.cta{grid-template-columns:1fr}}
`;
function injectCss() { if (!document.getElementById("rv-css")) { const s = document.createElement("style"); s.id = "rv-css"; s.textContent = CSS; document.head.appendChild(s); } }

PAGES.reviser = async (view, args) => {
    injectCss();
    document.title = "Réviser · No Bueno AI";
    setCrumb("Outils", "Réviser");
    view.innerHTML = `<div class="rv"><aside class="rv-side"><div class="hd"><button class="btn block sm primary" data-new>${ic("plus")}Nouveau cours</button></div><div class="rv-list" data-list></div></aside><main class="rv-main"><div class="rv-wrap" data-main></div></main></div>`;
    const main = $("[data-main]", view);
    async function loadList(activeId) {
        let courses = [];
        try { courses = (await api("/api/nb/revise/courses")).courses; } catch {}
        $("[data-list]", view).innerHTML = courses.length ? courses.map((c) => `<a class="rv-item${c.id === activeId ? " on" : ""}" href="#/reviser/${c.id}"><b>${esc(c.title)}</b><span>${esc(c.subject || "Cours")} · ${new Date(c.updatedAt).toLocaleDateString("fr-FR")}</span></a>`).join("") : `<div class="conv-empty">Tes cours apparaîtront ici.</div>`;
    }
    $("[data-new]", view).onclick = () => { location.hash = "#/reviser"; };
    view.addEventListener("click", (e) => { if (e.target.closest("[data-side]")) $(".rv-side", view).classList.toggle("open"); else if (e.target.closest(".rv-item")) $(".rv-side", view).classList.remove("open"); });
    await loadList(args[0]);
    if (args[0]) await showCourse(main, args[0], args[1] || "fiche", () => loadList(args[0]));
    else showNew(main, (c) => { location.hash = `#/reviser/${c.id}`; });
};

function showNew(main, onCreated) {
    let files = [], subject = "";
    main.innerHTML = `
      <button class="btn sm ghost rv-mobile" data-side style="margin-bottom:10px">${ic("menu")}Mes cours</button>
      <div class="rv-intro"><div>${kicker("Outil 01 · Réviser")}<h1>Donne-moi ton cours. Je m'occupe du reste.</h1><p>Photos (même manuscrites), PDF, documents ou texte collé. No Bueno AI le lit, puis en tire une fiche de révision, des flashcards, des mini-jeux, ou en discute avec toi.</p></div><div class="blk tint rv-art">${pxi("book", 14)}</div></div>
      <div data-msg></div>
      <div class="drop" data-drop tabindex="0" role="button"><b>Dépose tes photos ou documents ici</b><span>ou clique pour choisir · photos, PDF, Word, PowerPoint, texte · 8 fichiers au maximum, 15 Mo chacun</span></div>
      <input type="file" multiple hidden data-file accept="image/*,.pdf,.txt,.md,.docx,.odt,.pptx,.odp,.rtf">
      <div class="fl" data-fl></div>
      <label class="field" style="margin-top:22px"><span>Ou colle le texte de ton cours</span><textarea class="textarea" data-text rows="6" placeholder="Colle ici ton cours, tes notes ou ta fiche…"></textarea></label>
      <div class="grid2" style="gap:16px"><label class="field"><span>Titre (facultatif)</span><input class="input" data-title maxlength="80" placeholder="Ex. : La photosynthèse"></label>
      <div class="field"><span style="display:block;font-size:12px;font-weight:600;color:var(--ink2);margin-bottom:6px">Matière</span><div class="subj" data-subj>${SUBJECTS.map((s) => `<button type="button">${s}</button>`).join("")}</div></div></div>
      <div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;margin-top:6px"><button class="btn primary" data-go style="height:48px;padding:0 26px">Analyser mon cours</button><span style="font-size:12px;color:var(--muted);max-width:420px">La lecture est gratuite (une photo difficile à lire peut coûter 1 crédit). Chaque fiche, jeu ou réponse coûte 2 crédits.</span></div>`;
    const drop = $("[data-drop]", main), input = $("[data-file]", main);
    const drawFiles = () => { $("[data-fl]", main).innerHTML = files.map((f, i) => `<span class="chip">${esc(f.name.slice(0, 34))}<button data-rm="${i}" aria-label="Retirer">×</button></span>`).join(""); };
    const addFiles = (list) => { for (const f of list) { if (files.length >= 8) { toast("8 fichiers au maximum."); break; } if (f.size > 15 * 1024 * 1024) { toast(`${f.name} dépasse 15 Mo.`, "err"); continue; } files.push(f); } drawFiles(); };
    drop.onclick = () => input.click();
    drop.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") input.click(); };
    input.onchange = () => { addFiles(input.files); input.value = ""; };
    drop.ondragover = (e) => { e.preventDefault(); drop.classList.add("over"); };
    drop.ondragleave = () => drop.classList.remove("over");
    drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove("over"); addFiles(e.dataTransfer.files); };
    $("[data-fl]", main).onclick = (e) => { const b = e.target.closest("[data-rm]"); if (b) { files.splice(+b.dataset.rm, 1); drawFiles(); } };
    $("[data-subj]", main).onclick = (e) => { const b = e.target.closest("button"); if (!b) return; subject = subject === b.textContent ? "" : b.textContent; $$("[data-subj] button", main).forEach((x) => x.classList.toggle("on", x.textContent === subject)); };
    $("[data-go]", main).onclick = async (e) => {
        const text = $("[data-text]", main).value.trim();
        if (!files.length && text.length < 30) { $("[data-msg]", main).innerHTML = `<div class="msg err">Ajoute au moins une photo, un document, ou colle ton cours (30 caractères minimum).</div>`; return; }
        const form = new FormData();
        form.append("title", $("[data-title]", main).value); form.append("subject", subject); form.append("text", text);
        for (const f of files) form.append("files", f, f.name);
        busy(e.target, true, files.length ? " Lecture de tes documents…" : " Analyse…");
        $("[data-msg]", main).innerHTML = "";
        try {
            const d = await api("/api/nb/revise/courses", { form });
            toast("Cours enregistré");
            onCreated(d.course);
        } catch (er) {
            busy(e.target, false);
            $("[data-msg]", main).innerHTML = `<div class="msg err">${esc(er.message)}${er.data && er.data.sources ? `<br><small>${er.data.sources.map((s) => `${esc(s.name)} : ${esc(s.kind)}`).join(" · ")}</small>` : ""}</div>`;
        }
    };
}

async function showCourse(main, id, tab, refreshList) {
    main.innerHTML = `<div class="gen-wait">${kicker("Réviser")}<b>Chargement du cours…</b></div>`;
    let c;
    try { c = (await api(`/api/nb/revise/courses/${id}`)).course; } catch (e) { main.innerHTML = `<div class="msg err">${esc(e.message)}</div>`; return; }
    setCrumb("Réviser", c.title);
    const TABS = [["fiche", "Fiche", "file"], ["flashcards", "Flashcards", "card"], ["jeux", "Mini-jeux", "game"], ["discuter", "Discuter", "chat"], ["cours", "Mon cours", "book"]];
    main.innerHTML = `
      <button class="btn sm ghost rv-mobile" data-side style="margin-bottom:10px">${ic("menu")}Mes cours</button>
      <div class="rv-head"><div style="flex:1;min-width:0">${kicker(c.subject || "Cours")}<h1>${esc(c.title)}</h1><div class="meta">${c.sources.length} source${c.sources.length > 1 ? "s" : ""} · ${c.chars.toLocaleString("fr-FR")} caractères · créé le ${new Date(c.createdAt).toLocaleDateString("fr-FR")}</div></div><button class="btn sm danger" data-del title="Supprimer ce cours">${ic("trash")}<span class="lbl">Supprimer</span></button></div>
      <div class="rv-tabs">${TABS.map(([k, l, i]) => `<button class="rv-tab${k === tab ? " on" : ""}" data-tab="${k}">${ic(i)}${l}</button>`).join("")}</div>
      <div data-body></div>`;
    const body = $("[data-body]", main);
    $$("[data-tab]", main).forEach((b) => b.onclick = () => { $$("[data-tab]", main).forEach((x) => x.classList.toggle("on", x === b)); history.replaceState(null, "", `#/reviser/${id}/${b.dataset.tab}`); render(b.dataset.tab); });
    $("[data-del]", main).onclick = async () => {
        if (!(await confirmBox("Supprimer ce cours ?", "Le cours, sa fiche, ses flashcards, ses jeux et la discussion seront supprimés.", "Supprimer"))) return;
        await api(`/api/nb/revise/courses/${id}`, { method: "DELETE" });
        toast("Cours supprimé");
        location.hash = "#/reviser";
    };
    async function generate(kind) {
        const prev = body.innerHTML;
        body.innerHTML = `<div class="gen-wait">${kicker("Nemotron 3.5 Super VL")}<b>No Bueno AI prépare ${kind === "fiche" ? "ta fiche de révision" : kind === "flashcards" ? "tes flashcards" : "ton mini-jeu"}…</b><span style="color:var(--muted);font-size:14px">En général 20 à 60 secondes.</span><div class="bar"><i></i></div></div>`;
        try {
            const d = await api(`/api/nb/revise/courses/${id}/generate`, { body: { kind } });
            applyQuota(d.quota);
            if (kind === "fiche") c.fiche = d.data; else if (kind === "flashcards") c.flashcards = d.data; else { c.games = c.games || {}; c.games[kind] = d.data; }
            refreshList && refreshList();
            return true;
        } catch (e) { body.innerHTML = prev; toast(e.message, "err"); return false; }
    }
    function cta(kick, title, text, label, onClick) {
        body.innerHTML = `<div class="cta"><div>${kicker(kick)}<h3>${title}</h3><p>${text}</p></div><button class="btn primary" data-cta style="height:48px">${label} · 2 crédits</button></div>`;
        $("[data-cta]", body).onclick = onClick;
    }
    function render(t) {
        if (t === "fiche") {
            if (!c.fiche) return cta("Fiche de révision", "L'essentiel, sur une page.", "Notions clés, définitions, formules et dates, un encadré « à retenir absolument » et trois astuces pour mémoriser.", "Créer ma fiche", async () => { if (await generate("fiche")) render("fiche"); });
            body.innerHTML = `<div class="tb-row"><button class="btn sm ghost" data-print>${ic("print")}Imprimer</button><button class="btn sm ghost" data-copy2>Copier</button><button class="btn sm" data-regen>${ic("redo")}Régénérer · 2 crédits</button></div><article class="fiche md">${md(c.fiche)}</article>`;
            $("[data-regen]", body).onclick = async () => { if (await generate("fiche")) render("fiche"); };
            $("[data-copy2]", body).onclick = () => window.NB.copyText(c.fiche);
            $("[data-print]", body).onclick = () => { const w = window.open("", "_blank"); if (!w) return; w.document.write(`<!doctype html><meta charset="utf-8"><title>${esc(c.title)}</title><link rel="stylesheet" href="/nb/nb.css"><body style="padding:40px;max-width:760px;margin:auto" class="md">${md(c.fiche)}<script>setTimeout(()=>print(),400)<\/script>`); w.document.close(); };
            return;
        }
        if (t === "flashcards") {
            if (!c.flashcards) return cta("Flashcards", "Retourne, réponds, recommence.", "Quinze à vingt-cinq cartes question / réponse qui couvrent tout ton cours.", "Créer mes flashcards", async () => { if (await generate("flashcards")) render("flashcards"); });
            return flashcards(body, c.flashcards.cards, async () => { if (await generate("flashcards")) render("flashcards"); });
        }
        if (t === "jeux") return gamesMenu(body, c, generate);
        if (t === "discuter") return discuss(body, c);
        if (t === "cours") {
            body.innerHTML = `<div class="tb-row"><button class="btn sm" data-add>${ic("plus")}Ajouter des documents</button><input type="file" multiple hidden data-addf accept="image/*,.pdf,.txt,.md,.docx,.odt,.pptx,.odp,.rtf"></div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">${c.sources.map((s) => `<span class="chip" title="${esc(s.kind)}">${esc(s.name)} · ${esc(s.kind)}</span>`).join("")}</div>
              <div class="src">${esc(c.text)}</div>`;
            const inp = $("[data-addf]", body);
            $("[data-add]", body).onclick = () => inp.click();
            inp.onchange = async () => {
                const form = new FormData(); for (const f of inp.files) form.append("files", f, f.name);
                const b = $("[data-add]", body); busy(b, true, " Lecture…");
                try { await api(`/api/nb/revise/courses/${id}/add`, { form }); toast("Documents ajoutés au cours"); showCourse(main, id, "cours", refreshList); }
                catch (e) { busy(b, false); toast(e.message, "err"); }
            };
        }
    }
    render(tab);
}

// ---------------------------------------------------------------- flashcards
function flashcards(body, cards, regen) {
    let order = cards.map((_, i) => i), pos = 0;
    const known = new Set(), review = new Set();
    body.innerHTML = `<div class="tb-row"><button class="btn sm ghost" data-shuf>${ic("shuffle")}Mélanger</button><button class="btn sm" data-regen>${ic("redo")}Nouvelles cartes · 2 crédits</button></div>
      <div class="fc-stage"><div class="fc" data-card tabindex="0" aria-label="Carte : cliquer pour retourner"><div class="fc-face fc-front"><small>Question</small><div data-f></div><span class="fc-flip">${ic("redo")}Retourner</span></div><div class="fc-face fc-back"><small>Réponse</small><div data-b></div><span class="fc-flip">${ic("redo")}Retourner</span></div></div></div>
      <div class="fc-nav"><button class="btn sm" data-prev aria-label="Carte précédente">←</button><span class="fc-count" data-n></span><button class="btn sm" data-next aria-label="Carte suivante">→</button></div>
      <div class="fc-know"><button class="btn sm ghost" data-rev>À revoir</button><button class="btn sm ink" data-ok>Je savais</button></div>
      <p style="text-align:center;color:var(--muted);font-size:13px;margin-top:14px" data-stats></p>`;
    const card = $("[data-card]", body);
    const draw = () => {
        const cd = cards[order[pos]];
        const wasFlipped = card.classList.contains("flip");
        card.classList.remove("flip");
        setTimeout(() => { $("[data-f]", body).textContent = cd.front; $("[data-b]", body).textContent = cd.back; }, wasFlipped ? 220 : 0);
        $("[data-n]", body).textContent = `${pos + 1} / ${order.length}`;
        $("[data-stats]", body).textContent = `${known.size} sue${known.size > 1 ? "s" : ""} · ${review.size} à revoir · clique sur la carte (ou Espace) pour la retourner`;
    };
    const flip = () => card.classList.toggle("flip");
    card.onclick = flip;
    const next = () => { pos = (pos + 1) % order.length; draw(); };
    const prev = () => { pos = (pos - 1 + order.length) % order.length; draw(); };
    $("[data-next]", body).onclick = next;
    $("[data-prev]", body).onclick = prev;
    $("[data-ok]", body).onclick = () => { known.add(order[pos]); review.delete(order[pos]); next(); };
    $("[data-rev]", body).onclick = () => { review.add(order[pos]); known.delete(order[pos]); next(); };
    $("[data-shuf]", body).onclick = () => { order = shuffle(order); pos = 0; draw(); };
    $("[data-regen]", body).onclick = regen;
    const onKey = (e) => {
        if (!document.body.contains(card)) return document.removeEventListener("keydown", onKey);
        if (/INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
        if (e.key === " ") { e.preventDefault(); flip(); } else if (e.key === "ArrowRight") next(); else if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    draw();
}

// ---------------------------------------------------------------- mini-jeux
function gamesMenu(body, c, generate) {
    const games = c.games || {};
    body.innerHTML = `<p style="color:var(--ink2);margin:0 0 18px;max-width:600px">Choisis un jeu : No Bueno AI le crée à partir de ton cours (2 crédits). Une fois créé, tu peux y rejouer gratuitement autant de fois que tu veux.</p>
      <div class="games">${GAMES.map((g) => `<button class="game-row" data-g="${g.id}"><span class="no tile">${ic(g.ic)}</span><span><b>${g.title}</b><span class="d">${g.desc}</span></span><span class="chip${games[g.id] ? " dark" : ""}">${games[g.id] ? "Jouer" : "Créer · 2 crédits"}</span><span class="arr">&gt;</span></button>`).join("")}</div>`;
    $$("[data-g]", body).forEach((b) => b.onclick = async () => {
        const id = b.dataset.g;
        if (!(c.games || {})[id]) { if (!(await generate(id))) return; }
        play(id);
    });
    function play(id) {
        const data = (c.games || {})[id];
        const back = () => gamesMenu(body, c, generate);
        const again = async () => { if (await generate(id)) play(id); else back(); };
        body.innerHTML = `<div class="tb-row" style="justify-content:space-between"><button class="btn sm ghost" data-back>${ic("left")}Mini-jeux</button>${kicker(GAMES.find((g) => g.id === id).title)}</div><div class="gm" data-gm></div>`;
        $("[data-back]", body).onclick = back;
        const opts = { gm: $("[data-gm]", body), replay: () => play(id), fresh: again, back };
        if (id === "quiz") quiz(data.questions, opts);
        else if (id === "vraifaux") vraiFaux(data.items, opts);
        else if (id === "association") association(data.pairs, opts);
        else if (id === "trous") trous(data.items, opts);
    }
}
function topBar(i, n, score) {
    return `<div class="gm-top"><span class="n">${String(i).padStart(2, "0")} / ${String(n).padStart(2, "0")}</span><div class="bar"><i style="width:${Math.round((i - 1) / n * 100)}%"></i></div><span class="gm-score" data-sc>${score} pt${score > 1 ? "s" : ""}</span></div>`;
}
const setScore = (gm, s) => { const el = $("[data-sc]", gm); if (el) el.textContent = `${s} pt${s > 1 ? "s" : ""}`; };
function result({ gm, replay, fresh, back }, score, total, extra) {
    const pct = total ? score / total : 0;
    const title = pct >= 0.9 ? "Excellent." : pct >= 0.7 ? "Très bien." : pct >= 0.5 ? "Pas mal." : "Continue de réviser.";
    gm.innerHTML = `<div class="result">${kicker("Résultat")}<div class="score">${score}<small> / ${total}</small></div><h2>${title}</h2><p>${extra ? esc(extra) : `${Math.round(pct * 100)} % de bonnes réponses.`}</p><div class="btns"><button class="btn primary" data-r>Rejouer</button><button class="btn" data-f>Nouvelles questions · 2 crédits</button><button class="btn ghost" data-b>Autres jeux</button></div></div>`;
    $("[data-r]", gm).onclick = replay; $("[data-f]", gm).onclick = fresh; $("[data-b]", gm).onclick = back;
}
function quiz(questions, o) {
    const qs = shuffle(questions).map((q) => { const idx = shuffle(q.choices.map((_, i) => i)); return { q: q.q, choices: idx.map((i) => q.choices[i]), answer: idx.indexOf(q.answer), explain: q.explain }; });
    let i = 0, score = 0;
    const step = () => {
        if (i >= qs.length) return result(o, score, qs.length);
        const q = qs[i];
        o.gm.innerHTML = `${topBar(i + 1, qs.length, score)}<p class="gm-q">${esc(q.q)}</p><div class="gm-choices">${q.choices.map((ch, k) => `<button class="gm-choice" data-k="${k}"><span class="lt">${"ABCDE"[k]}</span>${esc(ch)}</button>`).join("")}</div><div data-after></div>`;
        $$("[data-k]", o.gm).forEach((b) => b.onclick = () => {
            const k = +b.dataset.k, ok = k === q.answer;
            if (ok) score++;
            $$("[data-k]", o.gm).forEach((x) => { x.disabled = true; if (+x.dataset.k === q.answer) x.classList.add("good"); });
            if (!ok) b.classList.add("bad");
            setScore(o.gm, score);
            $("[data-after]", o.gm).innerHTML = `${q.explain ? `<div class="gm-exp"><b>${ok ? "Juste." : "Raté."}</b> ${esc(q.explain)}</div>` : ""}<div class="gm-next"><button class="btn primary" data-n>${i + 1 < qs.length ? "Question suivante →" : "Voir mon score"}</button></div>`;
            $("[data-n]", o.gm).onclick = () => { i++; step(); };
            $("[data-n]", o.gm).focus();
        });
    };
    step();
}
function vraiFaux(items, o) {
    const list = shuffle(items);
    let i = 0, score = 0, streak = 0, best = 0;
    const step = () => {
        if (i >= list.length) return result(o, score, list.length, `Meilleure série : ${best} bonne${best > 1 ? "s" : ""} réponse${best > 1 ? "s" : ""} d'affilée.`);
        const it = list[i];
        o.gm.innerHTML = `${topBar(i + 1, list.length, score)}<div class="vf-card" data-card><div>${esc(it.s)}</div></div><div class="vf-btns"><button class="btn" data-v="1">Vrai</button><button class="btn" data-v="0">Faux</button></div><div class="vf-streak">${streak >= 2 ? `Série de ${streak}` : ""}</div><div data-after></div>`;
        $$("[data-v]", o.gm).forEach((b) => b.onclick = () => {
            const ok = (b.dataset.v === "1") === it.v;
            if (ok) { score++; streak++; best = Math.max(best, streak); } else streak = 0;
            $$("[data-v]", o.gm).forEach((x) => x.disabled = true);
            const card = $("[data-card]", o.gm);
            card.classList.add(ok ? "good" : "bad");
            card.innerHTML = `<div><span class="v">${ok ? "Bonne réponse" : "Raté"} · c'était ${it.v ? "vrai" : "faux"}</span>${esc(it.s)}</div>`;
            setScore(o.gm, score);
            $("[data-after]", o.gm).innerHTML = `${it.explain ? `<div class="gm-exp">${esc(it.explain)}</div>` : ""}<div class="gm-next"><button class="btn primary" data-n>${i + 1 < list.length ? "Suivant →" : "Voir mon score"}</button></div>`;
            $("[data-n]", o.gm).onclick = () => { i++; step(); };
            $("[data-n]", o.gm).focus();
        });
    };
    step();
}
function association(pairs, o) {
    const left = shuffle(pairs.map((p, i) => ({ i, t: p.a }))), right = shuffle(pairs.map((p, i) => ({ i, t: p.b })));
    let sel = null, found = 0, errors = 0;
    const t0 = Date.now();
    o.gm.innerHTML = `<div class="gm-top"><span class="n">Relie chaque notion</span><div class="bar"><i data-p style="width:0"></i></div><span class="gm-score" data-sc2>0 erreur</span></div><div class="as-grid"><div class="as-col">${left.map((x) => `<button class="as-it" data-side="a" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div><div class="as-col">${right.map((x) => `<button class="as-it" data-side="b" data-i="${x.i}">${esc(x.t)}</button>`).join("")}</div></div>`;
    o.gm.onclick = (e) => {
        const b = e.target.closest(".as-it");
        if (!b || b.classList.contains("done")) return;
        if (!sel || sel.dataset.side === b.dataset.side) { $$(".as-it.sel", o.gm).forEach((x) => x.classList.remove("sel")); sel = b; b.classList.add("sel"); return; }
        if (sel.dataset.i === b.dataset.i) {
            [sel, b].forEach((x) => { x.classList.remove("sel"); x.classList.add("done"); x.disabled = true; });
            found++;
        } else {
            errors++;
            [sel, b].forEach((x) => { x.classList.remove("sel"); x.classList.add("miss"); setTimeout(() => x.classList.remove("miss"), 500); });
        }
        sel = null;
        $("[data-sc2]", o.gm).textContent = `${errors} erreur${errors > 1 ? "s" : ""}`;
        $("[data-p]", o.gm).style.width = Math.round(found / pairs.length * 100) + "%";
        if (found === pairs.length) {
            const secs = Math.round((Date.now() - t0) / 1000);
            o.gm.onclick = null;
            setTimeout(() => result(o, Math.max(0, pairs.length - errors), pairs.length, `${errors} erreur${errors > 1 ? "s" : ""} en ${secs} secondes.`), 450);
        }
    };
}
function trous(items, o) {
    const list = shuffle(items);
    let i = 0, score = 0;
    const step = () => {
        if (i >= list.length) return result(o, score, list.length);
        const it = list[i];
        const choices = shuffle([it.answer, ...it.wrong]);
        const cut = it.text.indexOf("___");
        o.gm.innerHTML = `${topBar(i + 1, list.length, score)}<p class="tr-text">${esc(it.text.slice(0, cut))}<span class="tr-blank" data-blank>?</span>${esc(it.text.slice(cut + 3))}</p><div class="gm-choices">${choices.map((ch, k) => `<button class="gm-choice" data-c="${esc(ch)}"><span class="lt">${"ABCD"[k]}</span>${esc(ch)}</button>`).join("")}</div><div data-after></div>`;
        $$("[data-c]", o.gm).forEach((b) => b.onclick = () => {
            const ok = b.dataset.c === it.answer;
            if (ok) score++;
            const blank = $("[data-blank]", o.gm);
            blank.textContent = it.answer; blank.classList.add(ok ? "good" : "bad");
            $$("[data-c]", o.gm).forEach((x) => { x.disabled = true; if (x.dataset.c === it.answer) x.classList.add("good"); });
            if (!ok) b.classList.add("bad");
            setScore(o.gm, score);
            $("[data-after]", o.gm).innerHTML = `<div class="gm-next"><button class="btn primary" data-n>${i + 1 < list.length ? "Phrase suivante →" : "Voir mon score"}</button></div>`;
            $("[data-n]", o.gm).onclick = () => { i++; step(); };
            $("[data-n]", o.gm).focus();
        });
    };
    step();
}

// ---------------------------------------------------------------- discussion autour du cours
function discuss(body, c) {
    body.innerHTML = `<div style="display:flex;flex-direction:column;height:calc(100vh - var(--top) - 260px);min-height:440px;border:1px solid var(--line);background:var(--paper)"><div style="display:flex;justify-content:space-between;align-items:center;padding:8px 14px;border-bottom:1px solid var(--line)">${kicker("Discussion sur ton cours")}<button class="btn sm ghost" data-clear>${ic("erase")}Effacer</button></div><div data-chat style="flex:1;display:flex;flex-direction:column;min-height:0"></div></div>`;
    const ui = chatUI($("[data-chat]", body), {
        placeholder: "Pose une question sur ton cours…",
        note: "Nemotron 3.5 Super VL · 2 crédits par réponse · l'IA s'appuie sur ton cours.",
        onSend: async (text, files, { add, signal }) => {
            add("user", text);
            const bubble = add("assistant", "", { streaming: true });
            try {
                const res = await fetch(`/api/nb/revise/courses/${c.id}/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content: text }), signal, credentials: "same-origin" });
                if (!res.ok) { const d = await res.json().catch(() => ({})); if (d.quota) applyQuota(d.quota); throw new Error(d.error || "Erreur"); }
                await streamInto(res, bubble, "Révision");
                c.chat = c.chat || []; c.chat.push({ role: "user", content: text }, { role: "assistant", content: bubble.text });
            } catch (e) { if (e.name === "AbortError") bubble.done("arrêté"); else bubble.error(e.message); }
        },
    });
    const empty = () => ui.setEmpty(emptyState({ art: "chat", kick: "Discussion", title: "Discute de ton cours", text: "Demande une explication, un exemple, un résumé, ou fais-toi interroger.", sugg: ["Explique-moi la notion la plus difficile", "Interroge-moi avec trois questions", "Résume le cours en cinq points", "Donne-moi un exemple concret"] }));
    if (c.chat && c.chat.length) { for (const m of c.chat) ui.add(m.role, m.content); ui.toBottom(true); } else empty();
    $("[data-clear]", body).onclick = async () => { await api(`/api/nb/revise/courses/${c.id}/chat/clear`, { method: "POST" }); c.chat = []; ui.clear(); empty(); };
}
})();
