/* NB_GITHUB_PAGES_V1 — fait fonctionner l'interface No Bueno AI hébergée sur GitHub Pages avec l'API sur le serveur Oracle.
   • les appels /api/nb/… et /api/ai/… vont vers window.NB_API ;
   • aucune donnée n'est stockée ici : seul le jeton de session (envoyé dans « Authorization ») est gardé dans le localStorage ;
   • images, vidéos et téléchargements protégés sont récupérés avec ce jeton puis affichés (blob). */
(() => {
    const API = String(window.NB_API || "").replace(/\/+$/, "");
    if (!API) return;
    const KEY = "nb_session_v1";
    const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { return {}; } };
    const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch {} };
    const b64u = (s) => btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const unb64u = (s) => atob(s.replace(/-/g, "+").replace(/_/g, "/"));
    const token = () => { const c = load(); return Object.keys(c).length ? "nbs1." + b64u(JSON.stringify(c)) : null; };
    const isApi = (u) => typeof u === "string" && /^\/api\/(nb|ai)\//.test(u);

    function absorb(res) {
        const h = res.headers.get("X-NB-Cookies");
        if (!h) return;
        try {
            const rec = JSON.parse(unb64u(h)), cur = load();
            for (const k of Object.keys(rec)) { if (rec[k]) cur[k] = rec[k]; else delete cur[k]; }
            save(cur);
        } catch {}
    }

    const rawFetch = window.fetch.bind(window);
    window.fetch = async (input, init) => {
        if (!isApi(input)) return rawFetch(input, init);
        const opts = Object.assign({}, init || {});
        const headers = new Headers(opts.headers || {});
        const t = token();
        if (t) headers.set("Authorization", "Bearer " + t);
        opts.headers = headers; opts.credentials = "omit"; opts.mode = "cors";
        const res = await rawFetch(API + input, opts);
        absorb(res);
        return res;
    };

    // images / vidéos / audio protégés : <img src="/api/ai/images/…"> → blob
    const blobs = new Map();
    function blobFor(path) {
        if (!blobs.has(path)) {
            const p = window.fetch(path).then((r) => { if (!r.ok) throw new Error("HTTP " + r.status); return r.blob(); }).then((b) => URL.createObjectURL(b));
            blobs.set(path, p); p.catch(() => blobs.delete(path));
        }
        return blobs.get(path);
    }
    function fixMedia(el) {
        const src = el.getAttribute && el.getAttribute("src");
        if (!src || !isApi(src) || el.dataset.nbBlob) return;
        el.dataset.nbBlob = "1";
        blobFor(src).then((u) => { el.setAttribute("src", u); if (el.load && el.tagName !== "IMG") try { el.load(); } catch {} }).catch(() => { delete el.dataset.nbBlob; });
    }
    const MEDIA = "img[src],video[src],audio[src],source[src]";
    function scan(node) {
        if (node.nodeType !== 1) return;
        if (node.matches && node.matches(MEDIA)) fixMedia(node);
        if (node.querySelectorAll) node.querySelectorAll(MEDIA).forEach(fixMedia);
    }
    new MutationObserver((muts) => {
        for (const m of muts) {
            if (m.type === "attributes") fixMedia(m.target);
            else m.addedNodes.forEach(scan);
        }
    }).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });

    // téléchargements protégés (<a href="/api/…/download">)
    document.addEventListener("click", async (e) => {
        const a = e.target.closest && e.target.closest("a[href]");
        const href = a && a.getAttribute("href");
        if (!a || !isApi(href) || a.hasAttribute("data-nb-direct")) return;
        e.preventDefault();
        try {
            const r = await window.fetch(href);
            if (!r.ok) throw new Error("HTTP " + r.status);
            const cd = r.headers.get("Content-Disposition") || "";
            const m = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(cd);
            const name = m ? decodeURIComponent(m[1]) : decodeURIComponent(href.split("?")[0].split("/").filter(Boolean).slice(-2, -1)[0] || "fichier");
            const u = URL.createObjectURL(await r.blob());
            const dl = document.createElement("a"); dl.href = u; dl.download = name; document.body.appendChild(dl); dl.click(); dl.remove();
            setTimeout(() => URL.revokeObjectURL(u), 60000);
        } catch { alert("Téléchargement impossible. Reconnecte-toi puis réessaie."); }
    }, true);
})();
