/* Font Size Lies: homepage card story (custom element <fsl-home-cards>) */
(function(){
if(customElements.get('fsl-home-cards'))return;
const CSS=`
:host{display:block;width:100%;--ink:#0d0d0d;--paper:#f1f0ec;--lime:#d2ff02;--violet:#4320ff;--muted:#8a8a86}
*{box-sizing:border-box;margin:0;padding:0}
.root{background:#000;color:var(--paper);font-family:Poppins,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}

@media(max-width:760px){.h{font-size:clamp(38px,11vw,60px)}.h.r{top:calc(clamp(84px,13vh,140px) + 2.2em)}}
/* the story: a tall track with a sticky stage */
.story{position:relative;height:640vh}
.stage{position:sticky;top:0;height:100vh;height:100svh;overflow:hidden;perspective:1400px;perspective-origin:50% 48%}
.cards{position:absolute;inset:0;z-index:0;transform-style:flat;isolation:isolate}
.card{position:absolute;left:50%;top:50%;width:var(--cw);height:var(--ch);margin:calc(var(--ch) / -2) 0 0 calc(var(--cw) / -2);border-radius:10px;overflow:hidden;background:#151515;will-change:transform;backface-visibility:visible;cursor:pointer;outline:1px solid rgba(255,255,255,.06)}
.card img{width:100%;height:100%;object-fit:cover;display:block;pointer-events:none;user-select:none}
.card .tag{position:absolute;left:8px;right:8px;bottom:8px;font-size:11px;line-height:1.2;padding:6px 8px;border-radius:6px;background:rgba(13,13,13,.82);color:#fff;opacity:0;transform:translateY(6px);transition:.25s;pointer-events:none}
.card .tag b{display:block;font-weight:600;font-size:12px}
.card .tag i{font-style:normal;color:var(--lime)}
.wall .card:hover .tag{opacity:1;transform:none}
.cards.fx{filter:drop-shadow(var(--ab) 0 0 rgba(255,40,90,.55)) drop-shadow(calc(var(--ab) * -1) 0 0 rgba(40,150,255,.55)) blur(var(--bl))}

/* hero copy */
.copy{position:absolute;inset:0;pointer-events:none;z-index:9000}
.h{text-shadow:0 2px 30px rgba(0,0,0,.75),0 0 2px rgba(0,0,0,.5);position:absolute;top:clamp(84px,13vh,140px);font-weight:500;font-size:clamp(40px,6.4vw,104px);line-height:.98;letter-spacing:-.035em}
.h.l{left:clamp(18px,4vw,64px)}
.h.r{right:clamp(18px,4vw,64px);text-align:right}
.h .par{display:inline-block;color:var(--lime);font-variant-ligatures:none}
.h .w{display:inline-block;overflow:hidden;vertical-align:top}
.h .w>span{display:inline-block;transform:translateY(105%);transition:transform .9s cubic-bezier(.2,.8,.1,1)}
.root.ready .h .w>span{transform:none}
.blurb{text-shadow:0 1px 12px #000,0 0 3px #000;position:absolute;left:clamp(18px,8vw,140px);bottom:clamp(28px,9vh,96px);max-width:290px;font-size:13px;line-height:1.5;color:#cfcfcb}
.blurb2{left:auto;right:clamp(18px,24vw,420px);bottom:clamp(18px,4vh,40px);max-width:250px}
.blurb small{display:block;margin-top:8px;color:var(--muted);font-size:11px}
.hint{position:absolute;left:50%;bottom:18px;transform:translateX(-50%);font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--muted)}
.hint::after{content:"";display:block;width:1px;height:26px;margin:8px auto 0;background:linear-gradient(var(--muted),transparent);animation:drip 1.6s infinite}
@keyframes drip{0%{transform:scaleY(0);transform-origin:top}50%{transform:scaleY(1);transform-origin:top}51%{transform-origin:bottom}100%{transform:scaleY(0);transform-origin:bottom}}

/* ring caption */
.mid{position:absolute;left:50%;top:clamp(80px,14vh,150px);transform:translateX(-50%);text-align:center;opacity:0}
.mid .k{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--lime)}
.mid .t{font-weight:600;font-size:clamp(32px,4.6vw,72px);line-height:1;letter-spacing:-.035em;margin-top:10px}
.counter{position:absolute;left:50%;bottom:clamp(30px,9vh,90px);transform:translateX(-50%);font-size:12px;letter-spacing:.14em;color:#cfcfcb;opacity:0;text-align:center;white-space:nowrap}
.counter b{color:#fff;font-weight:600}

/* wall copy */
.end{position:absolute;right:clamp(18px,5vw,90px);top:50%;transform:translateY(-50%);max-width:360px;opacity:0;pointer-events:none;z-index:9001}
.end.on{pointer-events:auto}
.end h2{font-weight:500;font-size:clamp(38px,4.8vw,78px);line-height:.98;letter-spacing:-.035em}
.end p{font-size:13px;line-height:1.55;color:#cfcfcb;margin-top:18px;max-width:300px}
.end .row{display:flex;gap:10px;margin-top:22px;flex-wrap:wrap}
.btn{font-size:13px;font-weight:500;padding:11px 18px;border-radius:10px;background:var(--lime);color:var(--ink);display:inline-flex;gap:8px;align-items:center}
.btn.ghost{background:transparent;color:var(--paper);border:1px solid rgba(255,255,255,.22)}
.btn:hover{filter:brightness(1.08)}
.end .scrim{position:absolute;inset:-40vh -12vw -40vh -10vw;background:radial-gradient(closest-side,rgba(0,0,0,.92),rgba(0,0,0,.7) 55%,transparent);z-index:-1}
@media(max-width:760px){
  .end{right:auto;left:18px;top:auto;bottom:22px;transform:none;max-width:calc(100% - 36px)}
  .end .scrim{inset:-30vh -10vw -6vh -10vw;background:linear-gradient(transparent,rgba(0,0,0,.94) 40%)}
  .blurb2{display:none}
}

/* after */
.after{position:relative;background:var(--paper);color:var(--ink);padding:clamp(70px,12vh,140px) clamp(18px,5vw,80px)}
.after .k{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#6d6d69}
.after h3{font-weight:600;font-size:clamp(44px,9vw,150px);line-height:.94;letter-spacing:-.045em;margin-top:14px}
.after h3 em{font-style:normal;color:var(--violet)}
.after .row{margin-top:34px;display:flex;gap:12px;flex-wrap:wrap}
.after .btn{background:var(--ink);color:var(--paper)}
.after .btn.ghost{color:var(--ink);border-color:rgba(0,0,0,.25);background:transparent}
@media(prefers-reduced-motion:reduce){.h .w>span{transition:none}}

.root{line-height:normal;text-align:left}
`;
const HTML=`<section class="story" id="story">
  <div class="stage" id="stage">
    <div class="cards" id="cards"></div>
    <div class="copy">
      <h1 class="h l" id="hl"><span class="w"><span>Make it</span></span><br><span class="w"><span>weird,</span></span></h1>
      <div class="h r" id="hr"><span class="w"><span>then make</span></span><br><span class="w"><span>it <span class="par" id="scr">(work)</span></span></span></div>
      <p class="blurb" id="b1">Font Size Lies is a Toronto creative-tech studio. Brand identities, live visuals, games and the odd lie about font size.</p>
      <p class="blurb blurb2" id="b2">Scroll to round up the work. Every card is a real project.<small>No two built the same way.</small></p>
      <div class="hint" id="hint">Scroll</div>
      <div class="mid" id="mid"><div class="k">The work</div><div class="t">Every brief<br>on one spin</div></div>
      <div class="counter" id="counter"><b id="cnum">00</b> / <span id="ctot">00</span> \u00b7 <span id="cname">\u2014</span></div>
    </div>
    <div class="end" id="end">
      <div class="scrim"></div>
      <h2>Pick a card,<br>any card.</h2>
      <p>Brands, festivals, games, packaging and live shows. Hover the wall for a name, click one to open the study.</p>
      <div class="row"><a class="btn" href="/work">See all work \u2192</a><a class="btn ghost" href="/creativedisruptions">Creative Disruptions</a></div>
    </div>
  </div>
</section>

<section class="after">
  <div class="k">Next</div>
  <h3>Got a weird<br><em>idea?</em></h3>
  <div class="row"><a class="btn" href="/blank-4">Tell us about it \u2192</a><a class="btn ghost" href="/work">Browse the work</a></div>
</section>
`;
const WORK=[
["Converge","Art Direction","16f73c_dd1904e0d6894aed909ddd7edb5b5b43~mv2.jpg","converge"],
["Final Drop","Brand Identity","16f73c_dfd987e4f1a348868efaa12bf9f53899~mv2.jpg","final-drop"],
["Final Drop 2","Character Design","16f73c_6de67764b2fe455bb44d760ea8928703~mv2.jpg","final-drop-2"],
["Redline","Brand Identity","16f73c_d52d649b311643e289f09ecbb9e4b3fe~mv2.jpg","redline"],
["Tamagato","Game Design","16f73c_ff89b3ae2efc44efa4ebd7eeead371bc~mv2.png","tamagato"],
["DJ Simulator","Art Direction","16f73c_13ab15940eff4c3dbb88fd11f08cac39~mv2.jpg","dj-simulator"],
["Exo GP","Game Brand","16f73c_f0630fbca5a94b21b64df9ab6510f71e~mv2.jpg","exo-gp"],
["FrameW3rk","Branding","16f73c_9a172f8c603540c086632db92d703d6b~mv2.jpg","framew3rk"],
["Girls Running Shit","Branding","16f73c_1ca1f5fca8d84aa9bc2d4ebd4596f876~mv2.jpg","girls-running-shit"],
["SetSet","Card Game","16f73c_12037dd0f6a046a9beb8bd4330dadb8d~mv2.jpg","setset"],
["Interleave","Brand Identity","16f73c_126531a4003e4359b0cd8c580aaca98e~mv2.jpg","interleave"],
["Lovebot","Brand Identity","16f73c_556fd14a50e14db880b08577577a4ab7~mv2.jpg","lovebot"],
["Ambrozic Productions","Brand Identity","16f73c_df019cc840c14516968079bd974042dc~mv2.jpg","ambrozic-productions"],
["Toronto Commandery Hospice","Brand","16f73c_429ab2e8ff2746afbbbd2cdf994ee342~mv2.jpg","toronto-commandery-hospice"],
["Alpha Flight","Brand","16f73c_2141dc7bd9094ef08466e1c929539008~mv2.jpeg","alpha-flight"],
["Archmill House","Brand Identity","16f73c_24a7e7a6340643d4b9ddd5afbb8b3f43~mv2.jpg","archmill-house"],
["Portals","Brand Identity","16f73c_1a6f95240b9846b2ac2801443203cc8a~mv2.jpg","portals-odt"],
["Stokd","Private Label","16f73c_f45491be0198492091d5001ad14069f6~mv2.jpg","stokd"],
["Mustang Survival","E-commerce UX/UI","16f73c_0bd0ae15d1134fea8cc2f37642e9fc80~mv2.jpg","mustang-survival"],
["Fringale","Brand Identity","16f73c_5eb9c4ce3fe8439b8b7e2ed0d072d1ef~mv2.jpg","fringale"],
["Shaver","Brand Relaunch","16f73c_31393cfb7d3d4385bd5ff0d6eece5c3f~mv2.jpg","shaver"],
["Roblox UGC","Drop Strategy","16f73c_4d3b745ec90a4792bce128f6e3d21f4d~mv2.jpg","roblox-ugc"],
["Richardson","Brand","16f73c_0497a3e6e3174a998a5413695f6e78ad~mv2.jpg","richardson"],
["Blue Collar Hockey Talk","Logo mark","16f73c_7d1c1cba3be24c28a233fe6d4f64d7e5~mv2.gif","blue-collar-hockey-talk"]
];
const img=id=>/\.gif$/.test(id)?'https://static.wixstatic.com/media/'+id:'https://static.wixstatic.com/media/'+id+'/v1/fill/w_400,h_534,al_c,q_80/'+id;
class FslHomeCards extends HTMLElement{
connectedCallback(){
if(this._on)return;this._on=true;const self=this;
if(!document.querySelector('link[data-fsl-poppins]')){const l=document.createElement('link');l.rel='stylesheet';l.dataset.fslPoppins='1';l.href='https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600&display=swap';document.head.appendChild(l)}
const sh=this.attachShadow({mode:'open'});
sh.innerHTML='<style>'+CSS+'</style><div class="root">'+HTML+'</div>';
const root=sh.querySelector('.root'),$=id=>sh.getElementById(id);
self.style.flex='0 0 auto';self.style.maxWidth='none';self.classList.add('fsl-pagebg','fsl-pagebg-000000');
const fit=()=>{self.style.marginLeft='0';self.style.width='';const vw=document.documentElement.clientWidth,r=self.getBoundingClientRect();if(Math.abs(r.left)>1||Math.abs(r.width-vw)>1){self.style.width=vw+'px';self.style.marginLeft=(-r.left)+'px'}};
fit();addEventListener('resize',fit);setTimeout(fit,400);setTimeout(fit,1500);
/* ---------- build ---------- */
const host=$('cards'),stage=$('stage'),story=$('story');
const COLS=9,ROWS=6,N=COLS*ROWS;                 // wall size; the work repeats to fill it
const RING=Math.min(24,WORK.length);             // cards that ride the ring
const cards=[];
for(let i=0;i<N;i++){
  const w=WORK[i%WORK.length],el=document.createElement('a');
  el.className='card';el.href='/work/'+w[3];
  el.innerHTML=`<img alt="" loading="${i<30?'eager':'lazy'}" decoding="async" src="${img(w[2])}"><span class="tag"><b>${w[0]}</b><i>${w[1]}</i></span>`;
  host.appendChild(el);
  const r=(k)=>{const x=Math.sin((i+1)*12.9898*k+78.233)*43758.5453;return x-Math.floor(x)};
  cards.push({el,w,i,r1:r(1),r2:r(2),r3:r(3),r4:r(4),r5:r(5),ring:i<RING});
}
$('ctot').textContent=String(RING).padStart(2,'0');

/* ---------- geometry ---------- */
let W=innerWidth,H=innerHeight,CW,CH,S;
function size(){W=root.clientWidth||innerWidth;H=stage.clientHeight;S=Math.min(1,Math.max(.55,W/1440));
  CW=Math.round(Math.max(92,Math.min(150,W*.095)));CH=Math.round(CW*4/3);
  host.style.setProperty('--cw',CW+'px');host.style.setProperty('--ch',CH+'px');}
size();addEventListener('resize',size);

const D=Math.PI/180,lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};

// state A: a loose swirl of cards drifting around the headline
function swirl(c,t){
  const R=(.32+.42*c.r1)*Math.max(W,H*1.2)*.62, a=c.r2*Math.PI*2+t*(.05+.05*c.r3)*(c.r4>.5?1:-1);
  const y=(c.r5-.5)*H*1.15+Math.sin(t*.4+c.i)*18;
  return {x:Math.cos(a)*R,y,z:Math.sin(a)*R*.9-520,rx:(c.r3-.5)*70+Math.sin(t*.6+c.i)*8,ry:(c.r4-.5)*90+Math.cos(t*.5+c.i)*10,rz:(c.r1-.5)*40,s:.62+c.r2*.3,o:c.i<34?1:0};
}
// state B: a spinning drum (rolodex) of the ring cards; the rest fall away behind
function drum(c,spin){
  if(!c.ring){const s=swirl(c,0);return {x:s.x*1.6,y:s.y*1.4,z:-1800,rx:s.rx,ry:s.ry,rz:s.rz,s:.6,o:0};}
  const R=CW*.66,a=c.i/RING*360+spin,tl=-16*D;
  const x=Math.sin(a*D)*R,z0=Math.cos(a*D)*R,y0=0;
  return {x,y:y0*Math.cos(tl)-z0*Math.sin(tl)+H*.08,z:y0*Math.sin(tl)+z0*Math.cos(tl)+120,rx:-16,ry:a+90,rz:0,s:1.25,o:1};
}
// state C: a tilted wall of every card
function wall(c){
  const col=c.i%COLS,row=(c.i/COLS)|0,g=CW*.16;
  let u=(col-(COLS-1)/2)*(CW+g),v=(row-(ROWS-1)/2)*(CH+g);
  u+=(row%2)*CW*.5*0; // straight grid
  const ax=52*D,az=-24*D;                               // tilt: rotateX then rotateZ
  const x1=u*Math.cos(az)-v*Math.sin(az),y1=u*Math.sin(az)+v*Math.cos(az);
  const y2=y1*Math.cos(ax),z2=y1*Math.sin(ax);
  const off=W>760?-W*.16:0;
  return {x:x1+off,y:y2+H*.04,z:z2-120,rx:52,ry:0,rz:-24,s:1,o:1};
}
const mix=(a,b,t)=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),z:lerp(a.z,b.z,t),rx:lerp(a.rx,b.rx,t),ry:lerp(a.ry,b.ry,t),rz:lerp(a.rz,b.rz,t),s:lerp(a.s,b.s,t),o:lerp(a.o,b.o,t)});

