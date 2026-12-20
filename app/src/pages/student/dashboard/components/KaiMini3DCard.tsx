import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useLanguage } from "../../../../context/LanguageContext";
import { buildKaiModel } from "../../../../components/three/buildKaiMesh";
import type { KaiMood } from "../../../../components/three/kaiTextures";

const MOODS: KaiMood[] = ["happy", "curious", "wink", "excited"];

const ENCOURAGEMENTS = {
  en: [
    "You've got this! Keep exploring.",
    "Every chapter brings you closer!",
    "Curiosity makes a great historian.",
    "Proud of your journey so far!",
    "Ready for another ancient discovery?",
  ],
  fil: [
    "Kaya mo 'yan! Magpatuloy lang.",
    "Bawat kabanata ay bagong tagumpay!",
    "Magandang tanong, magandang pag-unlad!",
    "Ipinagmamalaki ko ang iyong sipag!",
    "Handa na ba sa susunod na tuklas?",
  ],
} as const;

const MODEL_VERSION = 8;

function KaiMini3DCard() {
  const { language } = useLanguage();
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const moodRef = useRef<KaiMood>("happy");
  const waveUntilRef = useRef(0);
  const modelRef = useRef<ReturnType<typeof buildKaiModel> | null>(null);

  const [msgIdx, setMsgIdx] = useState(0);
  const [mood, setMood] = useState<KaiMood>("happy");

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
    const host = canvasHostRef.current;
    if (!host) return;

    const width = host.clientWidth || 184;
    const height = host.clientHeight || 204;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 40);
    camera.position.set(0, 0.34, 6.2);
    camera.lookAt(0, 0.16, 0);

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
    model.kaiGroup.scale.setScalar(0.8);
    model.kaiGroup.position.y = 0.0;
    scene.add(model.kaiGroup);
    modelRef.current = model;

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      const targetYaw = pointerRef.current.x * 0.45;
      const targetPitch = pointerRef.current.y * 0.18;

      model.kaiGroup.rotation.y +=
        (targetYaw - model.kaiGroup.rotation.y) * 0.08;
      model.headGroup.rotation.y +=
        (targetYaw * 0.55 - model.headGroup.rotation.y) * 0.12;
      model.headGroup.rotation.x +=
        (targetPitch - model.headGroup.rotation.x) * 0.12;

      model.kaiGroup.position.y = Math.sin(t * 2.2) * 0.045;
      model.hoverRing.scale.setScalar(0.95 + Math.sin(t * 3.2) * 0.07);

      // Exact wave formula from KaiMascotCanvas (oscillate cleanly around 0)
      const isWaving = performance.now() < waveUntilRef.current;
      const rightWaveTarget = isWaving
        ? Math.sin(t * 14) * 0.38
        : Math.sin(t * 2.2) * 0.08;
      const leftIdleTarget = -Math.sin(t * 2.2) * 0.06;

      model.rightArmPivot.rotation.z +=
        (rightWaveTarget - model.rightArmPivot.rotation.z) * 0.18;
      model.leftArmPivot.rotation.z +=
        (leftIdleTarget - model.leftArmPivot.rotation.z) * 0.14;

      renderer.render(scene, camera);
    };

    const observer = new ResizeObserver(() => {
      const w = host.clientWidth || 184;
      const h = host.clientHeight || 204;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    observer.observe(host);

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      model.dispose();
      modelRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [MODEL_VERSION]);

  const handleClick = () => {
    const otherMoods = MOODS.filter((m) => m !== mood);
    const nextMood = otherMoods[Math.floor(Math.random() * otherMoods.length)];
    moodRef.current = nextMood;
    setMood(nextMood);

    const model = modelRef.current;
    if (model) {
      model.faceMat.map = model.faceTextures[nextMood];
      model.faceMat.needsUpdate = true;
    }

    waveUntilRef.current = performance.now() + 1400;
    setMsgIdx((prev) => (prev + 1) % ENCOURAGEMENTS.en.length);
  };

  const message = ENCOURAGEMENTS[language][msgIdx];

  return (
    <button
      type="button"
      data-anime
      onClick={handleClick}
      className="group relative h-full min-h-[136px] w-full text-left overflow-hidden rounded-2xl bg-gradient-to-br from-[#FDF9F6] via-white to-[#F4E7DA]/70 border border-[#4C2C17]/12 hover:-translate-y-0.5 hover:border-[#4C2C17]/35 hover:shadow-lg hover:shadow-[#4C2C17]/8 active:scale-[0.985] transition-all duration-300 cursor-pointer flex items-stretch"
    >
      {/* Solid cohesive espresso top accent bar matching StatCard slot 4 */}
      <span
        aria-hidden="true"
        className="absolute top-0 inset-x-0 z-10 h-[3px] bg-[#4C2C17] opacity-80 group-hover:opacity-100 transition-opacity"
      />

      {/* Layout spacer that keeps card geometry compact while canvas bleeds wider */}
      <div className="relative w-[42%] min-w-[108px] shrink-0">
        <div
          ref={canvasHostRef}
          className="pointer-events-none absolute -left-5 -top-6 -bottom-6 w-[164px] select-none"
        />
      </div>

      <div className="relative z-10 flex-1 min-w-0 pr-4 pl-2 py-4 flex items-center">
        <p className="text-[13px] font-semibold text-[#4C2C17] leading-snug">
          {message}
        </p>
      </div>
    </button>
  );
}

export default KaiMini3DCard;
