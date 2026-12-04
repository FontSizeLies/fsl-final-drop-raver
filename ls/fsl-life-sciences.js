/* <fsl-life-sciences> — Life Sciences grid + study view for Font Size Lies.
   Page code sets two attributes:
     items  JSON array of Portfolio items (pharma === true), already sorted by pharmaOrder
     slug   the study to open (empty = grid)
   Links use ?s=<slug> on the same page, so the whole section sits behind one page password. */
(() => {
  if (customElements.get('fsl-life-sciences')) return;

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = (u, w) => {
    if (!u) return '';
    if (/^wix:image:\/\/v1\//.test(u)) u = 'https://static.wixstatic.com/media/' + u.split('/')[3];
    if (w && /static\.wixstatic\.com\/media\/[^/]+$/.test(u)) {
      const id = u.split('/media/')[1];
      return u + '/v1/fit/w_' + w + ',h_' + (w * 3) + ',q_85,enc_auto/' + id;
    }
    return u;
  };
  const FEAT = [
    ['feature1', 'feature1Callout', 'feature1Description', 'f1Backimage', 'gallery'],
    ['feature2', 'feature2Callout', 'feature2Description', 'f1Backimage1', 'gallery1'],
    ['feature3', 'feature2Callout1', 'feature2Description1', 'f1Backimage11', 'gallery11'],
    ['feature4', 'feature2Callout11', 'feature2Description11', 'f1Backimage111', 'gallery111'],
    ['feature5', 'feature2Callout111', 'feature2Description111', 'f1Backimage1111', 'gallery1111'],
  ];

  const CSS = `
  :host{display:block;background:#0b0b0c;color:#f2f1ee;font-family:'Poppins','Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}
  *{box-sizing:border-box}
  a{color:inherit}
  .wrap{max-width:1280px;margin:0 auto;padding:0 clamp(20px,4vw,56px)}
  .eyebrow{font-size:12px;letter-spacing:.18em;text-transform:uppercase;opacity:.6}
  .credit{font-size:14px;opacity:.75;margin-top:10px}
  /* grid */
  .gh{padding:clamp(56px,9vw,120px) 0 36px}
  .gh h1{font-size:clamp(40px,7vw,96px);line-height:.95;margin:12px 0 0;font-weight:700;letter-spacing:-.02em}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,520px),1fr));gap:22px;padding-bottom:96px}
  .card{position:relative;display:block;text-decoration:none;border-radius:6px;overflow:hidden;background:#17171a;aspect-ratio:16/10}
  .card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .6s ease,opacity .3s}
  .card:hover img{transform:scale(1.04)}
  .card .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(0,0,0,.82))}
  .card .meta{position:absolute;left:24px;right:24px;bottom:22px}
  .card h2{margin:6px 0 6px;font-size:clamp(22px,2.4vw,30px);font-weight:700}
  .card p{margin:0;font-size:15px;opacity:.85}
  /* study */
  .back{display:inline-block;margin:28px 0 0;font-size:13px;letter-spacing:.12em;text-transform:uppercase;text-decoration:none;opacity:.7}
  .back:hover{opacity:1}
  .hero{position:relative;margin-top:18px;border-radius:6px;overflow:hidden;aspect-ratio:21/9;background:#17171a}
  .hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .hero .shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 40%,rgba(0,0,0,.75))}
  .hero h1{position:absolute;left:clamp(20px,3vw,40px);bottom:clamp(16px,3vw,36px);margin:0;font-size:clamp(32px,5.5vw,76px);font-weight:700;letter-spacing:-.02em;line-height:1}
  .intro{display:grid;grid-template-columns:1.1fr 1fr;gap:clamp(24px,5vw,80px);padding:56px 0 24px}
  .intro h2{font-size:clamp(26px,3.2vw,44px);line-height:1.1;margin:10px 0 0;font-weight:700}
  .intro .call{font-size:19px;line-height:1.5;margin:0 0 18px}
  .intro .body p{font-size:16px;line-height:1.7;opacity:.85;margin:0 0 14px}
  .facts{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
  .tag{font-size:12px;border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:6px 12px}
  .stats{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:36px 0;border-top:1px solid rgba(255,255,255,.12);border-bottom:1px solid rgba(255,255,255,.12);margin:24px 0 8px}
  .stat b{display:block;font-size:clamp(26px,3.4vw,46px);line-height:1.05;font-weight:700}
  .stat span{display:block;margin-top:8px;font-size:14px;line-height:1.5;opacity:.75}
  .two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(24px,5vw,80px);padding:48px 0}
  .two h3{font-size:22px;margin:8px 0 12px}
  .two p{font-size:16px;line-height:1.7;opacity:.85;margin:0}
  .feat{padding:40px 0}
  .fh{position:relative;border-radius:6px;overflow:hidden;aspect-ratio:21/8;background:#17171a}
  .fh img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .ft{display:grid;grid-template-columns:auto 1fr 1.4fr;gap:clamp(16px,3vw,48px);align-items:start;padding:26px 0 18px}
  .num{font-size:13px;opacity:.55;padding-top:8px}
  .ft h3{margin:0;font-size:clamp(22px,2.4vw,32px);font-weight:700;line-height:1.15}
  .ft p{margin:0;font-size:16px;line-height:1.7;opacity:.85}
  .gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));gap:14px}
  .gal button{all:unset;cursor:zoom-in;display:block;border-radius:4px;overflow:hidden;background:#17171a;aspect-ratio:16/10}
  .gal img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s}
  .gal button:hover img{transform:scale(1.03)}
  .vids{display:grid;gap:14px;margin-bottom:14px}
  .vids.wide{grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr))}
  .vids.tall{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))}
  .vid{position:relative;border-radius:4px;overflow:hidden;background:#000}
  .wide .vid{aspect-ratio:16/9}.tall .vid{aspect-ratio:9/16}
  .vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .press{padding:24px 0 8px}
  .press ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:10px}
  .press a{font-size:15px;opacity:.85}
  .credits{padding:28px 0;font-size:14px;line-height:1.7;opacity:.7;border-top:1px solid rgba(255,255,255,.12)}
  .pn{display:grid;grid-template-columns:1fr 1fr;gap:22px;padding:24px 0 96px}
  .pn a{display:block;text-decoration:none;padding:22px;border:1px solid rgba(255,255,255,.15);border-radius:6px}
  .pn a:hover{border-color:rgba(255,255,255,.45)}
  .pn .r{text-align:right}
  .pn b{display:block;font-size:20px;margin-top:6px}
  .lb{position:fixed;inset:0;background:rgba(0,0,0,.92);display:none;align-items:center;justify-content:center;z-index:9999;cursor:zoom-out}
  .lb.on{display:flex}
  .lb img{max-width:94vw;max-height:92vh;object-fit:contain}
  @media (max-width:800px){.intro,.two,.ft{grid-template-columns:1fr}.stats{grid-template-columns:1fr}.pn{grid-template-columns:1fr}.pn .r{text-align:left}.hero{aspect-ratio:4/3}.fh{aspect-ratio:16/9}}
  `;

  class FslLifeSciences extends HTMLElement {
    static get observedAttributes() { return ['items', 'slug', 'base']; }
    constructor() { super(); this.attachShadow({ mode: 'open' }); this.items = []; }
    attributeChangedCallback(n, o, v) {
      if (n === 'items') { try { this.items = JSON.parse(v || '[]'); } catch (e) { this.items = []; } }
      this.render();
    }
    connectedCallback() { this.render(); }
    href(slug) { const b = this.getAttribute('base') || location.pathname; return slug ? b + '?s=' + encodeURIComponent(slug) : b; }
    render() {
      const slug = (this.getAttribute('slug') || '').trim();
      const it = slug && this.items.find((x) => x.pharmaSlug === slug);
      this.shadowRoot.innerHTML = '<style>' + CSS + '</style>' + (it ? this.study(it) : this.grid()) + '<div class="lb"><img alt=""></div>';
      const lb = this.shadowRoot.querySelector('.lb');
      this.shadowRoot.querySelectorAll('.gal button').forEach((b) => b.addEventListener('click', () => { lb.querySelector('img').src = b.dataset.full; lb.classList.add('on'); }));
      lb.addEventListener('click', () => lb.classList.remove('on'));
      // In-page navigation: render at once, then tell page code so the URL (?s=) follows.
      this.shadowRoot.querySelectorAll('a[data-slug]').forEach((a) => a.addEventListener('click', (e) => {
        e.preventDefault();
        const s = a.getAttribute('data-slug') || '';
        this.setAttribute('slug', s);
        this.dispatchEvent(new CustomEvent('navigate', { detail: { slug: s }, bubbles: true, composed: true }));
      }));
      if (it) { try { window.scrollTo(0, 0); } catch (e) {} }
    }
    grid() {
      if (!this.items.length) return '<div class="wrap gh"><div class="eyebrow">Life Sciences</div></div>';
      const cards = this.items.map((x) => `
        <a class="card" data-slug="${esc(x.pharmaSlug)}" href="${esc(this.href(x.pharmaSlug))}" target="_top">
          <img src="${esc(img(x.listBackground || x.heroHeaderImage, 1100))}" alt="${esc(x.title)}" loading="lazy">
          <div class="shade"></div>
          <div class="meta"><div class="eyebrow">${esc(x.industries || '')}</div><h2>${esc(x.title)}</h2><p>${esc(x.h1Headline || '')}</p></div>
        </a>`).join('');
      return `<div class="wrap"><header class="gh"><div class="eyebrow">Font Size Lies</div><h1>Life Sciences</h1>
        <p class="credit">Work by JP Spanbauer, Creative Director. Shown on Font Size Lies.</p></header>
        <div class="grid">${cards}</div></div>`;
    }
    videos(list) {
      if (!list || !list.length) return '';
      const tall = list.every((v) => v.tall);
      return `<div class="vids ${tall ? 'tall' : 'wide'}">` + list.map((v) =>
        `<div class="vid"><iframe src="https://player.vimeo.com/video/${esc(v.id)}?title=0&byline=0&portrait=0&dnt=1" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy" title="${esc(v.title || 'Video')}"></iframe></div>`).join('') + '</div>';
    }
    study(x) {
      const i = this.items.indexOf(x), n = this.items.length;
      const prev = this.items[(i - 1 + n) % n], next = this.items[(i + 1) % n];
      const vids = x.pharmaVideos || {};
      const tags = ['whatWeDid1', 'whatWeDid11', 'whatWeDid111', 'whatWeDid1111', 'whatWeDid11111'].map((k) => x[k]).filter(Boolean);
      const stats = [[x.newField1, x.result1Text], [x.result2Number, x.result2Text], [x.result3Number, x.result3Text]].filter((s) => s[0]);
      let k = 0;
      const feats = FEAT.map((f) => {
        if (!x[f[0]] || !x[f[1]]) return '';
        k++;
        const gal = (x[f[4]] || []).map((g) => (typeof g === 'string' ? g : g && g.src)).filter(Boolean);
        return `<section class="feat">
          ${x[f[3]] ? `<div class="fh"><img src="${esc(img(x[f[3]], 1600))}" alt="" loading="lazy"></div>` : ''}
          <div class="ft"><div class="num">0${k}</div><h3>${esc(x[f[1]])}</h3><p>${esc(x[f[2]] || '')}</p></div>
          ${this.videos(vids[String(k)])}
          ${gal.length ? `<div class="gal">${gal.map((g) => `<button data-full="${esc(img(g, 2000))}"><img src="${esc(img(g, 900))}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
        </section>`;
      }).join('');
      const press = (x.pharmaPress || []).length ? `<section class="press"><div class="eyebrow">Press</div><ul>${x.pharmaPress.map((p) => `<li><a href="${esc(p[1])}" target="_blank" rel="noopener">${esc(p[0])}</a></li>`).join('')}</ul></section>` : '';
      return `<div class="wrap">
        <a class="back" data-slug="" href="${esc(this.href(''))}" target="_top">← Life Sciences</a>
        <div class="hero"><img src="${esc(img(x.heroHeaderImage || x.listBackground, 2000))}" alt=""><div class="shade"></div><h1>${esc(x.title)}</h1></div>
        <div class="intro">
          <div><div class="eyebrow">${esc(x.clientName || '')} · ${esc(x.industries || '')}</div><h2>${esc(x.h1Headline || '')}</h2>
            <div class="facts">${tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>
          <div><p class="call">${esc(x.overviewCallOut || '')}</p><div class="body">${x.newField11 || ''}</div></div>
        </div>
        ${stats.length ? `<div class="stats">${stats.map((s) => `<div class="stat"><b>${esc(s[0])}</b><span>${esc(s[1] || '')}</span></div>`).join('')}</div>` : ''}
        <div class="two"><div><div class="eyebrow">The challenge</div><p style="margin-top:12px">${esc(x.newField12 || '')}</p></div>
          <div><div class="eyebrow">Concept to completion</div><p style="margin-top:12px">${esc(x.newField121 || '')}</p></div></div>
        ${feats}
        ${press}
        ${x.pharmaCredits ? `<div class="credits">${esc(x.pharmaCredits)}</div>` : ''}
        ${n > 1 ? `<nav class="pn"><a data-slug="${esc(prev.pharmaSlug)}" href="${esc(this.href(prev.pharmaSlug))}" target="_top"><span class="eyebrow">Previous</span><b>${esc(prev.title)}</b></a>
          <a class="r" data-slug="${esc(next.pharmaSlug)}" href="${esc(this.href(next.pharmaSlug))}" target="_top"><span class="eyebrow">Next</span><b>${esc(next.title)}</b></a></nav>` : ''}
      </div>`;
    }
  }
  customElements.define('fsl-life-sciences', FslLifeSciences);
})();
