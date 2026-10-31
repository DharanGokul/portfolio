import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/*
 * Monochrome sphere cluster (black gloss, pearl, chrome, glass) that floats inside its parent card,
 * scatters away from the pointer and bounces off the card's edges. Renders only while visible.
 */

type Props = { count?: number; className?: string };

type Ball = {
  id: number;
  radius: number;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  group: THREE.Group;
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export default function ChromeSpheres({ count = 34, className = '' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current!;
    const canvas = canvasRef.current!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      // No WebGL (old device, disabled GPU): leave the card without the 3D cluster instead of breaking the page.
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;

    const camera = new THREE.PerspectiveCamera(36, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 11);
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-5, 8, 7);
    scene.add(key, new THREE.AmbientLight(0xffffff, 0.25));

    let viewW = 10;
    let viewH = 6;
    const updateBounds = () => {
      viewH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * camera.position.z;
      viewW = viewH * (container.clientWidth / Math.max(1, container.clientHeight));
    };
    updateBounds();

    const geometry = new THREE.SphereGeometry(1, 48, 48);
    const materials = [
      new THREE.MeshPhysicalMaterial({ color: '#0a0a0a', roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.08 }), // black gloss
      new THREE.MeshPhysicalMaterial({ color: '#f2f2f0', roughness: 0.35, clearcoat: 0.6 }), // pearl
      new THREE.MeshStandardMaterial({ color: '#ffffff', metalness: 1, roughness: 0.12 }), // chrome
      new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.05, transmission: 1, thickness: 1.6, ior: 1.45 }), // glass
    ];
    const pickMaterial = (r: number) => (r < 0.32 ? materials[0] : r < 0.55 ? materials[1] : r < 0.85 ? materials[2] : materials[3]);

    const balls: Ball[] = [];
    for (let i = 0; i < count; i++) {
      const rand = Math.random();
      const radius = rand < 0.3 ? 0.28 + Math.random() * 0.12 : rand < 0.8 ? 0.42 + Math.random() * 0.18 : 0.66 + Math.random() * 0.22;
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(geometry, pickMaterial(Math.random()));
      mesh.scale.setScalar(radius);
      group.add(mesh);
      scene.add(group);
      const angle = Math.random() * Math.PI * 2;
      const dist = 8 + Math.random() * 4;
      const position = new THREE.Vector3(Math.cos(angle) * dist, Math.sin(angle) * dist, (Math.random() - 0.5) * 2);
      group.position.copy(position);
      balls.push({ id: i, radius, position, velocity: position.clone().multiplyScalar(-0.012), group });
    }

    // Pointer, in world units on the z=0 plane, relative to this card.
    const pointer = { x: 99, y: 99, active: false };
    const onMove = (e: PointerEvent) => {
      const r = container.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - 0.5) * viewW;
      pointer.y = -((e.clientY - r.top) / r.height - 0.5) * viewH;
      pointer.active = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const diff = new THREE.Vector3();
    const delta = new THREE.Vector3();
    const axis = new THREE.Vector3();
    const clock = new THREE.Clock();
    let frame = 0;
    let visible = false;

    const step = () => {
      const t = clock.getElapsedTime();
      const entrance = easeOutCubic(clamp01(t / 2.4));
      const pull = 0.0035 * (1 + (1 - entrance) * 5);

      for (const b of balls) {
        b.velocity.x += Math.sin(t * 0.4 + b.id * 1.5) * 0.0005 * b.radius;
        b.velocity.y += Math.cos(t * 0.5 + b.id * 1.2) * 0.0005 * b.radius;
        b.velocity.x += -b.position.x * pull * 0.45;
        b.velocity.y += -(b.position.y + viewH * 0.12) * pull * 1.5;
        b.velocity.z += -b.position.z * pull * 1.6;
        if (pointer.active) {
          diff.set(b.position.x - pointer.x, b.position.y - pointer.y, b.position.z);
          const d = diff.length();
          if (d < 3 && d > 0.0001) {
            const k = 1 - d / 3;
            diff.normalize();
            diff.z *= 0.15;
            b.velocity.addScaledVector(diff, k * k * 0.09);
          }
        }
        b.velocity.multiplyScalar(0.91);
        b.position.add(b.velocity);
      }

      for (let s = 0; s < 3; s++) {
        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const a = balls[i];
            const c = balls[j];
            diff.subVectors(c.position, a.position);
            const d = diff.length();
            const min = a.radius + c.radius;
            if (d < min && d > 0.001) {
              diff.multiplyScalar((min - d) * 0.5 * 0.3 / d);
              a.position.sub(diff);
              c.position.add(diff);
            }
          }
        }
      }

      const xB = viewW / 2;
      const yB = viewH / 2;
      for (const b of balls) {
        const r = b.radius;
        if (Math.abs(b.position.x) > xB - r) {
          b.position.x = Math.sign(b.position.x) * (xB - r);
          b.velocity.x *= -0.3;
        }
        if (Math.abs(b.position.y) > yB - r) {
          b.position.y = Math.sign(b.position.y) * (yB - r);
          b.velocity.y *= -0.3;
        }
        delta.copy(b.position).sub(b.group.position);
        if (delta.lengthSq() > 1e-6) {
          axis.set(delta.y, -delta.x, 0).normalize();
          b.group.rotateOnWorldAxis(axis, (delta.length() / r) * 0.9);
        }
        b.group.position.copy(b.position);
      }
    };

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (!visible) return;
      if (!reduced) step();
      renderer.render(scene, camera);
    };
    if (reduced) {
      // Settle the cluster once, then show a still frame.
      for (let i = 0; i < 400; i++) step();
    }
    loop();

    const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { rootMargin: '100px' });
    io.observe(container);
    const ro = new ResizeObserver(() => {
      camera.aspect = container.clientWidth / Math.max(1, container.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight, false);
      updateBounds();
    });
    ro.observe(container);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      geometry.dispose();
      materials.forEach((m) => m.dispose());
      envTexture.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [count]);

  return (
    <div ref={containerRef} className={`absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />
    </div>
  );
}
