/* <fsl-tag-pile> — Font Size Lies physics pile of service tags, for Wix Studio custom elements.
 * Drag and throw the pills; tap one (or a few) to select. The page shows the matching work in a
 * native repeater — this element only reports the selection.
 *
 * Attributes:
 *   tags      JSON array: [{"name":"Branding","count":12,"color":"#F2F34A"}, …]  (color optional)
 *             or a plain comma list "Branding, Packaging, UX/UI"
 *   selected  comma list of selected tag names (two-way: set it to preselect, read it back from events)
 *   hint      small label left of the Shake button (default "<n> services \u00b7 drag \u00b7 tap")
 *   shake     Shake button label (default "Shake"); "none" hides the bar
 *   theme     "dark" (default, white-on-black controls) or "light"
 *   gravity   default 1.1
 * Events (Velo: $w('#tagPile').on('change', e => e.detail.selected)):
 *   change    detail = { selected: string[], tag: string, on: boolean }
 *   src       URL of a work-data.json ({tags, entries}). When set, the pile loads its own tags AND deals the
 *             matching <fsl-tall-card>s under itself — no page code needed. Requires fsl-tall-card.js on the page
 *             (loaded automatically from the same folder).
 *   pile-height  pile height when `src` is used. Default: as tall as the tags need (never more than 62vh), so the
 *             pile and the first row of dealt cards share one screen
 *   columns   results columns on desktop (default 4; up to two more are added when that lets the first row fit)
 * Methods: shake(), clear()
 * Fills its box: give it a height in the Studio editor (≈ 60vh works well).
 */
