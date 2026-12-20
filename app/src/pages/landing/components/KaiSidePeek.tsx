import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useLanguage } from "../../../context/LanguageContext";
import { buildKaiModel } from "../../../components/three/buildKaiMesh";

interface KaiSidePeekProps {
  visible: boolean;
}

const PEEK_CONFIG = {
  cameraZ: 5.7,
  tiltZ: -0.46,
  yawY: 0.28,
  modelVersion: 2,
};

/**
 * Large 3D Salakot KAI half-peeking diagonally out from the upper-left edge
 * of the Hero section whenever the user hovers over the "Let's Learn!" CTA.
 */
function KaiSidePeek({ visible }: KaiSidePeekProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const visibleRef = useRef(visible);
  const { language } = useLanguage();

  useEffect(() => {
    visibleRef.current = visible;
  }, [visible]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 40);
    camera.position.set(0, 0.12, PEEK_CONFIG.cameraZ);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xfff7ed, 1.05));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(3, 5, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x38bdf8, 1.6, 12);
    rimLight.position.set(-3, -1, 3);
    scene.add(rimLight);

    const kai = buildKaiModel("happy");
    // Lean diagonally rightward out from the left edge; keep model centered inside canvas so hat never clips
    kai.kaiGroup.rotation.y = PEEK_CONFIG.yawY;
    kai.kaiGroup.rotation.z = PEEK_CONFIG.tiltZ;
    kai.kaiGroup.position.set(0, -0.05, 0);
    kai.hoverRing.visible = false;
    // Tuck inner arm; raise outer arm (pointing right into the Hero) to wave
    kai.leftArmPivot.rotation.z = 0.35;
    scene.add(kai.kaiGroup);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animateFrame = () => {
      const tSec = clock.getElapsedTime();
      if (visibleRef.current) {
        kai.kaiGroup.position.y = -0.05 + Math.sin(tSec * 2.8) * 0.05;
        kai.rightArmPivot.rotation.z = -0.45 + Math.sin(tSec * 11) * 0.36;
        kai.headGroup.rotation.y = 0.14 + Math.sin(tSec * 2.2) * 0.06;
        renderer.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animateFrame);
    };

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animateFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      kai.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [
    PEEK_CONFIG.cameraZ,
    PEEK_CONFIG.tiltZ,
    PEEK_CONFIG.yawY,
    PEEK_CONFIG.modelVersion,
  ]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute left-0 top-[17%] -translate-y-1/2 z-20 select-none"
    >
      <div
        className={`relative flex items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          visible
            ? "-translate-x-[108px] opacity-100"
            : "-translate-x-[120%] opacity-0"
        }`}
      >
        {/* Spacious 340×340 canvas so salakot brim never clips inside WebGL */}
        <div ref={mountRef} className="w-[340px] h-[340px]" />

        {/* Cheerful callout pill on KAI's outer side */}
        <span className="-ml-16 -mt-24 relative z-10 rounded-full bg-[#016180] text-[#F8EDE5] px-3.5 py-1.5 text-xs font-bold tracking-wide whitespace-nowrap border border-white/25">
          {language === "fil" ? "Tara!" : "Let's go!"}
        </span>
      </div>
    </div>
  );
}

export default KaiSidePeek;
