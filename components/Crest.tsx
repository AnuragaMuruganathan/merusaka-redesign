'use client';
import { useEffect, useRef } from 'react';
import { offs, reduced, smooth } from '@/lib/stage';
import Slot from './Slot';

/** Where the bronze lands on screen, so the travelling picture can arrive as its exact silhouette. Mirrors the camera below. */
const DIST = (W: number, H: number) => Math.max(8.6, 7.3 / Math.min(1, W / H));
function silhouette(W: number, H: number) {
  const d = DIST(W, H), L = Math.hypot(d, 0.33), f = [-0.33 / L, -d / L], foc = H / 2 / Math.tan((16 * Math.PI) / 180), z = 0.145;
  const at = (x: number, y: number) => {
    const dy = y - 1.35, dz = z - d, deep = dy * f[0] + dz * f[1], up = dy * -f[1] + dz * f[0];
    return [W / 2 + (x / deep) * foc, H / 2 - (up / deep) * foc];
  };
  const [x0, y0] = at(-1.8927, 2.8871), [x1, y1] = at(1.8799, -0.12);
  return { left: x0, top: y0, width: x1 - x0, height: y1 - y0 };
}

/** The Merusaka crest, traced from the original logo, cast in bronze and standing in reflecting water. */
export default function Crest() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const spot = el.querySelector<HTMLElement>('.slot')!;
    const fitSpot = () => { const r = silhouette(el.clientWidth, el.clientHeight); for (const k in r) spot.style.setProperty(k, `${r[k as keyof typeof r]}px`); };
    const so = new ResizeObserver(fitSpot); so.observe(el); fitSpot();
    let dispose = () => {};
    let cancelled = false;
    let begun = false;
    const begin = () => { if (!begun) { begun = true; ungate(); boot(); } };
    /* wait for the first sign of interest: an idle visitor never pays for the 3D scene */
    const gate = new IntersectionObserver(([e]) => e.isIntersecting && begin(), { rootMargin: '-2px' });
    const signs = ['wheel', 'touchstart', 'pointermove', 'keydown'] as const;
    const ungate = () => { gate.disconnect(); signs.forEach((s) => removeEventListener(s, begin)); };
    gate.observe(el);
    signs.forEach((s) => addEventListener(s, begin, { passive: true, once: true }));
    const breathe = () => new Promise((r) => setTimeout(r, 0));

    async function boot() {
      const [T, { Water }, data] = await Promise.all([
        import('three'),
        import('three/examples/jsm/objects/Water.js'),
        fetch('/crest.json').then((r) => r.json()) as Promise<{ o: [number, number][]; h: [number, number][][] }[]>,
      ]);
      if (cancelled) return;
      const still = reduced();
      let renderer: import('three').WebGLRenderer;
      try { renderer = new T.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' }); } catch { return; }
      renderer.debug.checkShaderErrors = false; // status checks force a blocking compile
      const lite = matchMedia('(pointer: coarse), (max-width: 820px)').matches;
      renderer.setPixelRatio(Math.min(devicePixelRatio, lite ? 1.25 : 1.5));
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      el.appendChild(renderer.domElement);

      const scene = new T.Scene();
      const bg = new T.Color('#0b2c30');
      scene.background = bg;
      scene.fog = new T.Fog(bg, 9, 26);
      const cam = new T.PerspectiveCamera(32, 1, 0.1, 80);

      const tl = new T.TextureLoader();
      const env = await tl.loadAsync('/img/env.webp');
      env.mapping = T.EquirectangularReflectionMapping; env.colorSpace = T.SRGBColorSpace;
      await breathe();
      const pm = new T.PMREMGenerator(renderer);
      scene.environment = pm.fromEquirectangular(env).texture;
      scene.environmentIntensity = 1.7;
      env.dispose(); pm.dispose();

      await breathe();
      const shapes = data.map((s) => {
        const sh = new T.Shape(s.o.map(([x, y]) => new T.Vector2(x, y)));
        s.h.forEach((h) => sh.holes.push(new T.Path(h.map(([x, y]) => new T.Vector2(x, y)))));
        return sh;
      });
      const geo = new T.ExtrudeGeometry(shapes, { depth: 0.2, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.022, bevelSegments: 5, curveSegments: 1 });
      geo.translate(0, 0, -0.1);
      await breathe();
      geo.computeBoundingBox();
      const minY = geo.boundingBox!.min.y;
      const mat = new T.MeshPhysicalMaterial({ color: '#b98a60', metalness: 1, roughness: 0.24, clearcoat: 0.25, clearcoatRoughness: 0.35 });
      const crest = new T.Mesh(geo, mat);
      const grp = new T.Group(); grp.add(crest); scene.add(grp);

      const key = new T.DirectionalLight('#ffe2bd', 2.6); key.position.set(-4, 5, 5); scene.add(key);
      const rim = new T.DirectionalLight('#8fd6d2', 2.2); rim.position.set(5, 3, -4); scene.add(rim);

      const normals = await tl.loadAsync('/img/waternormals.webp');
      normals.wrapS = normals.wrapT = T.RepeatWrapping;
      /* the same ripple map, very faint and fine, gives the metal a hand-cast surface */
      const cast = normals.clone(); cast.repeat.set(2.6, 2.6); cast.needsUpdate = true;
      mat.normalMap = cast; mat.normalScale.set(0.045, 0.045); mat.needsUpdate = true;
      if (cancelled) { renderer.dispose(); return; }
      const water = new Water(new T.PlaneGeometry(70, 70), {
        textureWidth: lite ? 320 : 640, textureHeight: lite ? 320 : 640, waterNormals: normals,
        sunDirection: new T.Vector3(-0.5, 0.45, 0.35).normalize(), sunColor: 0xffd9ae, waterColor: 0x0a3b3f, distortionScale: 0.42, fog: true,
      });
      (water.material as import('three').ShaderMaterial).uniforms.size.value = 11;
      water.rotation.x = -Math.PI / 2;
      scene.add(water);

      const size = () => {
        const W = el.clientWidth, H = el.clientHeight;
        renderer.setSize(W, H, false);
        cam.aspect = W / H;
        cam.position.set(0, 1.35, DIST(W, H));
        cam.lookAt(0, 1.02, 0);
        cam.updateProjectionMatrix();
      };
      size();
      await renderer.compileAsync(scene, cam);
      if (cancelled) { renderer.dispose(); return; }
      let raf = 0, seen = true, px = 0, cx = 0, last = performance.now(), sway = 0;
      crest.position.y = -minY - 0.12;
      const frame = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000); last = now;
        /* face-on while it is still a picture, free to turn once it is bronze */
        const close = still ? 1 : 1 - smooth(0.01, 0.16, Math.abs(offs.story ?? 1));
        sway = close < 0.02 ? 0 : sway + dt * close;
        cx += (px - cx) * 0.05;
        grp.rotation.y = still ? -0.28 : close * (cx * 0.45 * Math.min(1, sway) + Math.sin(sway * 0.5) * 0.34);
        (water.material as import('three').ShaderMaterial).uniforms.time.value += dt * 0.32;
        renderer.render(scene, cam);
        raf = seen && !still && !document.hidden ? requestAnimationFrame(frame) : 0;
      };
      const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
      kick();
      el.classList.add('live');
      const io = new IntersectionObserver(([x]) => { seen = x.isIntersecting; if (seen) kick(); }); io.observe(el);
      const ro = new ResizeObserver(() => { size(); kick(); }); ro.observe(el);
      const mv = (ev: PointerEvent) => { if (ev.pointerType === 'mouse') px = (ev.clientX / innerWidth - 0.5) * 2; };
      const vis = () => { if (!document.hidden) kick(); };
      addEventListener('pointermove', mv, { passive: true }); document.addEventListener('visibilitychange', vis);
      dispose = () => {
        cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', mv); document.removeEventListener('visibilitychange', vis);
        geo.dispose(); cast.dispose(); mat.dispose(); normals.dispose(); water.geometry.dispose(); (water.material as import('three').Material).dispose(); renderer.dispose(); renderer.domElement.remove();
      };
      if (cancelled) dispose();
    }
    return () => { cancelled = true; so.disconnect(); ungate(); dispose(); };
  }, []);

  return (
    <div className="crest" ref={ref} role="img" aria-label="The Merusaka crest in bronze, standing in still water">
      <Slot id="story" shape="crest" img="hero-sm" alt="" tint={1} />
    </div>
  );
}