/* ---------- scroll + loop ---------- */
let target=0,prog=0,vel=0,last=performance.now(),spin=0,t0=performance.now();
let pinMode=false;
function readScroll(){const r=story.getBoundingClientRect(),span=story.offsetHeight-H;target=clamp(-r.top/span);
  if(!pinMode&&r.top<-4&&r.bottom>H+4&&Math.abs(stage.getBoundingClientRect().top)>3){pinMode=true;stage.style.left='0';stage.style.right='0'}
  if(pinMode){const mid=r.top<=0&&r.bottom>=H;stage.style.position=mid?'fixed':'absolute';stage.style.top=mid||r.top>0?'0':'auto';stage.style.bottom=!mid&&r.top<=0?'0':'auto'}}
addEventListener('scroll',readScroll,{passive:true});readScroll();

const hl=$('hl'),hr=$('hr'),b1=$('b1'),b2=$('b2'),hint=$('hint'),mid=$('mid'),counter=$('counter'),end=$('end');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

function frame(now){
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-t0)/1000;
  const prev=prog;prog+=(target-prog)*(1-Math.pow(.0009,dt));       // eased follow
  const v=(prog-prev)/Math.max(dt,1e-3);vel+=(v-vel)*.2;
  // phases over the track: 0\u2013.16 hero, .16\u2013.42 gather to drum, .42\u2013.6 drum spins, .6\u2013.82 unroll to wall, .82\u20131 hold
  const gA=ease(smooth(.14,.42,prog)), gB=smooth(.6,.84,prog);
  spin+=dt*(12+Math.abs(vel)*900)*(1-gB);
  for(const c of cards){
    const st=c.i/N*.35;                                                  // stagger the riffle
    const a=swirl(c,reduce?0:t),b=drum(c,spin),w=wall(c);
    const tA=clamp((gA-st*.4)/(1-st*.4)),tB=ease(clamp((gB-st)/(1-st)));
    let p=mix(a,b,ease(tA));
    if(tB>0){ // riffle out of the drum: lift and flip on the way to the wall
      const m=mix(p,w,tB),lift=Math.sin(tB*Math.PI);
      m.z+=lift*260;m.rx+=lift*-40;m.ry+=lift*(c.i%2?30:-30);p=m;
      if(!c.ring)p.o=clamp(tB*1.6);
    }
    const el=c.el;
    el.style.transform=`translate3d(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px,${p.z.toFixed(1)}px) rotateX(${p.rx.toFixed(2)}deg) rotateY(${p.ry.toFixed(2)}deg) rotateZ(${p.rz.toFixed(2)}deg) scale(${p.s.toFixed(3)})`;
    el.style.opacity=p.o.toFixed(3);
    el.style.zIndex=Math.round(p.z+3000);
    el.style.visibility=p.o<.01?'hidden':'visible';
  }
  // chromatic smear on fast movement (hero swirl + gather), quiet on the wall
  const fx=Math.min(1,Math.abs(vel)*6)*(1-gB);
  host.classList.toggle('fx',fx>.04&&!reduce);
  host.style.setProperty('--ab',(fx*5).toFixed(2)+'px');host.style.setProperty('--bl',(fx*1.6).toFixed(2)+'px');
  // copy
  const heroOut=smooth(.05,.2,prog);
  hl.style.transform=`translateX(${-heroOut*12}vw)`;hl.style.opacity=1-heroOut;
  hr.style.transform=`translateX(${heroOut*12}vw)`;hr.style.opacity=1-heroOut;
  b1.style.opacity=b2.style.opacity=hint.style.opacity=1-smooth(.02,.12,prog);
  const midOn=smooth(.36,.44,prog)*(1-smooth(.56,.64,prog));
  mid.style.opacity=midOn;counter.style.opacity=midOn;
  if(midOn>0){const front=((Math.round(-spin/(360/RING))%RING)+RING)%RING;$('cnum').textContent=String(front+1).padStart(2,'0');$('cname').textContent=cards[front].w[0];}
  const endOn=smooth(.78,.9,prog);end.style.opacity=endOn;end.style.transform=(W>760?'translateY(-50%) ':'')+`translateY(${(1-endOn)*30}px)`;
  end.classList.toggle('on',endOn>.5);stage.classList.toggle('wall',gB>.98);
  if(self.isConnected)requestAnimationFrame(frame);
}

/* scramble the word in brackets, like a lie about to be told */
const words=['(work)','(move)','(loud)','(land)','(work)'];let wi=0;const scr=$('scr');
const glyphs='abcdefghijklmnopqrstuvwxyz';
function scramble(){if(reduce)return;const to=words[(++wi)%words.length];let k=0;const len=to.length;
  const id=setInterval(()=>{k++;scr.textContent=to.split('').map((ch,j)=>j<k/2||'()'.includes(ch)?ch:(Math.random()<.18?' ':glyphs[(Math.random()*26)|0])).join('');if(k>=len*2){clearInterval(id);scr.textContent=to}},45);}
setInterval(scramble,2600);

requestAnimationFrame(()=>{root.classList.add('ready');requestAnimationFrame(frame)});

}}
customElements.define('fsl-home-cards',FslHomeCards);
})();
