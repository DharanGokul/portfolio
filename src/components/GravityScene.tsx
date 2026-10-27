import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type Props = {
  color: string;
  started: boolean;
  // Normalised scroll progress (0 → ~3.4) written by the page on scroll.
  progressRef: React.MutableRefObject<number>;
  // Smoothed scroll speed (px/frame) — drives the camera's cinematic roll and lens breathing.
  velocityRef?: React.MutableRefObject<number>;
  onReady?: () => void;
};

type Role = 'pastel' | 'light' | 'medium' | 'deep' | 'glass';
const ROLES: Role[] = ['pastel', 'light', 'medium', 'deep', 'glass'];
const BASE_FOV = 38;

const PALETTE_HEX: Record<string, Record<Role, string>> = {
  '#10b981': { pastel: '#ECFDF5', light: '#6EE7B7', medium: '#10B981', deep: '#047857', glass: '#34D399' },
  '#6366f1': { pastel: '#EEF2FF', light: '#A5B4FC', medium: '#6366F1', deep: '#4338CA', glass: '#818CF8' },
  '#0ea5e9': { pastel: '#F0F9FF', light: '#7DD3FC', medium: '#0EA5E9', deep: '#0369A1', glass: '#38BDF8' },
  '#2563eb': { pastel: '#EFF6FF', light: '#93C5FD', medium: '#2563EB', deep: '#1D4ED8', glass: '#3B82F6' },
};

const getPalette = (base: string) => {
  const hex = PALETTE_HEX[base.toLowerCase()] ?? PALETTE_HEX['#2563eb'];
  return Object.fromEntries(ROLES.map((r) => [r, new THREE.Color(hex[r])])) as Record<Role, THREE.Color>;
};

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const inHeart = (x: number, y: number) => {
  const a = x * x + y * y - 1;
  return a * a * a - x * x * y * y * y <= 0;
};

type Ball = {
  id: number;
  radius: number;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  meshGroup: THREE.Group;
  sphere: THREE.Mesh;
  material: THREE.MeshPhysicalMaterial;
  role: Role;
  isGlass: boolean;
  visualScale: number;
  shapeTarget: THREE.Vector3;
};

