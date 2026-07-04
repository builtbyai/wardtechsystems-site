import { useEffect, useRef } from "react";
import * as THREE from "three";

// Three.js network globe — Fibonacci-distributed 200 nodes + arcs between near
// neighbors + 3 orbiting satellites + pointer parallax.
export function Globe() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const W = () => el.clientWidth || 380;
    const H = () => el.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, W() / H(), 0.1, 100);
    camera.position.set(0, 0, 3.35);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(W(), H());
    el.appendChild(renderer.domElement);

    const group = new THREE.Group();
    group.rotation.z = 0.42;
    group.rotation.x = 0.16;
    scene.add(group);

    // Glowing-node sprite (canvas-rendered radial gradient)
    const cnv = document.createElement("canvas");
    cnv.width = cnv.height = 64;
    const cx = cnv.getContext("2d")!;
    const grad = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(225,242,255,1)");
    grad.addColorStop(0.35, "rgba(150,205,255,0.85)");
    grad.addColorStop(1, "rgba(120,180,255,0)");
    cx.fillStyle = grad;
    cx.beginPath(); cx.arc(32, 32, 32, 0, Math.PI * 2); cx.fill();
    const sprite = new THREE.CanvasTexture(cnv);

    // Dark metallic occluder
    group.add(new THREE.Mesh(
      new THREE.SphereGeometry(0.965, 48, 36),
      new THREE.MeshBasicMaterial({ color: 0x0a1422 }),
    ));

    // Chrome rim
    group.add(new THREE.Mesh(
      new THREE.SphereGeometry(1.03, 48, 36),
      new THREE.MeshBasicMaterial({
        color: 0x2e6da3, transparent: true, opacity: 0.10,
        side: THREE.BackSide, blending: THREE.AdditiveBlending,
      }),
    ));

    // Graticule
    group.add(new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.SphereGeometry(1.0, 30, 18)),
      new THREE.LineBasicMaterial({ color: 0x3f6486, transparent: true, opacity: 0.22 }),
    ));

    // Fibonacci-distributed network nodes
    const N = 200;
    const pts: THREE.Vector3[] = [];
    const npos: number[] = [];
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = Math.PI * (3 - Math.sqrt(5)) * i;
      const x = Math.cos(th) * r;
      const z = Math.sin(th) * r;
      pts.push(new THREE.Vector3(x, y, z));
      npos.push(x * 1.008, y * 1.008, z * 1.008);
    }
    const ng = new THREE.BufferGeometry();
    ng.setAttribute("position", new THREE.Float32BufferAttribute(npos, 3));
    group.add(new THREE.Points(ng, new THREE.PointsMaterial({
      size: 0.058, map: sprite, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, color: 0xbfe2ff,
    })));

    // Arcs between near neighbours
    const lp: number[] = [];
    for (let i = 0; i < N; i++) {
      for (let j = i + 1; j < N; j++) {
        if (pts[i].distanceTo(pts[j]) < 0.33) {
          lp.push(
            pts[i].x, pts[i].y, pts[i].z,
            pts[j].x, pts[j].y, pts[j].z,
          );
        }
      }
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3));
    group.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({
      color: 0x5aa6e6, transparent: true, opacity: 0.26,
    })));

    // Orbiting satellites
    interface Sat {
      m: THREE.Mesh;
      r: number; sx: number; sy: number;
      speed: number; t: number;
    }
    const satSpec = [
      { r: 1.42, color: 0xdfeaf4, size: 0.05,  sx: 1,   sy: 0.34, speed: 0.013,  ph: 0   },
      { r: 1.62, color: 0x9fd0ff, size: 0.042, sx: 0.4, sy: 1,    speed: -0.009, ph: 2.1 },
      { r: 1.34, color: 0xc9d6e2, size: 0.046, sx: 0.9, sy: 0.7,  speed: 0.017,  ph: 4.0 },
    ];
    const sats: Sat[] = [];
    satSpec.forEach((s) => {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(s.size, 20, 16),
        new THREE.MeshBasicMaterial({ color: s.color }),
      );
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: sprite, color: s.color, transparent: true,
        blending: THREE.AdditiveBlending, opacity: 0.9,
      }));
      halo.scale.set(s.size * 6, s.size * 6, 1);
      m.add(halo);
      group.add(m);
      // Orbit ring
      const ringPts: THREE.Vector3[] = [];
      for (let a = 0; a <= 64; a++) {
        const t = (a / 64) * Math.PI * 2;
        ringPts.push(new THREE.Vector3(Math.cos(t) * s.r * s.sx, Math.sin(t) * s.r * s.sy, 0));
      }
      group.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(ringPts),
        new THREE.LineBasicMaterial({ color: 0x4a6f93, transparent: true, opacity: 0.16 }),
      ));
      sats.push({ m, r: s.r, sx: s.sx, sy: s.sy, speed: s.speed, t: s.ph });
    });

    // Pointer parallax
    let targetRX = 0.16;
    let targetRY = 0;
    const onPointer = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const ny = (e.clientY - (r.top + r.height / 2)) / r.height;
      targetRY = nx * 0.5;
      targetRX = 0.16 + ny * 0.35;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const clock = new THREE.Clock();
    let spinY = 0;
    let raf = 0;
    const tick = () => {
      const dt = clock.getDelta();
      spinY += dt * 0.16;
      group.rotation.y = spinY;
      group.rotation.x += (targetRX - group.rotation.x) * 0.05;
      group.rotation.z += ((0.42 + targetRY * 0.3) - group.rotation.z) * 0.05;
      sats.forEach((s) => {
        s.t += s.speed;
        s.m.position.set(
          Math.cos(s.t) * s.r * s.sx,
          Math.sin(s.t) * s.r * s.sy,
          Math.sin(s.t * 0.8) * 0.25,
        );
      });
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onResize = () => {
      camera.aspect = W() / H();
      camera.updateProjectionMatrix();
      renderer.setSize(W(), H());
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      sprite.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: "100%",
        maxWidth: 460,
        aspectRatio: "1 / 1",
        margin: "0 auto",
        position: "relative",
      }}
    />
  );
}
