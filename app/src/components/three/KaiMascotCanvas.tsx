import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { MessageCircleHeart } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { buildKaiModel } from "./buildKaiMesh";
import type { KaiMood } from "./kaiTextures";

const KAI_STATES: Array<{
  mood: KaiMood;
  label: { en: string; fil: string };
  message: { en: string; fil: string };
}> = [
  {
    mood: "happy",
    label: { en: "Happy", fil: "Masaya" },
    message: {
      en: "Magandang araw! I'm KAI — ready to explore ancient civilizations with you!",
      fil: "Magandang araw! Ako si KAI — handang sumama sa iyong paglalakbay sa kasaysayan!",
    },
  },
  {
    mood: "curious",
    label: { en: "Curious", fil: "Mausisa" },
    message: {
      en: "Did you know Sumerian scribes pressed cuneiform onto clay over 5,000 years ago?",
      fil: "Alam mo ba? Gumamit ng cuneiform sa luwad ang mga Sumerian 5,000 taon na ang nakalipas!",
    },
  },
  {
    mood: "wink",
    label: { en: "Playful", fil: "Masigla" },
    message: {
      en: "Share 50+ characters in any chapter's Reflection Journal and I'll send custom feedback!",
      fil: "Magsulat ng 50+ karakter sa Reflection Journal at bibigyan kita ng makabuluhang puna!",
    },
  },
  {
    mood: "excited",
    label: { en: "Excited", fil: "Sabik" },
    message: {
      en: "Ace all 4 civilization quizzes to unlock the Grand Master of KASAYSAI achievement!",
      fil: "Sagutan ang 4 na pagsusulit upang makuha ang Achievement na Grand Master of KASAYSAI!",
    },
  },
];

const MODEL_VERSION = 2;

function KaiMascotCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const bounceRef = useRef(0);
  const waveRef = useRef(0);
  const faceMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const faceTexturesRef = useRef<Record<KaiMood, THREE.CanvasTexture> | null>(null);

  const stateIdxRef = useRef(0);
  const [stateIdx, setStateIdx] = useState(0);
  const [isBodyHovered, setIsBodyHovered] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const { pick } = useLanguage();

  const pickRandomOtherMood = useCallback(() => {
    const current = stateIdxRef.current;
    const pool = KAI_STATES.map((_, i) => i).filter((i) => i !== current);
    const next = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    stateIdxRef.current = next;
    setStateIdx(next);
    bounceRef.current = 1;
    waveRef.current = 1;
    const mood = KAI_STATES[next].mood;
    if (faceMatRef.current && faceTexturesRef.current) {
      faceMatRef.current.map = faceTexturesRef.current[mood];
      faceMatRef.current.needsUpdate = true;
    }
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      38,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.15, 5.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff7ed, 1.05));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
    keyLight.position.set(3.5, 5, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x38bdf8, 1.6, 12);
    rimLight.position.set(-3, -1.2, 3);
    scene.add(rimLight);
    const warmFill = new THREE.PointLight(0xe2af63, 1.0, 10);
    warmFill.position.set(2.5, 2, 2);
    scene.add(warmFill);

    const kai = buildKaiModel("happy");
    kai.kaiGroup.position.y = -0.1;
    scene.add(kai.kaiGroup);
    faceMatRef.current = kai.faceMat;
    faceTexturesRef.current = kai.faceTextures;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const pointer = { x: 0, y: 0 };
    let bodyHovered = false;
    const dom = renderer.domElement;

    const hitTestKaiBody = (e: PointerEvent): boolean => {
      const rect = dom.getBoundingClientRect();
      pointerNdc.set(
        ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
        -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1)
      );
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(kai.kaiGroup.children, true);
      return hits.length > 0;
    };

    const handleMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.x = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      pointer.y = THREE.MathUtils.clamp(ny, -1.2, 1.2);

      const insideCanvas =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      const hitNow = insideCanvas && hitTestKaiBody(e);
      if (hitNow && !bodyHovered) {
        bodyHovered = true;
        setIsBodyHovered(true);
        pickRandomOtherMood();
      } else if (!hitNow && bodyHovered) {
        bodyHovered = false;
        setIsBodyHovered(false);
      }
    };

    const handleCanvasClick = (e: PointerEvent) => {
      if (hitTestKaiBody(e)) {
        pickRandomOtherMood();
      }
    };

    window.addEventListener("pointermove", handleMove);
    dom.addEventListener("click", handleCanvasClick as unknown as EventListener);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animateFrame = () => {
      const tSec = clock.getElapsedTime();
      bounceRef.current = THREE.MathUtils.lerp(bounceRef.current, 0, 0.065);
      waveRef.current = THREE.MathUtils.lerp(waveRef.current, 0, 0.04);

      kai.kaiGroup.position.y =
        -0.08 + Math.sin(tSec * 2.1) * 0.1 + bounceRef.current * 0.26;
      kai.hoverRing.scale.setScalar(0.95 + Math.sin(tSec * 3.2) * 0.08);
      kai.rightArmPivot.rotation.z =
        Math.sin(tSec * 2.2) * 0.08 + Math.sin(tSec * 14) * waveRef.current * 0.38;

      kai.headGroup.rotation.y = THREE.MathUtils.lerp(
        kai.headGroup.rotation.y,
        pointer.x * 0.45,
        0.08
      );
      kai.headGroup.rotation.x = THREE.MathUtils.lerp(
        kai.headGroup.rotation.x,
        -pointer.y * 0.25 - bounceRef.current * 0.14,
        0.08
      );

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animateFrame);
    };

    renderer.render(scene, camera);
    setIsReady(true);
    rafId = window.requestAnimationFrame(animateFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      dom.removeEventListener("click", handleCanvasClick as unknown as EventListener);
      ro.disconnect();
      kai.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [pickRandomOtherMood, MODEL_VERSION]);

  const current = KAI_STATES[stateIdx];

  return (
    <div className="relative flex flex-col items-center gap-3">
      <div className="relative w-full h-[310px] sm:h-[345px]">
        {!isReady && (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 pointer-events-none"
          >
            <div className="w-36 h-10 rounded-full ks-skeleton" />
            <div className="w-28 h-24 rounded-full ks-skeleton" />
            <div className="w-24 h-16 rounded-2xl ks-skeleton" />
          </div>
        )}
        <div
          ref={mountRef}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              pickRandomOtherMood();
            }
          }}
          aria-label="KAI 3D AI Mascot — hover or click KAI to change expression and greeting"
          className={`w-full h-full select-none rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#016180]/40 transition-opacity duration-300 ${
            isReady ? "opacity-100" : "opacity-0"
          } ${isBodyHovered ? "cursor-pointer" : "cursor-default"}`}
        />
      </div>

      {!isReady ? (
        <div
          aria-hidden="true"
          className="w-full max-w-md rounded-2xl bg-[#016180]/15 border border-[#016180]/15 px-4 py-3 flex items-start gap-3"
        >
          <div className="w-9 h-9 rounded-xl ks-skeleton shrink-0" />
          <div className="flex-1 space-y-2 py-0.5">
            <div className="h-3.5 w-full rounded-md ks-skeleton" />
            <div className="h-3.5 w-2/3 rounded-md ks-skeleton" />
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={pickRandomOtherMood}
          className="w-full max-w-md rounded-2xl bg-[#016180] border border-white/15 px-4 py-3 text-left text-[#F8EDE5] hover:bg-[#02536E] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#016180]/40 transition-all duration-300"
        >
          <div key={current.mood} className="ks-card-reveal flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/15 text-[#F8EDE5] flex items-center justify-center shrink-0 mt-0.5">
              <MessageCircleHeart size={18} />
            </div>
            <p className="text-xs sm:text-sm font-medium leading-relaxed text-[#F8EDE5]/95">
              {pick(current.message)}
            </p>
          </div>
        </button>
      )}
    </div>
  );
}

export default KaiMascotCanvas;
