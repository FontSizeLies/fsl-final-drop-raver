/* Font Size Lies: all projects archive (custom element <fsl-archive>)
   The list comes from the Work collection in the CMS: the page code sends it in the "items" attribute.
   WORK below is only a backup, shown if the CMS can't be read.
   Each backup row: [name, what we did, field, year, Wix Media id, link] */
(function(){
if(customElements.get('fsl-archive'))return;
const WORK=[
["Redline", "Brand Identity, 3D, Game Design", "Events", "2026", "16f73c_a1022cb4f699474e8fdff516fd000fa7~mv2.jpg", "/work/redline"],
["Final Drop 2", "Character Design, Animation, Merch", "Events", "2026", "16f73c_8e300d45e0ba4a8688b557534f4315ec~mv2.jpg", "/work/final-drop-2"],
["Framew3rk", "Branding, Socials, Stage Design", "Events", "2026", "16f73c_07a1e19f4ff9403a9cd055f20c6a95f5~mv2.jpg", "/work/framew3rk"],
["Black Zombie", "Titles, Animation, Brand Design", "Film", "2026", "16f73c_dbcf5bdbdd6646d3a93954bbedd0f538~mv2.jpg", "/work/black-zombie"],
["Hot Wheels Tempo Fader", "Product Design, 3D Print", "Creative Disruptions", "2026", "", "/creativedisruptions/hot-wheels-tempo-fader"],
["Giraffe Typeface", "Type Design", "Creative Disruptions", "2026", "", "/creativedisruptions/giraffe-typeface"],
["Bead Shaker", "Creative Technology", "Creative Disruptions", "2026", "16f73c_7d748a4024494998aed9dea42b6bd95e~mv2.png", "/creativedisruptions/bead-shaker"],
["Final Drop", "Brand Identity, Characters, Media Capture", "Events", "2025", "16f73c_b93c10d2c6804a678708eb583ad51e36~mv2.jpg", "/work/final-drop"],
["Converge", "Art Direction, Event Design, Media", "Events", "2025", "16f73c_bcfe7c0555c049678c9f52f6e330d352~mv2.jpg", "/work/converge"],
["Ambrozic Productions", "Brand Identity, Website, Event Production", "Events", "", "16f73c_df019cc840c14516968079bd974042dc~mv2.jpg", "/work/ambrozic-productions"],
["Archmill House", "Brand Identity, Website, Illustration", "Construction", "", "16f73c_491e37798c2e43feb51a5e9498f91be5~mv2.jpg", "/work/archmill-house"],
["Portals", "Brand Identity, Packaging, Go to Market", "Cannabis", "", "16f73c_401f10ff8da14967b0493be2a4831764~mv2.jpg", "/work/portals-odt"],
["Exo GP", "Brand, Game Launch, Community", "Games", "", "16f73c_7c567f5d99334c21891488c82f6f8805~mv2.jpg", "/work/exo-gp"],
["Shaver", "Brand Relaunch, Label System, CRM", "Industrial", "", "16f73c_31393cfb7d3d4385bd5ff0d6eece5c3f~mv2.jpg", "/work/shaver"],
["Mustang Survival", "UX/UI, Design System, E-commerce", "Apparel", "", "16f73c_f3116cb23a6640b3ae6ec485eaf557b6~mv2.jpg", "/work/mustang-survival"],
["Monstercat", "Brand", "Music", "", "16f73c_1f321de0c4b54f60a82ebd1057ad19d3~mv2.jpg", "/work/monstercat"],
["Monstercat Apparel", "Apparel, Merch", "Music", "", "", "/work/monstercat-apparel"],
["DJ Simulator", "Art Direction, Game Design, UX/UI", "Games", "", "16f73c_e8c776e9933b43df8fd5ff96ea2758d2~mv2.jpg", "/work/dj-simulator"],
["Tamagato", "Game Design, Album, Marketing", "Games", "", "16f73c_ff89b3ae2efc44efa4ebd7eeead371bc~mv2.png", "/work/tamagato"],
["Roblox UGC", "Drop Strategy, Level Design, UGC Items", "Games", "", "16f73c_4d3b745ec90a4792bce128f6e3d21f4d~mv2.jpg", "/work/roblox-ugc"],
["Lovebot", "Brand Identity, Street Art, Toy Launch", "Public Art", "", "16f73c_556fd14a50e14db880b08577577a4ab7~mv2.jpg", "/work/lovebot"],
["Stokd", "Private Label, Packaging, Illustration", "Cannabis", "", "16f73c_d144be017d004431bba3f53056b875a5~mv2.jpg", "/work/stokd"],
["Sweet Weed", "Brand Identity, Packaging, E-commerce", "Cannabis", "", "16f73c_26834410a2c241758ee211d2d21eb547~mv2.jpg", "/work/sweet-weed"],
["Fringale", "Brand Identity, Website, Private Label", "Hospitality", "", "16f73c_b820d626abee4b3b9fdd6971766a3229~mv2.jpg", "/work/fringale"],
["SetSet", "Brand, Game Design, Website", "Wellness", "", "16f73c_12037dd0f6a046a9beb8bd4330dadb8d~mv2.jpg", "/work/setset"],
["Interleave", "Brand Identity, Website", "Sound", "", "16f73c_126531a4003e4359b0cd8c580aaca98e~mv2.jpg", "/work/interleave"],
["Toronto Commandery Hospice", "Brand, Campaign, Website", "Non-profit", "", "16f73c_429ab2e8ff2746afbbbd2cdf994ee342~mv2.jpg", "/work/toronto-commandery-hospice"],
["Girls Running Shit", "Branding, Apparel, Beer Partnership", "Non-profit", "", "16f73c_1ca1f5fca8d84aa9bc2d4ebd4596f876~mv2.jpg", "/work/girls-running-shit"],
["Blue Collar Hockey Talk", "Logo, Live Show Overlays", "Podcast", "", "16f73c_0e41e4b4d0724a23b7fa836350d4a824~mv2.png", "/work/blue-collar-hockey-talk"],
["Alpha Flight", "Brand, Merch", "Esports", "", "16f73c_2141dc7bd9094ef08466e1c929539008~mv2.jpeg", "/work/alpha-flight"],
["5 Deadly Venoms", "Brand Identity, Marketing, Merch", "Esports", "", "16f73c_36446dbc44354324b6eab727095a6168~mv2.jpg", "/work/5-deadly-venoms"],
["Hitchcraft", "Brand Identity", "Construction", "", "16f73c_0d31d3aad8bf4071b0ffeabe50daa45e~mv2.jpg", "/work/hitchcraft"],
["Clocktower Lofts", "Brand Identity, Digital Tools", "Real Estate", "", "16f73c_9e1bb2a910d64e1eb42ce313151f660a~mv2.jpg", "/work/clocktower-lofts"],
["Generative Art Cycle", "Generative Art, Creative Technology", "Creative Disruptions", "", "16f73c_4aa21a640f814c0bbb115beb147a3dd5~mv2.png", "/creativedisruptions/generative-art-cycle"],
["Richardson", "Infographic Design", "Sales Training", "", "16f73c_a320aadbae4d4cfe87507e1a71d64995~mv2.jpg", ""],
["Concert Posters", "Posters", "Music", "", "", ""],
["A Glorious Shipwreck", "Brand Identity, Album Art, Posters", "Music", "", "16f73c_dafc4648fc5c482ebb2b5c6cc47012b4~mv2.jpg", ""],
["Copple Ganger", "Brand Identity, Album Art, Posters", "Music", "", "16f73c_afdbf842d0ed4280914ab5ae65d78ac7~mv2.jpg", ""],
["Giraffe", "Posters, T-shirts, Typeface", "Music", "", "16f73c_b75664a65c7242169330c539045ad1d5~mv2.jpg", ""],
["Ricky Goh", "Brand Identity", "Music", "", "16f73c_9af56a3e351642cf8fce8df2a0768572~mv2.jpg", ""],
["Trav\u00e3o de Scarborough", "Logo, T-shirts", "Music", "", "16f73c_bca5c47b255b4bbfbf32f51d3fbdaaaa~mv2.jpg", ""],
["Creative Climate", "Logo, Podcast Cover Art", "Podcast", "", "16f73c_c7ffd9111a904b0ba33d89f98e7833f3~mv2.jpg", ""],
["Going in Games", "Brand Design, Logo System", "Retail", "", "16f73c_a71fbf0225484c5cbac4a0f1c1488779~mv2.jpg", ""],
["Canora Cannabis", "Brand Identity, Private Label", "Cannabis", "", "16f73c_192a80d4e6664d20a88322a76a8a6af5~mv2.jpg", ""],
["Lunar Concentrates", "Brand Identity, Private Label", "Cannabis", "", "16f73c_7149171c05804ade980347695a584ceb~mv2.jpg", ""],
["FiorX", "Brand Identity", "Cannabis", "", "16f73c_bcc5cb8a0c984c1b86d03de16920106c~mv2.jpg", ""],
["Frankie Smoke", "Brand Refinement, Wholesale Catalogue", "Cannabis", "", "16f73c_071a5ba45a1d4517a2bd1a61e076f3cb~mv2.jpg", ""],
["Energy Bursts", "Brand Identity, Packaging", "Food & Drink", "", "16f73c_05329cf115484da7a35b722678f2f639~mv2.jpg", ""],
["SeeSparks", "Brand Identity", "Photography", "", "16f73c_b1901b7dfed14271a2c8d0710c272773~mv2.jpg", ""]
];
const CSS=`
:host{display:block;width:100%;position:relative;isolation:isolate}
*{box-sizing:border-box;min-width:0}
.list{min-height:60vh}
.root{--ink:#fff;--mid:#a9a9ad;--lime:#d2ff02;--violet:#4320ff;--g:clamp(16px,1.7vw,28px);position:relative;background:#000;color:var(--ink);font:500 16px/1.4 Poppins,Arial,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
:focus-visible{outline:2px solid var(--lime);outline-offset:3px}
/* the title stays pinned while the list scrolls over it, and dims as it is covered */
.big{position:sticky;top:var(--top,0px);z-index:0;margin:0;padding:10px var(--g) 0;font-weight:900;line-height:.74;color:#fff;opacity:var(--dim,1);user-select:none}
.big span{display:block;width:max-content;white-space:nowrap;font-size:21vw;letter-spacing:-.035em;padding-top:.06em;margin-bottom:.09em}
.big span+span{font-size:24vw}
.sub{position:relative;z-index:1;margin:0;padding:clamp(36px,6vw,88px) var(--g) 28px;font-size:clamp(17px,1.4vw,21px);max-width:34em}
.list{position:relative;z-index:1;list-style:none;margin:0;padding:0 0 clamp(90px,14vh,170px)}
.row{position:relative;display:grid;grid-template-columns:minmax(0,4.2fr) minmax(0,4.2fr) minmax(0,2.4fr) 3.2em;column-gap:20px;align-items:center;padding:3px var(--g);font-size:clamp(16px,1.42vw,21px);letter-spacing:-.02em;line-height:1.35}
.row>span{position:relative;z-index:2}
.d,.f,.y{color:var(--mid)}.y{text-align:right}
.row::before{content:"";position:absolute;z-index:1;inset:0;background:var(--lime);transform:scaleY(0);transition:transform .22s cubic-bezier(.2,.8,.2,1)}
.row.on{z-index:3;color:#000}.row.on::before{transform:none}.row.on :is(.d,.f,.y){color:#000}
a.row .n::after{content:"\u2192";display:inline-block;margin-left:.4em;opacity:0;transform:translateX(-.5em);transition:.22s}
a.row.on .n::after{opacity:1;transform:none}
.row>.pic{position:absolute;z-index:0;left:50%;bottom:100%;width:clamp(240px,25vw,420px);aspect-ratio:16/9;background:var(--violet);overflow:hidden;pointer-events:none;visibility:hidden;clip-path:inset(100% 0 0);transform:translateX(-50%);transition:clip-path .32s cubic-bezier(.2,.8,.2,1),visibility 0s .32s;display:grid;place-items:center}
.row.flip>.pic{bottom:auto;top:100%;clip-path:inset(0 0 100%)}
.row.on>.pic{visibility:visible;clip-path:inset(0);transition-delay:0s}
.pic img{width:100%;height:100%;object-fit:cover;display:block}
.pic b{color:#fff;font-size:clamp(24px,2.4vw,38px);line-height:1.02;padding:0 12%;text-align:center}
@media(max-width:1000px){.f{display:none}.row{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) 3.2em}}
@media(max-width:700px){
.row{grid-template-columns:minmax(0,1fr) auto;padding-block:8px;font-size:18px}
.d{grid-row:2;grid-column:1/-1;font-size:14px;letter-spacing:0}.f{display:none}
.row>.pic{left:auto;right:var(--g);bottom:auto;top:50%;width:38vw;z-index:2;transform:translateY(-50%)}
.pic b{font-size:18px;padding:0 8%}
.row.on .n{max-width:calc(100% - 24vw)}.row.on .d{max-width:calc(100% - 41vw)}.row.on .y{visibility:hidden}}
.big{pointer-events:none}
.big.loose{position:relative;top:0}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important}}
`;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const media=u=>{const m=/(?:wix:image:\/\/v1\/|static\.wixstatic\.com\/media\/)([^\/#?]+)/.exec(u||'');return m?m[1]:''};
// typed links: /page, page, www.site.com or a full address
const href=u=>{u=(u||'').trim();if(!u)return'';if(/^(https?:|mailto:)/i.test(u))return u;if(/^[a-z]+:/i.test(u))return'';if(u[0]==='/'||u[0]==='#')return u;return /^[^\/]+\.[a-z]{2,}(\/|$)/i.test(u)?'https://'+u:'/'+u};
const num=y=>{const m=String(y||'').match(/\d{4}/g);return m?+m[m.length-1]:0};
const fromCms=a=>a.sort((p,q)=>num(q.year)-num(p.year)||(p.order??1e9)-(q.order??1e9)||String(p.name).localeCompare(q.name)).map(p=>[p.name||'',p.work||(p.tags||[]).map(t=>String(t||'').trim()).filter(Boolean).slice(0,3).join(', '),p.field||'',p.year||'',(p.images||[]).map(media).find(Boolean)||'',href(p.link)||(p.hidden?'':href(p.page))]);
const img=id=>'https://static.wixstatic.com/media/'+id+'/v1/fill/w_720,h_405,al_c,q_80/archive.jpg';
const row=([n,d,f,y,i,l])=>{const t=l?'a':'div';return `<li><${t} ${l?`href="${esc(l)}"`:'tabindex="0"'} class="row"><span class="pic">${i?`<img src="${esc(img(i))}" alt="" width="720" height="405" loading="lazy">`:`<b>${esc(n)}</b>`}</span><span class="n">${esc(n)}</span><span class="d">${esc(d)}</span><span class="f">${esc(f)}</span><span class="y">${esc(y)}</span></${t}></li>`};
const HTML=`<h1 class="big" aria-label="Archive, 2010 to 2026"><span aria-hidden="true">ARCHIVE</span><span aria-hidden="true">\u00a910\u201426</span></h1>
<p class="sub">The long list. All of it set in 12pt, honest.</p>
<ul class="list"></ul>`;
customElements.define('fsl-archive',class extends HTMLElement{
static get observedAttributes(){return['items']}
attributeChangedCallback(){this.load()}
load(){if(!this.draw)return;const t=this.getAttribute('items');if(!t||t===this._t)return;try{const a=JSON.parse(t);if(a.length){this._t=t;this.draw(fromCms(a))}}catch(e){}}
connectedCallback(){
if(this._on)return;this._on=true;const self=this;
if(!document.querySelector('link[data-fsl-archive]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.fslArchive='1';l.href='https://fonts.googleapis.com/css2?family=Poppins:wght@500;700;900&display=swap';document.head.appendChild(l)}
const sh=this.attachShadow({mode:'open'});sh.innerHTML='<style>'+CSS+'</style><div class="root">'+HTML+'</div>';
const root=sh.querySelector('.root'),big=sh.querySelector('.big'),lines=[...big.children],list=sh.querySelector('.list');
// full page width, and turn the Wix page behind it black
self.style.flex='0 0 auto';self.style.maxWidth='none';self.classList.add('fsl-pagebg','fsl-pagebg-000000');
const wide=()=>{self.style.marginLeft='0';self.style.width='';const vw=document.documentElement.clientWidth,r=self.getBoundingClientRect();if(Math.abs(r.left)>1||Math.abs(r.width-vw)>1){self.style.width=vw+'px';self.style.marginLeft=(-r.left)+'px'}};
// fit each title line to the page width
const fit=()=>{const cs=getComputedStyle(big),w=big.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  for(const l of lines){const s=parseFloat(getComputedStyle(l).fontSize),m=l.getBoundingClientRect().width;if(m)l.style.fontSize=s*w/m+'px'}};
let top=0,loose=false;
// height of a site header that stays on screen, so the title pins under it
const header=()=>{let b=0;for(const h of document.querySelectorAll('header,#SITE_HEADER')){const p=getComputedStyle(h).position,r=h.getBoundingClientRect();if((p==='fixed'||p==='sticky')&&r.top<=1&&r.bottom>0&&r.height<200)b=Math.max(b,r.bottom)}
  if(Math.abs(b-top)>1){top=b;root.style.setProperty('--top',top+'px')}};
let rows=[];const touch=matchMedia('(hover:none)');let on;
const set=r=>{if(r===on)return;on&&on.classList.remove('on');
  // preview sits above the bar, or below it when there is no room under the header
  if(r&&!touch.matches)r.classList.toggle('flip',r.getBoundingClientRect().top-top-4<r.firstChild.offsetHeight);
  r&&r.classList.add('on');on=r};
const scroll=()=>{header();
  const R=root.getBoundingClientRect(),h=big.offsetHeight,max=R.height-h;
  // a Wix parent can block sticky: then pin the title by hand
  if(!loose&&R.top<top-120&&-R.top+top<max-120&&Math.abs(big.getBoundingClientRect().top-top)>3){loose=true;big.classList.add('loose')}
  if(loose)big.style.transform='translateY('+Math.max(0,Math.min(max,top-R.top))+'px)';
  const b=big.getBoundingClientRect(),gap=list.getBoundingClientRect().top-b.top;
  big.style.setProperty('--dim',Math.max(.2,Math.min(1,.2+.8*(gap-h*.55)/(h*.45))));
  // no pointer on a phone: the row at mid-screen opens by itself
  if(touch.matches){const m=innerHeight*.5;set(rows.find(r=>{const c=r.getBoundingClientRect();return c.top<=m&&c.bottom>m}))}};
self.draw=data=>{on=null;list.innerHTML=data.map(row).join('');rows=[...list.querySelectorAll('.row')];
  for(const r of rows){r.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')set(r)});r.addEventListener('focus',()=>set(r));r.addEventListener('blur',()=>{if(on===r)set()})}
  scroll()};
list.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')set()});
self.load();setTimeout(()=>{if(!self._t)self.draw(WORK)},7000);
const all=()=>{wide();fit();scroll()};
all();addEventListener('resize',all);addEventListener('scroll',scroll,{passive:true});setTimeout(all,400);setTimeout(all,1500);document.fonts.load('900 40px Poppins').then(all,()=>{});document.fonts.ready.then(all);
}});
})();
