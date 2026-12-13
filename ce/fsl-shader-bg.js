/*
 * <fsl-shader-bg> — animated SweetWeed pattern background (WebGL2).
 *
 * Attributes
 *   pattern  1 Ribbon waves (pink/cream), 2 Lava marble (yellow/pink), 3 Hypno spiral (blue/cream),
 *            4 Melt swirl (red/cream), 5 Wobble check (red/cream). Default 1.
 *   speed    time multiplier, default 1
 *   push     pointer strength, default 1 (0 = no pointer response)
 *   scale    pattern scale, default 1
 *
 * Fills its box. Follows the pointer anywhere over the element, clicks send a ripple,
 * drifts on its own when idle, pauses when off screen, slows under Reduce Motion.
 */
(() => {
  const PATS = [["#E59DA9","#F7F1DD"],["#F6F083","#E59DA9"],["#194C63","#F7F1DD"],["#F0533F","#F7F1DD"],["#F0533F","#F7F1DD"]];
  const VS = `#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
  const FS = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 R;uniform float T,P,PUSH,SCL,HOV;uniform vec2 M;uniform vec3 A,B;uniform vec4 RP[6];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y)*2.-1.;}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}
float stripeW(float v,float w){w=max(w,1e-4);float d=abs(fract(v)-.5)-.25;return smoothstep(-w,w,d);}
float stripe(float v){return stripeW(v,fwidth(v));}
vec2 rot(vec2 p,float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c)*p;}
void main(){
  float s=min(R.x,R.y);
  vec2 p=(gl_FragCoord.xy-.5*R)/s/SCL;
  vec2 m=(M-.5*R)/s/SCL;
  float t=T;
  // click ripples: radial push travelling out
  for(int i=0;i<6;i++){vec4 r=RP[i];if(r.w<=0.)continue;float dt=t-r.z;if(dt<0.||dt>3.)continue;
    vec2 c=(r.xy-.5*R)/s/SCL;vec2 d=p-c;float L=length(d)+1e-4;float front=dt*.55;
    float w=sin((L-front)*26.)*exp(-abs(L-front)*7.)*exp(-dt*1.4)*.05*r.w;p+=d/L*w;}
  vec2 d=p-m;float L=length(d);
  float lens=exp(-L*L/.09)*PUSH*HOV;
  float v=0.,aw=-1.;
  if(P<.5){ // ribbon waves: horizontal bands that bulge around the pointer
    vec2 q=p;q.y+=.07*sin(q.x*2.1+t*.6)+.05*sin(q.x*3.7-t*.45+q.y*2.)+.08*fbm(q*.9+vec2(t*.05,0.));
    q-=d*lens*.55;
    v=q.y*12.;
  }else if(P<1.5){ // lava marble: domain-warped vertical stripes, pointer stirs
    vec2 q=p;float a=lens*2.4;q=m+rot(q-m,a);
    vec2 w=vec2(fbm(q*1.3+vec2(0,t*.07)),fbm(q*1.3+vec2(5.2,-t*.06)+1.7));
    q+=.32*w;q+=.12*vec2(fbm(q*2.4+t*.05),0.);
    v=q.x*9.+.5*sin(q.y*2.6+t*.3);
  }else if(P<2.5){ // hypno spiral: centre drifts toward the pointer
    vec2 c=mix(vec2(0.),m,.35*PUSH*HOV+.0);vec2 q=p-c;
    float r=length(q)+1e-4,a=atan(q.y,q.x),a2=atan(-q.y,-q.x)+3.14159265;
    v=a/6.2831853*24.+log(r)*3.2-t*.55;float v2=a2/6.2831853*24.+log(r)*3.2-t*.55;aw=min(fwidth(v),fwidth(v2));
  }else if(P<3.5){ // melt swirl: wobbling spiral, pointer adds twist
    vec2 c=vec2(.06*sin(t*.3),.05*cos(t*.23));vec2 q=p-c;
    q+=.12*vec2(fbm(q*1.6+t*.06),fbm(q*1.6-t*.05+3.1));
    float r=length(q)+1e-4,a=atan(q.y,q.x),a2=atan(-q.y,-q.x)+3.14159265;
    float base=log(r)*2.4+.6*sin(r*5.-t*.7)-t*.35+lens*2.2/6.2831853*22.;
    v=a/6.2831853*22.+base;float v2=a2/6.2831853*22.+base;aw=min(fwidth(v),fwidth(v2));
  }else{ // wobble check: checker through a liquid warp, pointer magnifies
    vec2 q=p;q+=.16*vec2(fbm(q*1.2+vec2(t*.06,0.)),fbm(q*1.2+vec2(2.3,-t*.05)));
    q=m+(q-m)*(1.-lens*.45);
    vec2 g=q*12.;
    float sx=stripe(g.x*.5),sy=stripe(g.y*.5);
    float k=sx+sy-2.*sx*sy;
    o=vec4(mix(A,B,k),1.);return;
  }
  o=vec4(mix(A,B,aw>=0.?stripeW(v,aw):stripe(v)),1.);
}`;
  const hex = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  class ShaderBg extends HTMLElement {
    static get observedAttributes() { return ["pattern", "speed", "push", "scale"]; }
    constructor() {
      super();
      const r = this.attachShadow({ mode: "open" });
      r.innerHTML = `<style>:host{display:block;position:relative;width:100%;height:100%;min-height:120px;overflow:hidden;contain:strict}canvas{position:absolute;inset:0;width:100%;height:100%;display:block}</style><canvas part="canvas"></canvas>`;
      this.c = r.querySelector("canvas");
      this.t = 0; this.m = [0, 0]; this.mt = [0, 0]; this.hov = 0; this.hovT = 0; this.rp = []; this.vis = false; this.raf = 0;
    }
    attr(n, d) { const v = parseFloat(this.getAttribute(n)); return isFinite(v) ? v : d; }
    attributeChangedCallback() { const i = Math.max(1, Math.min(5, Math.round(this.attr("pattern", 1)))) - 1; this.idx = i; this.A = hex(PATS[i][0]); this.B = hex(PATS[i][1]); }
    connectedCallback() {
      this.attributeChangedCallback();
      if (!this.gl) this.init();
      if (this.dead) return;
      this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(this);
      this.io = new IntersectionObserver(es => { this.vis = es[0].isIntersecting; this.kick(); }); this.io.observe(this);
      this.onMove = e => { const r = this.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { this.hovT = 0; return; }
        const d = this.dpr; this.mt = [(e.clientX - r.left) * d, (r.bottom - e.clientY) * d]; this.hovT = 1; this.lastMove = performance.now(); };
      this.onDown = e => { this.onMove(e); if (this.hovT) { this.rp.push([this.mt[0], this.mt[1], this.t, 1]); if (this.rp.length > 6) this.rp.shift(); } };
      addEventListener("pointermove", this.onMove, { passive: true });
      addEventListener("pointerdown", this.onDown, { passive: true });
      this.resize();
    }
    disconnectedCallback() { this.ro && this.ro.disconnect(); this.io && this.io.disconnect(); removeEventListener("pointermove", this.onMove); removeEventListener("pointerdown", this.onDown); cancelAnimationFrame(this.raf); this.raf = 0; }
    init() {
      const gl = this.gl = this.c.getContext("webgl2", { antialias: false, premultipliedAlpha: false });
      if (!gl) { this.dead = 1; this.style.background = `repeating-linear-gradient(170deg, ${PATS[this.idx][0]} 0 14px, ${PATS[this.idx][1]} 14px 28px)`; return; }
      const sh = (t, src) => { const x = gl.createShader(t); gl.shaderSource(x, src); gl.compileShader(x); return x; };
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      this.u = {}; ["R","T","P","PUSH","SCL","HOV","M","A","B","RP"].forEach(k => this.u[k] = gl.getUniformLocation(pr, k));
    }
    resize() { if (this.dead) return; const d = this.dpr = Math.min(devicePixelRatio || 1, 1.5); const w = Math.max(1, Math.round(this.clientWidth * d)), h = Math.max(1, Math.round(this.clientHeight * d)); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; } this.draw(performance.now(), 0); }
    kick() { if (this.vis && !this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(n => this.loop(n)); } }
    loop(now) { this.raf = 0; if (!this.vis || !this.isConnected) return; const dt = Math.min(.05, (now - this.last) / 1000); this.last = now; this.draw(now, dt); this.raf = requestAnimationFrame(n => this.loop(n)); }
    draw(now, dt) {
      if (this.dead || !this.gl) return;
      this.t += dt * this.attr("speed", 1) * (reduce() ? .25 : 1);
      const W = this.c.width, H = this.c.height;
      if (!this.lastMove || now - this.lastMove > 2500) { const k = this.t * .25; this.mt = [W * (.5 + .28 * Math.sin(k * 1.3)), H * (.5 + .24 * Math.sin(k * .9 + 1))]; this.hovT = .6; }
      if (!this.m[0] && !this.m[1]) this.m = this.mt.slice();
      const e = 1 - Math.pow(.0015, dt); this.m[0] += (this.mt[0] - this.m[0]) * e; this.m[1] += (this.mt[1] - this.m[1]) * e; this.hov += (this.hovT - this.hov) * e * .6;
      const gl = this.gl, u = this.u; gl.viewport(0, 0, W, H);
      gl.uniform2f(u.R, W, H); gl.uniform1f(u.T, this.t); gl.uniform1f(u.P, this.idx); gl.uniform1f(u.PUSH, this.attr("push", 1)); gl.uniform1f(u.SCL, this.attr("scale", 1)); gl.uniform1f(u.HOV, this.hov);
      gl.uniform2f(u.M, this.m[0], this.m[1]); gl.uniform3fv(u.A, this.A); gl.uniform3fv(u.B, this.B);
      const rp = new Float32Array(24); this.rp.forEach((r, i) => rp.set(r, i * 4)); gl.uniform4fv(u.RP, rp);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }
  if (!customElements.get("fsl-shader-bg")) customElements.define("fsl-shader-bg", ShaderBg);
})();
