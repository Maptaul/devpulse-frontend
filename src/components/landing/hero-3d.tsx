"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { PulseDot } from "@/components/pulse-dot";

/**
 * Animated pulse-wave field for the landing hero.
 * Load it lazily so Three.js never ships to the server:
 *
 *   const Hero3D = dynamic(
 *     () => import("@/components/landing/hero-3d").then((m) => m.Hero3D),
 *     { ssr: false }
 *   );
 */
export function Hero3D({ height = 460 }: { height?: number }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth;
    const heightPx = mount.clientHeight || height;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, heightPx);
    renderer.setClearColor(0x0b0d10, 1);
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0b0d10, 18, 48);

    const camera = new THREE.PerspectiveCamera(48, width / heightPx, 0.1, 100);
    camera.position.set(0, 7, 18);
    camera.lookAt(0, 0, 0);

    const GRID = 80;
    const SPACING = 0.42;
    const total = GRID * GRID;
    const positions = new Float32Array(total * 3);
    const colors = new Float32Array(total * 3);

    for (let i = 0; i < GRID; i++) {
      for (let j = 0; j < GRID; j++) {
        const idx = (i * GRID + j) * 3;
        positions[idx] = (i - GRID / 2) * SPACING;
        positions[idx + 1] = 0;
        positions[idx + 2] = (j - GRID / 2) * SPACING;
        colors[idx] = 1;
        colors[idx + 1] = 0.35;
        colors[idx + 2] = 0.12;
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const dotTex = (() => {
      const cnv = document.createElement("canvas");
      cnv.width = cnv.height = 64;
      const g = cnv.getContext("2d")!;
      const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grd.addColorStop(0, "rgba(255,255,255,1)");
      grd.addColorStop(0.4, "rgba(255,255,255,0.5)");
      grd.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grd;
      g.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(cnv);
      tex.minFilter = THREE.LinearFilter;
      return tex;
    })();

    const mat = new THREE.PointsMaterial({
      size: 0.13,
      vertexColors: true,
      map: dotTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const points = new THREE.Points(geom, mat);
    scene.add(points);

    const ringGeom = new THREE.RingGeometry(8.5, 9.2, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.18, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeom, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -0.2;
    scene.add(ring);

    const cardGroup = new THREE.Group();
    const makeCard = (x: number, y: number, z: number, rot: number) => {
      const g = new THREE.PlaneGeometry(2.4, 1.3);
      const m = new THREE.MeshBasicMaterial({ color: 0x14171c, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(g, m);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rot;
      cardGroup.add(mesh);
      const edges = new THREE.EdgesGeometry(g);
      const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xff5a1f, transparent: true, opacity: 0.6 }));
      line.position.copy(mesh.position);
      line.rotation.copy(mesh.rotation);
      cardGroup.add(line);
    };
    makeCard(-5.5, 4.2, -2, 0.35);
    makeCard(5.2, 5.0, 0, -0.45);
    makeCard(3.5, 3.4, -4, 0.15);
    scene.add(cardGroup);

    const clock = new THREE.Clock();
    let raf = 0;
    const posAttr = geom.getAttribute("position") as THREE.BufferAttribute;
    const colAttr = geom.getAttribute("color") as THREE.BufferAttribute;

    const tick = () => {
      const t = clock.getElapsedTime();
      for (let i = 0; i < GRID; i++) {
        for (let j = 0; j < GRID; j++) {
          const idx = (i * GRID + j) * 3;
          const x = (i - GRID / 2) * SPACING;
          const z = (j - GRID / 2) * SPACING;
          const dist = Math.sqrt(x * x + z * z);
          const y = Math.sin(dist * 0.7 - t * 1.6) * 1.1 + Math.sin((x + z) * 0.5 + t * 0.8) * 0.35;
          posAttr.array[idx + 1] = y;
          const k = Math.max(0, Math.min(1, (y + 0.8) / 2.2));
          colAttr.array[idx] = 0.35 + k * 0.65;
          colAttr.array[idx + 1] = 0.18 + k * 0.3;
          colAttr.array[idx + 2] = 0.1 + k * 0.1;
        }
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      cardGroup.rotation.y = Math.sin(t * 0.18) * 0.12;
      cardGroup.position.y = Math.sin(t * 0.6) * 0.18;
      ring.rotation.z = t * 0.06;
      camera.position.x = Math.sin(t * 0.18) * 1.4;
      camera.lookAt(0, 0.6, 0);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    tick();

    const onResize = () => {
      const w = mount.clientWidth;
      const h = mount.clientHeight || height;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      geom.dispose();
      mat.dispose();
      dotTex.dispose();
      ringGeom.dispose();
      ringMat.dispose();
      cardGroup.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) (mesh.material as THREE.Material).dispose();
      });
      if (mount.contains(renderer.domElement)) mount.removeChild(renderer.domElement);
    };
  }, [height]);

  return (
    <div
      className="relative overflow-hidden rounded-[14px] border border-pulse/20 shadow-[0_30px_80px_rgba(11,13,16,.18)]"
      style={{ height, background: "linear-gradient(180deg,#0B0D10,#14171C)" }}
    >
      <div ref={mountRef} className="size-full" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(circle at 50% 110%, rgba(255,90,31,.18), transparent 45%)" }}
      />
      <div className="pointer-events-none absolute bottom-4 left-5 flex items-center gap-2 font-mono text-[12px] text-paper/70">
        <PulseDot className="size-1.5" />
        live · issues moving in real time
      </div>
    </div>
  );
}
