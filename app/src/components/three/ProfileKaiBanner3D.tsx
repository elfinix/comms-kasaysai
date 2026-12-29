import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildKaiModel } from "./buildKaiMesh";
import type { KaiMood } from "./kaiTextures";

const MOODS: KaiMood[] = ["happy", "curious", "wink", "excited"];

interface ProfileKaiBanner3DProps {
  className?: string;
}

/**
 * Half-body interactive 3D KAI peeking from the right side of the Espresso
 * profile banner. Parent banner uses `overflow-hidden`, clipping KAI's lower
 * body cleanly behind the cream Personal Details section below.
 */
function ProfileKaiBanner3D({ className = "" }: ProfileKaiBanner3DProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const moodRef = useRef<KaiMood>("happy");
  const waveUntilRef = useRef(0);
  const modelRef = useRef<ReturnType<typeof buildKaiModel> | null>(null);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const w = Math.max(1, window.innerWidth);
      const h = Math.max(1, window.innerHeight);
      pointerRef.current.x = (e.clientX / w) * 2 - 1;
      pointerRef.current.y = (e.clientY / h) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const width = host.clientWidth || 168;
    const height = host.clientHeight || 136;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 40);
    // Aimed slightly upward so KAI's upper body & salakot fill the banner
    // while his lower body sits cleanly behind the bottom cream edge
    camera.position.set(0, 0.62, 5.1);
    camera.lookAt(0, 0.42, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xfef6ee, 0x6b4b38, 1.4));
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.5);
    keyLight.position.set(3.2, 4.2, 4.6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xe3b261, 0.85);
    rimLight.position.set(-3.4, 2.2, -2.5);
    scene.add(rimLight);

    const model = buildKaiModel(moodRef.current);
    model.kaiGroup.scale.setScalar(0.95);
    // Lower KAI slightly so his waist/back tuck behind the cream seam
    model.kaiGroup.position.set(0, -0.34, 0);
    model.hoverRing.visible = false;
    scene.add(model.kaiGroup);
    modelRef.current = model;

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const targetYaw = pointerRef.current.x * 0.4 - 0.18;
      const targetPitch = pointerRef.current.y * 0.16;

      model.kaiGroup.rotation.y +=
        (targetYaw - model.kaiGroup.rotation.y) * 0.08;
      model.headGroup.rotation.y +=
        (targetYaw * 0.45 - model.headGroup.rotation.y) * 0.12;
      model.headGroup.rotation.x +=
        (targetPitch - model.headGroup.rotation.x) * 0.12;

      model.kaiGroup.position.y = -0.34 + Math.sin(t * 2.1) * 0.04;

      const isWaving = performance.now() < waveUntilRef.current;
      const rightWaveTarget = isWaving
        ? Math.sin(t * 14) * 0.42
        : Math.sin(t * 2.2) * 0.08;
      const leftIdleTarget = -Math.sin(t * 2.2) * 0.06;

      model.rightArmPivot.rotation.z +=
        (rightWaveTarget - model.rightArmPivot.rotation.z) * 0.18;
      model.leftArmPivot.rotation.z +=
        (leftIdleTarget - model.leftArmPivot.rotation.z) * 0.14;

      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(() => {
      const w = host.clientWidth || 168;
      const h = host.clientHeight || 136;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    observer.observe(host);

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleInteract = () => {
    waveUntilRef.current = performance.now() + 1800;
    const pool = MOODS.filter((m) => m !== moodRef.current);
    const next = pool[Math.floor(Math.random() * pool.length)] ?? "excited";
    moodRef.current = next;
    const model = modelRef.current;
    if (model) {
      model.faceMat.map = model.faceTextures[next];
      model.faceMat.needsUpdate = true;
    }
  };

  return (
    <div
      ref={hostRef}
      role="button"
      tabIndex={0}
      onClick={handleInteract}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleInteract();
        }
      }}
      title="Say hi to KAI!"
      aria-label="Interactive 3D KAI mascot"
      className={`hidden sm:block absolute right-3 bottom-0 w-[164px] h-[138px] z-[5] cursor-pointer select-none ${className}`}
    />
  );
}

export default ProfileKaiBanner3D;
