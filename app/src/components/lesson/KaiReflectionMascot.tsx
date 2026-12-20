import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";
import { buildKaiModel } from "../three/buildKaiMesh";
import type { KaiMood } from "../three/kaiTextures";

interface KaiReflectionMascotProps {
  mood: KaiMood;
  isThinking: boolean;
  waveTrigger: number;
  cardRef: RefObject<HTMLElement | null>;
}

const MODEL_VERSION = 2;

function KaiReflectionMascot({
  mood,
  isThinking,
  waveTrigger,
  cardRef,
}: KaiReflectionMascotProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const modelRef = useRef<ReturnType<typeof buildKaiModel> | null>(null);
  const moodRef = useRef<KaiMood>(mood);
  const thinkingRef = useRef(isThinking);
  const waveUntilRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    moodRef.current = mood;
    const model = modelRef.current;
    if (model) {
      model.faceMat.map = model.faceTextures[mood];
      model.faceMat.needsUpdate = true;
    }
  }, [mood]);

  useEffect(() => {
    thinkingRef.current = isThinking;
  }, [isThinking]);

  useEffect(() => {
    if (waveTrigger > 0) {
      waveUntilRef.current = performance.now() + 1800;
    }
  }, [waveTrigger]);

  // Cursor-following strictly scoped to the Reflection card bounds
  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      pointerRef.current = {
        x: THREE.MathUtils.clamp(nx, -1, 1),
        y: THREE.MathUtils.clamp(ny, -1, 1),
        active: true,
      };
    };

    const handleLeave = () => {
      pointerRef.current = { x: 0, y: 0, active: false };
    };

    card.addEventListener("pointermove", handleMove);
    card.addEventListener("pointerleave", handleLeave);
    return () => {
      card.removeEventListener("pointermove", handleMove);
      card.removeEventListener("pointerleave", handleLeave);
    };
  }, [cardRef]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const width = host.clientWidth || 168;
    const height = host.clientHeight || 168;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
    camera.position.set(0, 0.28, 5.05);
    camera.lookAt(0, 0.12, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xfef6ee, 0x6b4b38, 1.35));
    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.45);
    keyLight.position.set(3.2, 4.2, 4.6);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x7cc7df, 0.7);
    rimLight.position.set(-3.5, 2.2, -2.5);
    scene.add(rimLight);

    const model = buildKaiModel(moodRef.current);
    model.kaiGroup.scale.setScalar(0.95);
    model.kaiGroup.position.y = -0.22;
    scene.add(model.kaiGroup);
    modelRef.current = model;

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const thinking = thinkingRef.current;
      const isWaving = performance.now() < waveUntilRef.current;

      const targetYaw = thinking
        ? Math.sin(t * 3.8) * 0.28
        : pointerRef.current.active
          ? pointerRef.current.x * 0.48
          : 0;
      const targetPitch = thinking
        ? Math.sin(t * 5.2) * 0.12 - 0.06
        : pointerRef.current.active
          ? pointerRef.current.y * 0.2
          : 0;

      model.kaiGroup.rotation.y +=
        (targetYaw * 0.72 - model.kaiGroup.rotation.y) * 0.09;
      model.headGroup.rotation.y +=
        (targetYaw * 0.55 - model.headGroup.rotation.y) * 0.12;
      model.headGroup.rotation.x +=
        (targetPitch - model.headGroup.rotation.x) * 0.12;

      const bobAmp = thinking ? 0.08 : moodRef.current === "excited" ? 0.065 : 0.035;
      const bobSpeed = thinking ? 6.0 : moodRef.current === "excited" ? 4.2 : 2.2;
      model.kaiGroup.position.y = -0.22 + Math.sin(t * bobSpeed) * bobAmp;
      model.hoverRing.scale.setScalar(
        (thinking ? 1.05 : 0.95) + Math.sin(t * (thinking ? 7.5 : 3.2)) * 0.08
      );

      // Exact tested wave motion from KaiMascotCanvas
      const rightWave = isWaving
        ? Math.sin(t * 14) * 0.38
        : thinking
          ? Math.sin(t * 8) * 0.18
          : Math.sin(t * 2.2) * 0.08;
      const leftIdle = thinking
        ? -Math.sin(t * 8) * 0.16
        : -Math.sin(t * 2.2) * 0.06;

      model.rightArmPivot.rotation.z +=
        (rightWave - model.rightArmPivot.rotation.z) * 0.2;
      model.leftArmPivot.rotation.z +=
        (leftIdle - model.leftArmPivot.rotation.z) * 0.16;

      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(() => {
      const w = host.clientWidth || 152;
      const h = host.clientHeight || 152;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    observer.observe(host);

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      model.dispose();
      modelRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [MODEL_VERSION]);

  return (
    <div
      ref={hostRef}
      className="w-[156px] h-[142px] sm:w-[172px] sm:h-[148px] shrink-0 select-none self-end -mb-[1px]"
    />
  );
}

export default KaiReflectionMascot;