(() => {
  if (customElements.get("fsl-tag-pile")) return;
  const PALETTE = ["#F2F34A", "#2ECC71", "#FF7A2F", "#7F8CFF", "#FF8FC8", "#FF5A5F", "#9FD3FF", "#B57CFF", "#5EE6C8", "#FDD741"];
  const MATTER = "https://cdnjs.cloudflare.com/ajax/libs/matter-js/0.19.0/matter.min.js";
  const NE = '<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 8 8 2M3 2h5v5"/></svg>';
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let matterP = null;
  // On a page that has a module loader (AMD / CommonJS) the library registers there and leaves no global:
  // run the file with a module shim instead.
  const viaModule = async () => {
    const t = await (await fetch(MATTER)).text(); const m = { exports: {} };
    new Function("module", "exports", "define", t).call(window, m, m.exports, undefined);
    const M = m.exports && m.exports.Engine ? m.exports : window.Matter;
    if (!M || !M.Engine) throw new Error("Matter did not load");
    return M;
  };
  const loadMatter = () => window.Matter && window.Matter.Engine ? Promise.resolve(window.Matter) : (matterP ||= new Promise((ok, no) => {
    const s = document.createElement("script"); s.src = MATTER;
    s.onload = () => (window.Matter && window.Matter.Engine ? ok(window.Matter) : viaModule().then(ok, no));
    s.onerror = () => viaModule().then(ok, no);
    document.head.appendChild(s);
    setTimeout(() => no(new Error("Matter timed out")), 8000);
  }).catch((e) => { matterP = null; throw e; }));
  if (!document.querySelector("link[data-fsl-poppins]")) {
    const l = document.createElement("link"); l.rel = "stylesheet"; l.dataset.fslPoppins = "";
    l.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap"; document.head.appendChild(l);
  }

  const CARD = "https://site-jpspanbauer-040b.wix-site-host.com/ce/fsl-tall-card.js";
  const EMPTY = "Choose a tag above to deal corresponding work cards below.";
  const CSS = `
:host{display:flex;flex-direction:column;position:relative;width:100%;height:100%;min-height:320px;font-family:Poppins,system-ui,sans-serif;--fg:#eee;--line:rgba(255,255,255,.14);--muted:#8a8a8a}
:host([theme=light]){--fg:#111;--line:rgba(0,0,0,.14);--muted:#6b6b6b}
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding-bottom:12px}
.label{font-size:11px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.pill{display:inline-flex;align-items:center;gap:8px;font:500 12px/1 Poppins,system-ui,sans-serif;letter-spacing:.04em;color:var(--fg);background:none;
  border:1px solid currentColor;border-radius:999px;padding:9px 14px;cursor:pointer;transition:background .25s,color .25s}
.pill:hover{background:var(--fg);color:${"#000"}}
:host([theme=light]) .pill:hover{color:#fff}
.pile{position:relative;flex:1;min-height:0;overflow:hidden;border-bottom:1px solid var(--line);touch-action:pan-y;user-select:none;-webkit-user-select:none}
.tag{position:absolute;left:0;top:0;display:inline-flex;align-items:center;gap:.55em;white-space:nowrap;border:0;border-radius:999px;background:var(--c);color:#0a0a0a;
  font-family:Poppins,system-ui,sans-serif;font-weight:600;letter-spacing:-.01em;line-height:1;padding:.62em 1em .62em 1.05em;cursor:pointer;touch-action:none;will-change:transform;
  box-shadow:inset 0 -2px 0 rgba(0,0,0,.12);transition:box-shadow .25s,background .25s,color .25s}
.tag small{font-size:.62em;font-weight:500;opacity:.7}
.tag.on{background:#fff;color:#000;box-shadow:0 0 0 3px var(--c),0 10px 24px rgba(0,0,0,.35)}
:host([theme=light]) .tag.on{background:#000;color:#fff}
.tag:focus-visible{outline:3px solid var(--fg);outline-offset:2px}
.pile.static{display:flex;flex-wrap:wrap;align-content:flex-start;gap:10px;padding:24px 0 36px;overflow:auto}
.pile.static .tag{position:static;transform:rotate(var(--r,0deg))}
:host([data-full]){height:auto;min-height:0}
.res{padding-top:4px}
.empty{padding:22px 0 8px;color:var(--muted);font-size:15px}
.rh{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;padding:16px 0 18px}
.chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.x{display:inline-flex;align-items:center;gap:6px;font:600 12px/1 Poppins,system-ui,sans-serif;border:0;border-radius:999px;padding:7px 10px;background:var(--c);color:#000;cursor:pointer}
.grid{display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));gap:clamp(20px,2.4vw,36px) clamp(12px,1.6vw,22px)}
.cw{aspect-ratio:9/15.5}
.deal h3{margin:12px 0 0;font:600 clamp(16px,1.25vw,19px)/1.2 Poppins,system-ui,sans-serif;color:var(--fg)}
.deal .sub{font-size:12px;color:var(--muted);margin-top:3px}
.tg{display:flex;flex-wrap:wrap;gap:5px;margin-top:9px}
.tg span{font-size:11px;padding:5px 9px;border:1px solid var(--line);border-radius:999px;color:var(--fg);opacity:.8}
@keyframes dealIn{from{opacity:0;transform:translateY(28px) rotate(var(--dr,2deg)) scale(.96)}to{opacity:1;transform:none}}
.deal{animation:dealIn .65s cubic-bezier(.2,.7,.1,1) both;animation-delay:calc(var(--i,0) * 55ms)}
@media (prefers-reduced-motion:reduce){.deal{animation:none}}
`;

  class FslTagPile extends HTMLElement {
    static get observedAttributes() { return ["tags", "selected", "hint", "shake", "theme", "gravity", "src", "pile-height", "columns", "hide"]; }
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      this.sel = new Set();
      this._q = false;
      this._build = 0;
    }
    connectedCallback() {
      this._ro = new ResizeObserver(() => { const w = this._pile?.clientWidth, h = this._pile?.clientHeight; if (this._waitSize && w >= 50 && h >= 50) { this._waitSize = false; this._schedule(); return; } if (this._dims && (Math.abs(w - this._dims[0]) > 40 || Math.abs(h - this._dims[1]) > 40)) this._schedule(); });
      this._ro.observe(this);
      this._schedule();
    }
    disconnectedCallback() { this._stop(); this._ro?.disconnect(); }
    attributeChangedCallback(n, o, v) {
      if (o === v) return;
      if (n === "selected") { if (String(v || "") === this.selected.join(", ")) return; this.sel = new Set(String(v || "").split(",").map((s) => s.trim()).filter(Boolean)); this._sync(); return; }
      // hide = comma-separated study slugs left out of the results and the tag counts (set by the page once the CMS has answered)
      if (n === "hide") { this._recount(); if (this.sel.size) this._results(); return; }
      this._schedule();
    }
    get _entries() {
      const off = new Set(String(this.getAttribute("hide") || "").split(",").map((x) => x.trim()).filter(Boolean));
      return ((this._data || {}).entries || []).filter((e) => !off.has(e.slug));
    }
    _recount() {
      if (!this._data) return;
      const list = this._entries;
      this.shadowRoot.querySelectorAll("button.tag[data-tag]").forEach((b) => {
        const n = list.filter((e) => (e.tags || []).includes(b.dataset.tag)).length, s = b.querySelector("small");
        if (s && n) s.textContent = n;
      });
    }
    async _load() {
      const src = this.getAttribute("src");
      if (!src) { this._data = null; return; }
      if (this._src === src && this._data) return;
      try {
        const r = await fetch(src, { cache: "no-cache" }); const d = await r.json();
        this._src = src; this._data = { tags: d.tags || [], entries: (d.entries || []).map((e) => (e.slug === "framew3rk" ? { ...e, name: "Framew3rk" } : e)) };
        if (!customElements.get("fsl-tall-card") && !document.querySelector("script[data-fsl-card]")) {
          const s = document.createElement("script"); s.dataset.fslCard = ""; s.src = CARD; document.head.appendChild(s);
        }
      } catch (e) { console.warn("[fsl-tag-pile] could not load", src, e); this._data = null; }
    }
    _results() {
      const box = this.shadowRoot.querySelector(".res"); if (!box || !this._data) return;
      if (!this.sel.size) { box.innerHTML = `<div class="empty">${esc(EMPTY)}</div>`; return; }
      const rank = { Featured: 0, Recent: 1, All: 2 };
      const list = this._entries.filter((e) => (e.tags || []).some((t) => this.sel.has(t)))
        .sort((a, b) => (rank[a.place] ?? 2) - (rank[b.place] ?? 2) || a.order - b.order);
      const col = (n) => (this.tags.find((t) => t.name === n) || {}).color;
      const sub = (e) => [e.client && e.client.toLowerCase() !== String(e.name).toLowerCase() ? e.client : "", e.industry].filter(Boolean).join(" \u00b7 ");
      box.innerHTML = `<div class="rh"><div class="chips">${[...this.sel].map((n) => `<button class="x" style="--c:${esc(col(n))}" data-x="${esc(n)}" aria-label="Remove ${esc(n)}">${esc(n)} \u00d7</button>`).join("")}
          <span class="label">${list.length} project${list.length === 1 ? "" : "s"}</span></div><button class="pill clr">Clear</button></div>
        <div class="grid">${list.map((e, i) => `<div class="deal" style="--i:${i % 12};--dr:${(i % 2 ? -1 : 1) * 1.5}deg">
          <div class="cw"><fsl-tall-card name="${esc(e.name)}" tint="${esc(e.tint)}" ink="${esc(e.ink)}" photo="${esc(e.photo || e.cutBg || "")}" cutout="${esc(e.cutout || "")}" logo="${esc(e.logo || "")}"
            ${e.href ? `href="${esc(e.href)}" target="_top"` : ""}></fsl-tall-card></div>
          <h3>${esc(e.name)}</h3><div class="sub">${esc(sub(e))}</div>
          <div class="tg">${(e.tags || []).slice(0, 3).map((t) => `<span>${esc(t)}</span>`).join("")}</div></div>`).join("")}</div>`;
      box.querySelectorAll("[data-x]").forEach((b) => b.addEventListener("click", () => this._toggle(b.dataset.x)));
      box.querySelector(".clr").addEventListener("click", () => this.clear());
      this._fit();
    }
    // Height taken at the top of the window by a fixed or sticky site header
    _top() {
      const h = document.querySelector("header");
      if (!h) return 0;
      for (let el = h, i = 0; el && i < 3; el = el.parentElement, i++) {
        const pos = getComputedStyle(el).position;
        if (pos === "fixed" || pos === "sticky") return Math.max(0, Math.min(h.getBoundingClientRect().height, innerHeight * 0.3));
      }
      return 0;
    }
    // Results columns: start from `columns` (3 on tablets, 2 on phones). While the first row of cards would not fit
    // on screen under the pile, add a column: up to two more on desktop, one on tablets, none on phones.
    _fit() {
      const res = this.shadowRoot.querySelector(".res"), pile = this._pile; if (!res || !pile) return;
      const W = this.clientWidth; if (W < 50) return;
      const base = W < 600 ? 2 : W < 1000 ? 3 : (+this.getAttribute("columns") || 4);
      const gap = Math.min(22, Math.max(12, innerWidth * 0.016));
      const bar = this.shadowRoot.querySelector(".bar"), rh = res.querySelector(".rh");
      const room = innerHeight - this._top() - 12 - (bar ? bar.offsetHeight : 0) - pile.offsetHeight - (rh ? rh.offsetHeight + 4 : 0) - 10;
      const extra = W < 600 ? 0 : W < 1000 ? 1 : 2;
      let cols = base;
      while (cols < base + extra && ((W - gap * (cols - 1)) / cols) * 15.5 / 9 > room) cols++;
      res.style.setProperty("--cols", cols);
    }
    // After a tap: bring the pile and the first row of cards onto one screen
    _reveal() {
      const first = this.shadowRoot.querySelector(".grid .cw"); if (!first) return;
      const top = this._top() + 12, r = this.getBoundingClientRect(), f = first.getBoundingClientRect();
      if (r.top >= top - 2 && f.bottom <= innerHeight) return; // both already on screen
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: Math.max(0, scrollY + r.top - top), behavior: calm ? "auto" : "smooth" });
    }
    _schedule() { if (this._q) return; this._q = true; requestAnimationFrame(() => { this._q = false; if (this.isConnected) this._render(); }); }
    get tags() {
      const left = this._data && this.getAttribute("hide") ? this._entries : null;
      const n = (t) => (left && left.filter((e) => (e.tags || []).includes(t.name)).length) || t.count || 1;
      if (this._data) return this._data.tags.map((t, i) => ({ name: t.name, count: n(t), color: t.color || PALETTE[i % PALETTE.length] }));
      const raw = this.getAttribute("tags") || "";
      let list = [];
      try { list = JSON.parse(raw); } catch { list = raw.split(",").map((n) => ({ name: n.trim() })).filter((t) => t.name); }
      if (!Array.isArray(list)) list = [];
      return list.map((t, i) => (typeof t === "string" ? { name: t } : t)).filter((t) => t && t.name)
        .map((t, i) => ({ name: String(t.name), count: +t.count || 1, color: t.color || PALETTE[i % PALETTE.length] }));
    }
    get selected() { return [...this.sel]; }
    clear() { this.sel.clear(); this._sync(); this._emit("", false); }
    shake() {
      if (!this._eng) {
        // static layout (reduced motion, no physics, or too small): reshuffle the tags instead
        const pile = this._pile; if (!pile) return;
        const els = [...pile.querySelectorAll(".tag")];
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        const first = new Map(els.map((el) => [el, el.getBoundingClientRect()]));
        for (let i = els.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [els[i], els[j]] = [els[j], els[i]]; }
        els.forEach((el) => { el.style.setProperty("--r", (Math.round(Math.random() * 12) - 6) + "deg"); pile.appendChild(el); });
        if (calm || !els[0].animate) return;
        els.forEach((el) => {
          const a = first.get(el), b = el.getBoundingClientRect();
          el.animate([{ translate: `${a.left - b.left}px ${a.top - b.top}px` }, { translate: "0 0" }], { duration: 420 + Math.random() * 180, easing: "cubic-bezier(.2,.8,.2,1.1)" });
        });
        return;
      }
      const { Body } = this._M;
      for (const b of this._bodies) Body.applyForce(b, b.position, { x: (Math.random() - 0.5) * 0.6 * b.mass, y: -(0.5 + Math.random() * 0.5) * b.mass });
    }
    _emit(tag, on) {
      const selected = this.selected;
      this.setAttribute("selected", selected.join(", "));
      const host = this.parentElement; // keep Studio's wrapper element in step, so its attribute sync keeps the selection
      if (host && host.localName === "wix-default-custom-element") host.setAttribute("selected", selected.join(", "));
      this.dispatchEvent(new CustomEvent("change", { detail: { selected, tag, on }, bubbles: true, composed: true }));
    }
    _toggle(name) { const on = !this.sel.has(name); on ? this.sel.add(name) : this.sel.delete(name); this._sync(); this._emit(name, on); if (on) requestAnimationFrame(() => this._reveal()); }
    _sync() { this._results(); this.shadowRoot.querySelectorAll(".tag").forEach((b) => { const on = this.sel.has(b.dataset.tag); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); }
    _stop() {
      cancelAnimationFrame(this._raf); this._raf = 0;
      if (this._runner) this._M.Runner.stop(this._runner);
      if (this._eng) this._M.Engine.clear(this._eng);
      this._runner = this._eng = null; this._bodies = []; this._io?.disconnect(); this._io = null;
    }
    async _render() {
      this._stop();
      const build = ++this._build;
      await this._load();
      if (build !== this._build) return;
      const full = !!this._data;
      this.toggleAttribute("data-full", full);
      const tags = this.tags, shakeLbl = this.getAttribute("shake") || "Shake";
      const hint = this.getAttribute("hint") || `${tags.length} services \u00b7 drag \u00b7 tap`;
      this.shadowRoot.innerHTML = `<style>${CSS}</style>
        ${shakeLbl === "none" ? "" : `<div class="bar" part="bar"><span class="label">${esc(hint)}</span><button class="pill" part="shake">${esc(shakeLbl)} ${NE}</button></div>`}
        <div class="pile" part="pile" role="group" aria-label="Service tags" style="${full ? `flex:none;height:${esc(this.getAttribute("pile-height") || "40vh")}` : ""}">${tags.map((t) =>
          `<button class="tag ${this.sel.has(t.name) ? "on" : ""}" style="--c:${esc(t.color)}" data-tag="${esc(t.name)}" aria-pressed="${this.sel.has(t.name)}">${esc(t.name)}<small>${t.count}</small></button>`).join("")}</div>${full ? `<div class="res" part="results" style="--cols:${esc(this.getAttribute("columns") || 4)}"></div>` : ""}`;
      if (full) this._results();
      const pile = this._pile = this.shadowRoot.querySelector(".pile");
      this.shadowRoot.querySelector(".pill")?.addEventListener("click", () => this.shake());
      const els = [...pile.querySelectorAll(".tag")];
      const small = this.clientWidth < 600;
      const maxC = Math.max(1, ...tags.map((t) => t.count));
      els.forEach((el, i) => {
        el.style.fontSize = (small ? 11 : 16) + Math.round(Math.log2(1 + tags[i].count) / Math.log2(1 + maxC || 2) * (small ? 7 : 22)) + "px";
        el.style.setProperty("--r", ((i * 37) % 13 - 6) + "deg");
      });
      const fallback = () => { if (pile.classList.contains("static")) return; pile.classList.add("static"); els.forEach((el) => { el.style.transform = ""; el.addEventListener("click", () => this._toggle(el.dataset.tag)); }); };
      if (!tags.length) return;
      // no pile-height given: make the pile as tall as its tags need, so the dealt cards start on the same screen.
      // A crowded pile on a short window gets slightly smaller pills first (never under 11px).
      if (full && !this.getAttribute("pile-height") && pile.clientWidth >= 50) {
        const Wp = pile.clientWidth;
        const measure = () => { let a = 0; els.forEach((el) => { a += el.offsetWidth * el.offsetHeight; }); return a / Wp / 0.6 + 24; };
        let need = measure();
        const target = Math.max(220, innerHeight * 0.42);
        if (need > target) {
          const k = Math.max(0.74, Math.sqrt(target / need));
          els.forEach((el) => { el.style.fontSize = Math.max(11, Math.round(parseFloat(el.style.fontSize) * k)) + "px"; });
          need = measure();
        }
        pile.style.height = Math.round(Math.min(innerHeight * 0.62, Math.max(170, need))) + "px";
      }
      if (full) this._fit();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { pile.style.height = "auto"; return fallback(); }
      let M; try { M = this._M = await loadMatter(); } catch (e) { console.warn("[fsl-tag-pile] physics unavailable", e); if (build === this._build) { pile.style.height = "auto"; fallback(); } return; }
      if (build !== this._build || !pile.isConnected) return;
      const Wd = pile.clientWidth, H = pile.clientHeight, T = 200;
      if (Wd < 50 || H < 50) {
        // rendered while hidden (e.g. a collapsed Wix section): lay out statically, then start the physics once it has a size
        fallback(); this._waitSize = true; // the ResizeObserver from connectedCallback re-renders once it has a size
        return;
      }
      this._dims = [Wd, H];
      try {
      const { Engine, Runner, Bodies, Composite, Body, Constraint, Events, Vector } = M;
      const eng = this._eng = Engine.create({ gravity: { x: 0, y: parseFloat(this.getAttribute("gravity") || "1.1") } });
      eng.positionIterations = 8;
      Composite.add(eng.world, [Bodies.rectangle(Wd / 2, H + T / 2, Wd * 3, T, { isStatic: true }), Bodies.rectangle(-T / 2, H / 2 - H, T, H * 4, { isStatic: true }), Bodies.rectangle(Wd + T / 2, H / 2 - H, T, H * 4, { isStatic: true })]);
      const bodies = this._bodies = els.map((el, i) => {
        const w = el.offsetWidth, h = el.offsetHeight;
        const b = Bodies.rectangle(Math.min(Wd - w / 2, Math.max(w / 2, 40 + Math.random() * (Wd - 80))), -80 - i * (small ? 34 : 46), w, h,
          { chamfer: { radius: h / 2 - 1 }, restitution: 0.25, friction: 0.5, frictionAir: 0.012, density: 0.0016, angle: (Math.random() - 0.5) * 1.2 });
        b.el = el; b.w = w; b.h = h; el.body = b; return b;
      });
      Composite.add(eng.world, bodies);
      const runner = this._runner = Runner.create(); Runner.run(runner, eng);
      const draw = () => { for (const b of bodies) b.el.style.transform = `translate(${b.position.x - b.w / 2}px,${b.position.y - b.h / 2}px) rotate(${b.angle}rad)`; this._raf = requestAnimationFrame(draw); };
      draw();
      let drag = null;
      const local = (e) => { const r = pile.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      els.forEach((el) => {
        el.addEventListener("pointerdown", (e) => {
          if (pile.classList.contains("static")) return;
          e.preventDefault(); el.setPointerCapture(e.pointerId);
          const p = local(e), b = el.body, off = Vector.rotate({ x: p.x - b.position.x, y: p.y - b.position.y }, -b.angle);
          drag = { el, c: Constraint.create({ pointA: p, bodyB: b, pointB: off, stiffness: 0.18, damping: 0.08, length: 0 }), x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
          Composite.add(eng.world, drag.c);
        });
        el.addEventListener("pointermove", (e) => { if (!drag || drag.el !== el) return; drag.c.pointA = local(e); drag.moved = Math.max(drag.moved, Math.hypot(e.clientX - drag.x, e.clientY - drag.y)); });
        const up = () => { if (!drag || drag.el !== el) return; Composite.remove(eng.world, drag.c); const tap = drag.moved < 6 && performance.now() - drag.t < 450; drag = null; if (tap && !pile.classList.contains("static")) this._toggle(el.dataset.tag); };
        el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
        el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this._toggle(el.dataset.tag); } });
      });
      Events.on(eng, "afterUpdate", () => { for (const b of bodies) if (b.position.y > H + 60 || b.position.x < -60 || b.position.x > Wd + 60) { Body.setPosition(b, { x: Wd / 2, y: -40 }); Body.setVelocity(b, { x: 0, y: 0 }); } });
      this._io = new IntersectionObserver(([en]) => { if (this._runner) this._runner.enabled = en.isIntersecting; }, { threshold: 0 });
      this._io.observe(pile);
      } catch (e) { console.warn("[fsl-tag-pile] physics failed, showing the tags as a list", e); this._stop(); pile.style.height = "auto"; fallback(); }
    }
  }
  customElements.define("fsl-tag-pile", FslTagPile);
  /* Wix Studio sometimes keeps the default tag name on custom elements — answer to it too. */
  /* ---- shared router for Studio's default tag (same block in every FSL custom element script) ----
     Studio's custom element "Tag name" field doesn't always save, so several elements on one page can all
     render as <wix-default-custom-element>. The first FSL script to load defines that tag as a router: it
     waits for the attributes page code sets, picks the matching FSL element, and renders it as a child,
     keeping attributes in sync. */
  (function fslRouter(selfTag) {
    const W = window;
    W.__fslDefaultTag = W.__fslDefaultTag || selfTag;
    if (customElements.get("wix-default-custom-element")) return;
    const SKIP = new Set(["id", "class", "style"]);
    const pick = (el) => {
      const has = (n) => el.hasAttribute(n);
      if (has("videos") || has("code")) return "fsl-cs-extras";
      if (has("side") || has("eyebrow")) return "fsl-split";
      if (has("tags") || has("pile-height") || has("gravity")) return "fsl-tag-pile";
      if (has("items") || has("layout")) return "fsl-gallery";
      return null;
    };
    class FslRouter extends HTMLElement {
      connectedCallback() {
        this.style.display = this.style.display || "block";
        if (!this._mo) {
          this._mo = new MutationObserver(() => this._sync());
          this._mo.observe(this, { attributes: true });
        }
        this._sync();
        // nothing decisive after a while: fall back to the first FSL element script loaded on this page
        clearTimeout(this._fb);
        this._fb = setTimeout(() => { if (!this._child) { this._fallback = true; this._mount(W.__fslDefaultTag); } }, 4000);
      }
      disconnectedCallback() { clearTimeout(this._fb); }
      _sync() {
        const t = pick(this);
        // a fallback mount gets replaced once page code sets attributes that name a different element
        if (this._child && t && this._fallback && this._child.localName !== t) { this._child.remove(); this._child = null; }
        if (!this._child) { if (t) { this._fallback = false; this._mount(t); } return; }
        for (const a of this.attributes) if (!SKIP.has(a.name) && this._child.getAttribute(a.name) !== a.value) this._child.setAttribute(a.name, a.value);
        for (const a of [...this._child.attributes]) if (!this.hasAttribute(a.name) && !SKIP.has(a.name) && a.name !== "selected" && a.name !== "data-full") this._child.removeAttribute(a.name);
      }
      _mount(tag) {
        if (this._child || !tag) return;
        const go = () => {
          if (this._child) return;
          const c = document.createElement(tag);
          c.style.display = "block"; c.style.width = "100%";
          for (const a of this.attributes) if (!SKIP.has(a.name)) c.setAttribute(a.name, a.value);
          this._child = c; this.appendChild(c);
        };
        if (customElements.get(tag)) go();
        else {
          // Studio loads only one script for all default-tag elements on a page: fetch the others here
          const src = "https://site-jpspanbauer-040b.wix-site-host.com/ce/" + tag + ".js";
          if (!document.querySelector('script[data-fsl-ce="' + tag + '"]')) {
            const sc = document.createElement("script"); sc.src = src; sc.async = true; sc.dataset.fslCe = tag; document.head.appendChild(sc);
          }
          customElements.whenDefined(tag).then(go);
        }
      }
    }
    customElements.define("wix-default-custom-element", FslRouter);
  })("fsl-tag-pile");
})();