export default function GravityScene({ color, started, progressRef, velocityRef, onReady }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startedRef = useRef(started);
  const onReadyRef = useRef(onReady);
  startedRef.current = started;
  onReadyRef.current = onReady;

  useEffect(() => {
    const container = containerRef.current!;
    const canvas = canvasRef.current!;

    const mousePos = { x: 99, y: 99, isDown: false };
    const onPointerMove = (e: PointerEvent) => {
      mousePos.x = (e.clientX / window.innerWidth) * 2 - 1;
      mousePos.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onDown = () => (mousePos.isDown = true);
    const onUp = () => (mousePos.isDown = false);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(BASE_FOV, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 11);

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const hemiLight = new THREE.HemisphereLight(0xffffff, new THREE.Color(color), 1.6);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
    keyLight.position.set(-6, 10, 8);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xffffff, 1.25);
    rimLight.position.set(8, 7, -8);
    scene.add(rimLight);
    const frontLight = new THREE.DirectionalLight(0xffffff, 0.4);
    frontLight.position.set(0, 0, 11);
    scene.add(frontLight);

    let viewportWidth = 10;
    let viewportHeight = 6;
    const updateFrustumBounds = () => {
      // Physics bounds use the resting lens, not the momentary breathing FOV.
      const fovRad = THREE.MathUtils.degToRad(BASE_FOV);
      viewportHeight = 2 * Math.tan(fovRad / 2) * camera.position.z;
      viewportWidth = viewportHeight * (container.clientWidth / container.clientHeight);
    };
    updateFrustumBounds();

    const palHero = getPalette(color);
    const palLime = getPalette('#10B981');
    const palPink = getPalette('#6366F1');
    const curPal = Object.fromEntries(ROLES.map((r) => [r, new THREE.Color()])) as Record<Role, THREE.Color>;

    const sphereGeometry = new THREE.SphereGeometry(1, 48, 48);
    const ballCount = window.innerWidth < 768 ? 54 : 96;
    const balls: Ball[] = [];

    for (let i = 0; i < ballCount; i++) {
      const rand = Math.random();
      let radius: number;
      if (rand < 0.3) radius = 0.27 + Math.random() * 0.12;
      else if (rand < 0.8) radius = 0.42 + Math.random() * 0.18;
      else radius = 0.66 + Math.random() * 0.21;

      const isGlass = Math.random() < 0.22;
      let role: Role = 'glass';
      let material: THREE.MeshPhysicalMaterial;
      if (isGlass) {
        material = new THREE.MeshPhysicalMaterial({
          color: palHero.glass,
          roughness: 0.08,
          metalness: 0,
          clearcoat: 1,
          transmission: 0.95,
          ior: 1.485,
          thickness: 2.2,
          specularIntensity: 1,
          transparent: true,
        });
      } else {
        const c = Math.random();
        role = c < 0.25 ? 'pastel' : c < 0.55 ? 'light' : c < 0.85 ? 'medium' : 'deep';
        material = new THREE.MeshPhysicalMaterial({ color: palHero[role], roughness: 0.44, clearcoat: 0.24, transparent: true });
      }

      const group = new THREE.Group();
      const sphere = new THREE.Mesh(sphereGeometry, material);
      sphere.scale.setScalar(radius);
      group.add(sphere);
      scene.add(group);

      balls.push({
        id: i,
        radius,
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        meshGroup: group,
        sphere,
        material,
        role,
        isGlass,
        visualScale: radius,
        shapeTarget: new THREE.Vector3(),
      });
    }

    const meanRadius = balls.reduce((s, b) => s + b.radius, 0) / balls.length;
    let shapeScale = 1;

    const assignHeartTargets = () => {
      const S = Math.min(viewportWidth * 0.3, viewportHeight * 0.27);
      const baseCY = -viewportHeight * 0.03;
      shapeScale = Math.max(0.3, Math.min(1, (S * 0.45) / 2.3 / meanRadius));
      for (const b of balls) {
        let x = 0;
        let y = 0;
        let tries = 0;
        do {
          x = (Math.random() * 2 - 1) * 1.25;
          y = Math.random() * 2.55 - 1.4;
          tries++;
        } while (!inHeart(x, y) && tries < 60);
        b.shapeTarget.set(x * S, (y + 0.12) * S + baseCY, (Math.random() - 0.5) * 0.35);
      }
    };

    const scatterFar = (withInwardVelocity: boolean) => {
      const R = Math.max(viewportWidth, viewportHeight) * 1.5;
      for (const b of balls) {
        const a = Math.random() * Math.PI * 2;
        const px = Math.cos(a) * R * 1.25;
        const py = Math.sin(a) * R * 0.85;
        const pz = (Math.random() - 0.5) * 4;
        b.position.set(px, py, pz);
        b.meshGroup.position.copy(b.position);
        if (withInwardVelocity)
          b.velocity
            .set(-px, -py, -pz)
            .normalize()
            .multiplyScalar(0.08 + Math.random() * 0.05);
        else b.velocity.set(0, 0, 0);
      }
    };

    assignHeartTargets();
    scatterFar(false);

    const params = { rebound: -0.3, mouseRepelForce: 0.05, mouseRepelRadius: 4.4, centerAttractForce: 0.0035 };

    const mouseProjVec = new THREE.Vector3();
    const mouseWorld3D = new THREE.Vector3();
    const updateMouse3D = () => {
      mouseProjVec.set(mousePos.x, mousePos.y, 0.5).unproject(camera);
      const dir = mouseProjVec.sub(camera.position).normalize();
      const distance = -camera.position.z / dir.z;
      mouseWorld3D.copy(camera.position).add(dir.multiplyScalar(distance));
    };

    const clock = new THREE.Clock();
    let localStarted = false;
    let entranceStart = 0;
    let reportedReady = false;
    let frameId = 0;
    let camRoll = 0;
    let camFov = BASE_FOV;

    const diffVec = new THREE.Vector3();
    const collideDiff = new THREE.Vector3();
    const deltaPos = new THREE.Vector3();
    const rotAxis = new THREE.Vector3();
    const prevMouseWorld = new THREE.Vector3();

    const reportReady = () => {
      if (!reportedReady) {
        reportedReady = true;
        onReadyRef.current?.();
      }
    };

    const tick = () => {
      frameId = requestAnimationFrame(tick);
      const time = clock.getElapsedTime();
      updateMouse3D();

      if (startedRef.current && !localStarted) {
        localStarted = true;
        entranceStart = time;
        scatterFar(true);
      }
      if (!localStarted) {
        renderer.render(scene, camera);
        reportReady();
        return;
      }

      const progress = progressRef.current;
      const heroF = 1 - smoothstep(0.3, 0.8, progress);
      const dropRaw = smoothstep(0.4, 0.95, progress);
      const flyF = smoothstep(2.7, 3.45, progress);
      const shapeF = smoothstep(1.4, 2.05, progress) * (1 - smoothstep(2.55, 3.0, progress));
      const dropF = dropRaw * (1 - smoothstep(1.25, 1.75, progress));

      const bLime = smoothstep(0.55, 1.05, progress);
      const bPink = smoothstep(1.4, 1.95, progress);
      for (const role of ROLES) curPal[role].copy(palHero[role]).lerp(palLime[role], bLime).lerp(palPink[role], bPink);
      hemiLight.groundColor.copy(curPal.medium);

      const entranceT = easeOutCubic(clamp01((time - entranceStart) / 2.2));
      const attractionBoost = lerp(7.5, 1, entranceT);
      const isMouseInteracting = Math.abs(mousePos.x) < 0.99 || Math.abs(mousePos.y) < 0.99;

      let mouseSpeed = isMouseInteracting ? mouseWorld3D.distanceTo(prevMouseWorld) : 0;
      if (mouseSpeed > 3) mouseSpeed = 3;
      prevMouseWorld.copy(mouseWorld3D);

      let damping = lerp(0.91, 0.992, dropF);
      damping = lerp(damping, 0.9, shapeF);
      damping = lerp(damping, 0.985, flyF);

      const camZ = camera.position.z;
      const clusterActive = Math.max(heroF, entranceT < 1 ? 1 : 0);

      for (const b of balls) {
        if (heroF > 0.01) {
          b.velocity.x += Math.sin(time * 0.4 + b.id * 1.5) * 0.0004 * b.radius * heroF;
          b.velocity.y += Math.cos(time * 0.5 + b.id * 1.2) * 0.0004 * b.radius * heroF;
          b.velocity.z += Math.sin(time * 0.35 + b.id) * 0.0001 * heroF;
        }

        const clusterStrength = params.centerAttractForce * attractionBoost * clusterActive;
        if (clusterStrength > 0.00001) {
          b.velocity.x += -b.position.x * clusterStrength * 0.38;
          b.velocity.y += -b.position.y * clusterStrength * 1.85;
          b.velocity.z += -b.position.z * clusterStrength * 1.8;
        }

        if (dropF > 0.001) b.velocity.y -= 0.011 * dropF;

        if (shapeF > 0.001) {
          const k = 0.06 * shapeF;
          b.velocity.x += (b.shapeTarget.x - b.position.x) * k;
          b.velocity.y += (b.shapeTarget.y - b.position.y) * k;
          b.velocity.z += (b.shapeTarget.z - b.position.z) * k;
        }

        if (flyF > 0.001) {
          const stagger = (b.id * 0.6180339887) % 1;
          const local = smoothstep(stagger * 0.55, stagger * 0.55 + 0.45, flyF);
          b.velocity.z += 0.05 * local;
        }

        if (isMouseInteracting) {
          diffVec.subVectors(b.position, mouseWorld3D);
          const rawDist = diffVec.length();
          const down = mousePos.isDown;
          const radius = down ? params.mouseRepelRadius * 1.4 : params.mouseRepelRadius;
          const force = down ? params.mouseRepelForce * 1.7 : params.mouseRepelForce;
          if (rawDist < radius && rawDist > 0.0001) {
            const ratio = rawDist / radius;
            const smoothFactor = 1 - ratio * ratio * (3 - 2 * ratio);
            const push = smoothFactor * force * (1 + mouseSpeed * 3.2);
            diffVec.normalize();
            diffVec.z *= 0.12;
            diffVec.normalize();
            b.velocity.addScaledVector(diffVec, push);
          }
        }

        b.velocity.multiplyScalar(damping);
        b.position.add(b.velocity);

        b.material.color.copy(b.isGlass ? curPal.glass : curPal[b.role]);
        b.material.opacity = flyF > 0.001 ? 1 - smoothstep(camZ - 2.6, camZ - 0.3, b.position.z) : 1;

        const targetVis = b.radius * (1 - (1 - shapeScale) * shapeF);
        b.visualScale += (targetVis - b.visualScale) * 0.12;
        b.sphere.scale.setScalar(b.visualScale);
      }

      // Pairwise collisions
      const collideScale = 0.28 * (1 - 0.93 * shapeF) * (1 - flyF);
      for (let step = 0; step < 4; step++) {
        for (let i = 0; i < balls.length; i++) {
          for (let j = i + 1; j < balls.length; j++) {
            const b1 = balls[i];
            const b2 = balls[j];
            collideDiff.subVectors(b2.position, b1.position);
            const dist = collideDiff.length();
            const minDist = b1.visualScale + b2.visualScale;
            if (dist < minDist && dist > 0.001) {
              const overlap = minDist - dist;
              collideDiff.multiplyScalar(1 / dist);
              b1.position.addScaledVector(collideDiff, -overlap * 0.5 * collideScale);
              b2.position.addScaledVector(collideDiff, overlap * 0.5 * collideScale);
            }
          }
        }
      }

      // Viewport boundaries
      const xBound = viewportWidth / 2 - 0.2;
      const topY = viewportHeight / 2 - 0.05;
      const floorY = -viewportHeight / 2 + 0.05;
      const restitution = 0.3 + 0.35 * dropF;

      for (const b of balls) {
        const r = b.visualScale;
        if (b.position.x < -xBound - r) {
          b.position.x = -xBound - r;
          b.velocity.x *= params.rebound;
        } else if (b.position.x > xBound + r) {
          b.position.x = xBound + r;
          b.velocity.x *= params.rebound;
        }
        if (b.position.y - r < floorY) {
          b.position.y = floorY + r;
          if (b.velocity.y < 0) b.velocity.y = -b.velocity.y * restitution;
        }
        if (b.position.y + r > topY) {
          b.position.y = topY - r;
          if (b.velocity.y > 0) b.velocity.y *= params.rebound;
        }

        deltaPos.copy(b.position).sub(b.meshGroup.position);
        if (deltaPos.lengthSq() > 0.000001) {
          rotAxis.set(deltaPos.y, -deltaPos.x, 0).normalize();
          b.meshGroup.rotateOnWorldAxis(rotAxis, (deltaPos.length() / b.radius) * 0.95);
        }
        b.meshGroup.position.copy(b.position);
      }

      // Cinematic camera: slow roll across the page, banking into fast scrolls, lens breathing with speed.
      const v = velocityRef?.current ?? 0;
      const targetRoll = Math.sin(progress * 1.25) * 0.045 + Math.max(-0.05, Math.min(0.05, v * 0.0012));
      camRoll += (targetRoll - camRoll) * 0.06;
      camera.rotation.z = camRoll;
      const targetFov = BASE_FOV + Math.min(5, Math.abs(v) * 0.12);
      if (Math.abs(targetFov - camFov) > 0.01 || Math.abs(camFov - BASE_FOV) > 0.01) {
        camFov += (targetFov - camFov) * 0.08;
        camera.fov = camFov;
        camera.updateProjectionMatrix();
      }

      renderer.render(scene, camera);
      reportReady();
    };
    tick();

    const resizeObserver = new ResizeObserver(() => {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
      updateFrustumBounds();
      assignHeartTargets();
    });
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      sphereGeometry.dispose();
      balls.forEach((b) => b.material.dispose());
      renderer.dispose();
    };
  }, [color, progressRef, velocityRef]);

  return (
    <div ref={containerRef} className="fixed inset-0 z-0 pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
