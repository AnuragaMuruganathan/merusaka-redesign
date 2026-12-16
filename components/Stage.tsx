'use client';
import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ASPECT, FOCUS, LAYERS, SECTIONS, offs, reduced, slots, smooth, stage, type Look, type Shape, type Slot } from '@/lib/stage';

const VS = `#version 300 es
in vec2 q;void main(){gl_Position=vec4(q,0.,1.);}`;
const FS = `#version 300 es
precision highp float;precision highp sampler2DArray;
uniform vec2 R;uniform float dpr,kA,kB,e,p,t,sea,port,wob,tint,hide;
uniform vec4 B,L;uniform vec3 cA,cB,rip;uniform vec2 f0,f1,f2,f3;
uniform sampler2DArray sdf;uniform sampler2D a0,a1,b0,b1,msk;
out vec4 o;
float h(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 x){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(x);x=x*2.03+vec2(1.7,9.2);a*=.5;}return s;}
/* distance to an outline, in units of the slot. layer -1 is the live shoreline, -2 the tide that closes the page */
float D(float l,vec2 u){
  if(l<-1.5){
    float ed=(15.+9.*sin(u.x*6.1+t*.42)+5.*sin(u.x*13.-t*.6)+3.*sin(u.x*27.+t*.9))/B.w;
    return max(ed-u.y,max(u.y-1.004,(abs(u.x-.5)-.503)*B.z/B.w));
  }
  if(l<-.5){
    float al=mix(u.y,u.x,port),ac=mix(u.x,u.y,port),w=mix(B.z,B.w,port);
    float ed=(34.+26.*(sin(t*.55)*.5+.5)+22.*sin(al*5.2+t*.35)+12.*sin(al*11.-t*.5)+10.*fb(vec2(al*9.,t*.18)))*mix(1.,.62,port)/w;
    return max(ed-ac,max(ac-1.06,abs(al-.5)-.56));
  }
  vec2 c=.12+u*.76,k=clamp(c,.004,.996);
  return (texture(sdf,vec3(k,l)).r+length(c-k))/.76;
}
vec2 cover(vec2 u,vec2 f,vec2 sz){
  float ra=B.z/B.w,ia=sz.x/sz.y;
  if(ra>ia)u.y=(u.y-f.y)*ia/ra+f.y;else u.x=(u.x-f.x)*ra/ia+f.x;
  return (u-.5)*.96+.5;
}
vec3 pic(sampler2D s,vec2 u,vec2 f,vec2 off){
  vec2 sz=vec2(textureSize(s,0));float ia=sz.x/sz.y;
  float w=max(B.z,B.w*ia)*dpr;
  return textureLod(s,cover(u,f,sz)+off,max(0.,log2(sz.x/w))).rgb;
}
/* the next picture rises through the last one */
float rise(vec2 u,float k,out float lip){
  float y=u.y-(1.12-k*1.24)-.045*sin(u.x*7.+t*2.)-.02*sin(u.x*15.-t*3.);
  lip=exp(-abs(y)*11.)*smoothstep(0.,.1,k)*smoothstep(1.,.9,k);
  return smoothstep(-.002,.002,y);
}
void main(){
  vec2 x=vec2(gl_FragCoord.x,R.y*dpr-gl_FragCoord.y)/dpr;
  float sw=sin(3.14159*p);
  float ln=(1.-p)*R.y+sw*(17.*sin(x.x*.0062+t*.9)+9.*sin(x.x*.0137-t*1.3));
  float lo=p>0.?smoothstep(-.8,.8,x.y-ln):0.;
  vec3 bg=mix(cA,cB,lo);
  vec2 dr=x-rip.xy;float rd=length(dr);
  vec2 ro=dr/max(rd,1.)*rip.z*sin(rd*.06-t*8.)*exp(-rd*.012)*7.;
  vec2 u=(x+ro-B.xy)/B.zw;
  float d=mix(mix(D(L.x,u),D(L.y,u),kA),mix(D(L.z,u),D(L.w,u),kB),e);
  if(wob>0.)d+=wob*(n(u*3.1+vec2(t*.35,-t*.2))-.5)*.13;
  float al=clamp(.5-d/max(fwidth(d),1e-5),0.,1.);
  if(al<=0.){o=vec4(bg,1.);return;}
  vec2 lens=vec2(sin(x.x*.03+t*2.),-1.)*exp(-abs(x.y-ln)/34.)*.03*sw;
  vec3 A=bg,C=bg;float lip;
  if(lo<1.){
    vec2 off=lens;float gl=0.,m=0.,a=.5;
    if(sea>0.){
      vec2 uv=cover(u,f0,vec2(textureSize(a0,0)));m=textureLod(msk,uv,0.).r*sea;
      if(m>.01){
        float pz=1./max(.16,uv.y-.2);vec2 wp=vec2((uv.x-.5)*pz*7.,-pz*9.),q=wp+vec2(t*.16,t*.3);
        const float E=.07;a=fb(q);vec2 g=vec2(fb(q+vec2(E,0))-a,fb(q+vec2(0,E))-a)/E;
        off+=g*vec2(.0085,-.0062)*m/max(.7,pz*.55);
        gl=pow(smoothstep(.52,.9,fb(wp*2.3+g*.5-vec2(t*.2,t*.42))),2.);
      }
    }
    A=pic(a0,u,f0,off);A+=m*gl*vec3(.41,.47,.44);A*=1.+m*(a-.5)*.22;
    if(kA>0.){float r=rise(u,kA,lip);A=mix(pic(a0,u,f0,off+vec2(0,lip*.05)),pic(a1,u,f1,off-vec2(0,lip*.05)),r)+lip*.07;}
  }
  if(lo>0.){
    C=pic(b0,u,f2,lens);
    if(kB>0.){float r=rise(u,kB,lip);C=mix(C,pic(b1,u,f3,lens-vec2(0,lip*.05)),r)+lip*.07;}
  }
  vec3 c=mix(A,C,lo);
  if(tint>0.){float l=dot(c,vec3(.3,.59,.11));c=mix(c,mix(vec3(.17,.095,.045),vec3(.95,.77,.56),smoothstep(.12,.85,l)),tint);}
  /* foam where the sea meets the page */
  float fo=sea*(1.-smoothstep(0.,.25,e));
  if(fo>0.){
    float s=-d*mix(B.z,B.w,port),am=mix(u.y,u.x,port);
    float q=fb(vec2(am*46.,s*.06-t*.25));
    float w=max((1.-smoothstep(2.,14.+q*26.,s))*smoothstep(.28,.62,q+.18)*.95,1.-smoothstep(1.5,5.,s));
    c=mix(c,vec3(.975,.985,.98),w*fo);
  }
  o=vec4(mix(bg,c,al*(1.-hide)),1.);
}`;

type Tex = { tex: WebGLTexture; used: number };
type Rect = [number, number, number, number];
const N = 192;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255) as [number, number, number];
const BG = SECTIONS.map((s) => rgb(s.bg));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

async function outlines() {
  const r = await fetch('/shape/sdf.bin');
  const raw = new Uint8Array(await new Response(r.body!.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const half = raw.length / 2, v = new Int32Array(half), out = new Float32Array(half);
  for (let z = 0, i = 0; z < LAYERS.length; z++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++, i++) {
    const d = (((raw[i] | (raw[i + half] << 8)) << 16) >> 16);
    const pr = x && y ? v[i - 1] + v[i - N] - v[i - N - 1] : x ? v[i - 1] : y ? v[i - N] : 0;
    v[i] = d + pr; out[i] = v[i] / 2048;
  }
  return out;
}

/** The whole page shares one picture. Scrolling, or choosing something, changes its outline, its photo and the world around it. */
export default function Stage() {
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const still = reduced(), root = document.documentElement;
    const head = document.querySelector<HTMLElement>('.head')!;
    const secs = SECTIONS.map((s) => document.getElementById(s.id)!);
    const crest = document.querySelector('.crest')!;
    const fine = matchMedia('(pointer: fine)').matches;
    const lenis = !still && fine ? new Lenis({ lerp: 0.1 }) : null;
    let hh = head.offsetHeight, H = innerHeight - hh, live = false, dead = false, dirty = true;
    const topOf = (s: HTMLElement) => Math.max(0, Math.round(s.getBoundingClientRect().top + scrollY - hh));

    /* ---------- where are we? ---------- */
    let warp: { lo: number; hi: number; p: number; to: number } | null = null;
    const where = () => {
      if (warp) return warp;
      let i = 0;
      for (let k = 1; k < secs.length; k++) if (secs[k].getBoundingClientRect().top - hh <= 0.5) i = k;
      const nx = secs[i + 1];
      const p = nx ? Math.min(1, Math.max(0, 1 - (nx.getBoundingClientRect().top - hh) / H)) : 0;
      return { lo: i, hi: Math.min(i + 1, secs.length - 1), p: p < 0.002 ? 0 : p, to: -1 };
    };
    const setO = (i: number, o: number) => {
      const id = SECTIONS[i].id, v = Math.round(o * 500) / 500;
      if (offs[id] === v) return;
      offs[id] = v; secs[i].style.setProperty('--o', String(v));
    };

    /* ---------- the picture ---------- */
    const c = cv.current!;
    const gl = still ? null : c.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
    const phone = matchMedia('(pointer: coarse), (max-width: 820px)').matches;
    const tex = new Map<string, Tex>();
    const pending = new Map<string, Promise<void>>();
    const U: Record<string, WebGLUniformLocation | null> = {};
    let pr: WebGLProgram, blank: WebGLTexture, mask: WebGLTexture | null = null, dpr = 1, clock = 0;

    const upload = (im: TexImageSource | null) => {
      const x = gl!.createTexture()!;
      gl!.activeTexture(gl!.TEXTURE7); gl!.bindTexture(gl!.TEXTURE_2D, x);
      if (im) gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, im);
      else gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, 1, 1, 0, gl!.RGBA, gl!.UNSIGNED_BYTE, new Uint8Array([169, 124, 87, 255]));
      gl!.generateMipmap(gl!.TEXTURE_2D);
      gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR_MIPMAP_LINEAR);
      for (const k of [gl!.TEXTURE_WRAP_S, gl!.TEXTURE_WRAP_T]) gl!.texParameteri(gl!.TEXTURE_2D, k, gl!.CLAMP_TO_EDGE);
      return x;
    };
    const file = (n: string) => `/img/${n === 'hero' && innerWidth <= 820 ? 'hero-sm' : n}.webp`;
    const need = (n: string): Promise<void> => {
      if (!gl || tex.has(n)) return Promise.resolve();
      const was = pending.get(n); if (was) return was;
      const im = new Image(); im.src = file(n);
      const job = im.decode().then(() => {
        pending.delete(n); if (dead) return;
        tex.set(n, { tex: upload(im), used: performance.now() }); dirty = true;
        if (tex.size > (phone ? 12 : 22)) { // let go of the photo unused the longest
          const [old] = [...tex].filter(([k]) => k !== n).sort((a, b) => a[1].used - b[1].used)[0];
          gl.deleteTexture(tex.get(old)!.tex); tex.delete(old);
        }
      }, () => { pending.delete(n); });
      pending.set(n, job); return job;
    };

    const fit = (W: number, Hh: number, shape: Shape, g: number): Rect => {
      const a = ASPECT[shape];
      if (a) { const w = Math.min(W, Hh * a), h = w / a; return [(W - w) / 2, (Hh - h) / 2, w, h]; }
      const w = W * g, h = Hh * mix(0.62, 1, g); return [(W - w) / 2, Hh - h, w, h];
    };
    const rest = (i: number): Rect => {
      const s = slots.get(SECTIONS[i].id)!, b = s.el.getBoundingClientRect(), o = secs[i].getBoundingClientRect();
      const A = fit(b.width, b.height, s.now.shape, s.grow), B = s.next ? fit(b.width, b.height, s.next.shape, s.grow) : A;
      const r = A.map((v, k) => mix(v, B[k], s.k)) as Rect;
      r[0] += b.left; r[1] += b.top - o.top; return r;
    };
    const layer = (s: Shape) => (s === 'shore' ? -1 : s === 'tide' ? -2 : LAYERS.indexOf(s as (typeof LAYERS)[number]));
    const bind = (unit: number, n: string, foc: string) => {
      const x = tex.get(n); if (x) x.used = performance.now(); else need(n);
      gl!.activeTexture(gl!.TEXTURE0 + unit); gl!.bindTexture(gl!.TEXTURE_2D, x?.tex ?? blank);
      const f = FOCUS[n] ?? [0.5, 0.5]; gl!.uniform2f(U[foc], f[0], f[1]);
    };

    const rip = { x: 0, y: 0, z: 0, tx: 0, ty: 0 };
    const draw = (w: { lo: number; hi: number; p: number }) => {
      if (!gl) return;
      const a = slots.get(SECTIONS[w.lo].id), b = slots.get(SECTIONS[w.hi].id); if (!a || !b) return;
      const p = w.p, e = smooth(0.04, 0.96, p), rA = rest(w.lo), rB = rest(w.hi);
      const yA = warp ? -p * H : secs[w.lo].getBoundingClientRect().top - hh;
      const yB = warp ? (1 - p) * H : w.hi === w.lo ? yA : secs[w.hi].getBoundingClientRect().top - hh;
      gl.uniform2f(U.R, c.clientWidth, c.clientHeight); gl.uniform1f(U.dpr, dpr);
      gl.uniform4f(U.B, mix(rA[0], rB[0], e), mix(rA[1] + yA, rB[1] + yB, e), mix(rA[2], rB[2], e), mix(rA[3], rB[3], e));
      const an = a.next ?? a.now, bn = b.next ?? b.now;
      gl.uniform4f(U.L, layer(a.now.shape), layer(an.shape), layer(b.now.shape), layer(bn.shape));
      gl.uniform1f(U.kA, a.k); gl.uniform1f(U.kB, b.k); gl.uniform1f(U.e, e); gl.uniform1f(U.p, p); gl.uniform1f(U.t, clock);
      gl.uniform1f(U.sea, w.lo === 0 ? 1 : 0); gl.uniform1f(U.port, innerWidth <= 820 ? 1 : 0);
      gl.uniform1f(U.wob, Math.min(1, Math.sin(Math.PI * e) + Math.sin(Math.PI * a.k) * 0.7 * (1 - e) + Math.sin(Math.PI * b.k) * 0.7 * e));
      gl.uniform1f(U.tint, mix(a.tint, b.tint, e));
      /* once the bronze is standing there, the picture behind it steps aside */
      gl.uniform1f(U.hide, crest.classList.contains('live') ? Math.min(1, Math.max(0, 1.3 - Math.abs(offs.story ?? 1) * 5.5)) : 0);
      gl.uniform3fv(U.cA, BG[w.lo]); gl.uniform3fv(U.cB, BG[w.hi]); gl.uniform3f(U.rip, rip.x, rip.y - hh, rip.z);
      bind(0, a.now.img, 'f0'); bind(1, an.img, 'f1'); bind(2, b.now.img, 'f2'); bind(3, bn.img, 'f3');
      if (mask) { gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, mask); }
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    /* choosing something inside a section morphs the picture in place */
    const run = (s: Slot, look: Look) => {
      s.next = look;
      Promise.race([need(look.img), new Promise((r) => setTimeout(r, 900))]).then(() => {
        if (dead) return;
        gsap.to(s, { k: 1, duration: 1.05, ease: 'power2.inOut', onUpdate: () => { dirty = true; }, onComplete: () => {
          s.now = look; s.next = null; s.k = 0; dirty = true;
          const w = s.want; s.want = null; if (w && (w.img !== s.now.img || w.shape !== s.now.shape)) run(s, w);
        } });
      });
    };
    const change = (id: string, look: Look, grow: number) => {
      const s = slots.get(id)!;
      if (grow !== s.grow) gsap.to(s, { grow, duration: 0.7, ease: 'power3.out', overwrite: 'auto', onUpdate: () => { dirty = true; } });
      if (s.next) { s.want = look; gsap.getTweensOf(s).forEach((t) => 'k' in t.vars && t.timeScale(3)); return; }
      if (look.img !== s.now.img || look.shape !== s.now.shape) run(s, look);
    };

    /* ---------- every frame ---------- */
    let lastY = -1, tone = -1, prev = 0, idle = 0, near = -1;
    const tick = (time: number) => {
      lenis?.raf(time * 1000);
      if (document.hidden) return;
      if (rip.z > 0.004) { rip.z *= 0.955; rip.x += (rip.tx - rip.x) * 0.18; rip.y += (rip.ty - rip.y) * 0.18; dirty = true; }
      const moved = scrollY !== lastY; lastY = scrollY;
      const on = (id: string) => offs[id] !== undefined && Math.abs(offs[id]) < 1;
      const sea = live && (on('top') || on('footer')); // the water at both ends of the page never stands still
      if (!moved && !dirty && !warp && !(sea && (!phone || time - prev > 0.031))) return;
      clock = (time % 3600) + 2; prev = time;
      const w = where();
      if (warp) { for (let i = 0; i < secs.length; i++) setO(i, i === warp.to ? (i === warp.hi ? 1 - w.p : -w.p) : 1); }
      else for (let i = 0; i < secs.length; i++) {
        const r = secs[i].getBoundingClientRect(), top = r.top - hh;
        setO(i, Math.max(-1, Math.min(1, top > 0 ? top / H : Math.min(0, (r.bottom - innerHeight) / H))));
      }
      const at = w.p > 0.94 ? w.hi : w.lo;
      if (at !== tone) { tone = at; head.style.backgroundColor = SECTIONS[at].bg; head.toggleAttribute('data-dark', SECTIONS[at].dark); }
      if (live) {
        draw(w);
        const mid = w.p > 0.5 ? w.hi : w.lo;
        if (mid !== near) { // fetch the neighbours now, and this section's other photos once it is quiet
          near = mid; clearTimeout(idle);
          for (const k of [mid - 1, mid + 1]) { const s = SECTIONS[k] && slots.get(SECTIONS[k].id); if (s) need(s.now.img); }
          if (mid) idle = window.setTimeout(() => slots.get(SECTIONS[mid].id)?.all.reduce((q, n) => q.then(() => (near === mid ? need(n) : undefined)), Promise.resolve() as Promise<void | undefined>), 500);
        }
      }
      dirty = false;
    };

    /* ---------- links: morph straight from here to there ---------- */
    const go = async (to: number) => {
      if (warp) return;
      const w = where(), from = w.p > 0.5 ? w.hi : w.lo, y = topOf(secs[to]);
      if (!live || from === to) { if (lenis) lenis.scrollTo(y, { duration: 1 }); else window.scrollTo({ top: y, behavior: still ? 'auto' : 'smooth' }); return; }
      const lo = Math.min(from, to), hi = Math.max(from, to), s = { o: 0 };
      lenis?.stop();
      await Promise.all([
        Promise.race([need(slots.get(SECTIONS[to].id)!.now.img), new Promise((r) => setTimeout(r, 700))]),
        gsap.to(s, { o: 1, duration: 0.24, ease: 'power1.in', onUpdate: () => setO(from, (from < to ? -1 : 1) * s.o * 0.5) }).then(),
      ]);
      if (dead) return;
      warp = { lo, hi, p: from === lo ? 0 : 1, to };
      setO(to, from === lo ? 1 : -1);
      window.scrollTo({ top: y, behavior: 'instant' as ScrollBehavior }); lenis?.scrollTo(y, { immediate: true, force: true });
      gsap.to(warp, { p: from === lo ? 1 : 0, duration: 1.5, ease: 'power2.inOut', onComplete: () => { warp = null; dirty = true; lenis?.start(); } });
    };
    const onClick = (ev: MouseEvent) => {
      if (ev.defaultPrevented || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) return;
      const a = (ev.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      const to = a ? SECTIONS.findIndex((s) => `#${s.id}` === a.hash) : -1;
      if (!a || to < 0) return;
      ev.preventDefault(); history.pushState(null, '', a.hash);
      secs[to].setAttribute('tabindex', '-1'); secs[to].focus({ preventScroll: true });
      go(to);
    };

    /* a finished scroll, by wheel, keyboard or scrollbar, eases the nearest section into place */
    let timer = 0;
    const settle = () => {
      if (!lenis || warp) return;
      const to = lenis.targetScroll; // where the gesture is heading, not where the glide happens to be
      for (const [i, s] of secs.entries()) {
        const d = topOf(s) - to; if (Math.abs(d) < 2) return;
        if (Math.abs(d) <= H * 0.5) {
          const tall = d < 0 ? s.offsetHeight : secs[i - 1]?.offsetHeight ?? 0;
          if (tall > H + 4 && Math.abs(d) > H * 0.15) return; // never yank content taller than the screen
          lenis.scrollTo(to + d, { duration: 1, easing: (x) => 1 - (1 - x) ** 3 }); return;
        }
      }
    };
    const wheel = () => { clearTimeout(timer); timer = window.setTimeout(settle, 220); };

    /* the picture is water: the pointer leaves ripples */
    const move = (ev: PointerEvent) => {
      rip.tx = ev.clientX; rip.ty = ev.clientY;
      if (rip.z < 0.02) { rip.x = rip.tx; rip.y = rip.ty; }
      rip.z = Math.min(1, rip.z + (ev.type === 'pointerdown' ? 0.8 : Math.min(0.12, Math.hypot(ev.movementX, ev.movementY) * 0.004)));
    };
    const size = () => {
      hh = head.offsetHeight; H = innerHeight - hh; dirty = true;
      if (!gl) return;
      dpr = Math.min(devicePixelRatio || 1, phone ? 1.25 : 1.5); if (c.clientWidth * c.clientHeight * dpr * dpr > 2.4e6) dpr = Math.max(1, Math.sqrt(2.4e6 / (c.clientWidth * c.clientHeight)));
      const W = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
      if (c.width !== W || c.height !== h) { c.width = W; c.height = h; gl.viewport(0, 0, W, h); }
    };

    async function boot() {
      if (!gl) return;
      const sh = (k: number, src: string) => { const s = gl.createShader(k)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
      pr = gl.createProgram()!;
      gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
      gl.bindAttribLocation(pr, 0, 'q'); gl.linkProgram(pr);
      const par = gl.getExtension('KHR_parallel_shader_compile');
      const linked = async () => { while (par && !dead && !gl.getProgramParameter(pr, par.COMPLETION_STATUS_KHR)) await new Promise((r) => setTimeout(r, 30)); };
      blank = upload(null);
      const m = new Image(); m.src = '/img/hero-mask.webp';
      const w = where(), start = slots.get(SECTIONS[w.p > 0.5 ? w.hi : w.lo].id)!;
      const [field] = await Promise.all([outlines(), linked(), m.decode(), need(start.now.img)]);
      if (dead) return;
      if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(pr)); return; }
      mask = upload(m);
      gl.useProgram(pr);
      for (const k of ['R', 'dpr', 'kA', 'kB', 'e', 'p', 't', 'sea', 'port', 'wob', 'tint', 'hide', 'B', 'L', 'cA', 'cB', 'rip', 'f0', 'f1', 'f2', 'f3']) U[k] = gl.getUniformLocation(pr, k);
      ['a0', 'a1', 'b0', 'b1', 'msk', 'sdf'].forEach((k, i) => gl.uniform1i(gl.getUniformLocation(pr, k), i));
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D_ARRAY, gl.createTexture());
      gl.texImage3D(gl.TEXTURE_2D_ARRAY, 0, gl.R16F, N, N, LAYERS.length, 0, gl.RED, gl.FLOAT, field);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.LINEAR);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE);
      size(); live = true; dirty = true; stage.change = change;
      requestAnimationFrame(() => requestAnimationFrame(() => !dead && root.classList.add('live')));
    }

    if (lenis) gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(tick);
    const ro = new ResizeObserver(size); ro.observe(root); ro.observe(head); ro.observe(secs[0]);
    document.addEventListener('click', onClick);
    addEventListener('wheel', wheel, { passive: true }); addEventListener('scrollend', wheel);
    if (!still) { addEventListener('pointermove', move, { passive: true }); addEventListener('pointerdown', move, { passive: true }); }
    const lost = (ev: Event) => { ev.preventDefault(); live = false; stage.change = null; root.classList.remove('live'); };
    c.addEventListener('webglcontextlost', lost);
    size(); boot().catch((er) => console.warn('Stage fell back to static pictures:', er));

    return () => {
      dead = true; stage.change = null; root.classList.remove('live');
      gsap.ticker.remove(tick); ro.disconnect(); lenis?.destroy(); clearTimeout(timer); clearTimeout(idle);
      document.removeEventListener('click', onClick); removeEventListener('wheel', wheel); removeEventListener('scrollend', wheel);
      removeEventListener('pointermove', move); removeEventListener('pointerdown', move); c.removeEventListener('webglcontextlost', lost);
      tex.forEach((x) => gl?.deleteTexture(x.tex));
    };
  }, []);

  return <canvas ref={cv} className="stage" aria-hidden="true" />;
}
