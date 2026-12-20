import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { MessageCircleHeart } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const KAI_GREETINGS = [
  {
    en: "Hi! I'm KAI — ready to reflect on ancient history together?",
    fil: "Kumusta! Ako si KAI — handa ka na bang magnilay sa kasaysayan?",
  },
  {
    en: "Fun fact: Sumerian scribes wrote on clay over 5,000 years ago!",
    fil: "Alam mo ba? Nagsulat na sa luwad ang mga Sumerian 5,000 taon na ang nakalipas!",
  },
  {
    en: "Write 50+ characters in your Reflection Journal and I'll send custom feedback!",
    fil: "Magsulat ng 50+ karakter sa Reflection Journal at bibigyan kita ng puna!",
  },
];

function KaiMascotCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const bounceRef = useRef(0);
  const [greetingIdx, setGreetingIdx] = useState(0);
  const { pick, t } = useLanguage();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      50
    );
    camera.position.z = 4.6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf8ede5, 1.0));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);
    const warmLight = new THREE.PointLight(0x8c5c47, 1.6, 12);
    warmLight.position.set(-3, -1, 3);
    scene.add(warmLight);

    const kaiGroup = new THREE.Group();
    scene.add(kaiGroup);

    const headGroup = new THREE.Group();
    kaiGroup.add(headGroup);

    // Friendly rounded ceramic-teal head shell
    const headGeo = new THREE.SphereGeometry(1.05, 32, 32);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x016180,
      roughness: 0.25,
      metalness: 0.35,
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headMesh.scale.set(1.06, 0.94, 0.95);
    headGroup.add(headMesh);

    // Warm cream faceplate bezel
    const visorGeo = new THREE.BoxGeometry(1.42, 0.68, 0.35);
    const visorMat = new THREE.MeshStandardMaterial({
      color: 0x4c2c17,
      roughness: 0.2,
      metalness: 0.5,
    });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 0.04, 0.82);
    headGroup.add(visor);

    // Expressive glowing steel-blue eyes
    const eyeGeo = new THREE.SphereGeometry(0.14, 20, 20);
    const eyeMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x4a8cb0,
      emissiveIntensity: 1.1,
    });
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.34, 0.07, 0.98);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.34, 0.07, 0.98);
    headGroup.add(leftEye, rightEye);

    // Ear pods
    const earGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.16, 20);
    const earMat = new THREE.MeshStandardMaterial({
      color: 0xf8ede5,
      roughness: 0.3,
      metalness: 0.3,
    });
    const leftEar = new THREE.Mesh(earGeo, earMat);
    leftEar.rotation.z = Math.PI / 2;
    leftEar.position.set(-1.12, 0.02, 0);
    const rightEar = new THREE.Mesh(earGeo, earMat);
    rightEar.rotation.z = Math.PI / 2;
    rightEar.position.set(1.12, 0.02, 0);
    headGroup.add(leftEar, rightEar);

    // Floating terracotta scholar halo
    const haloGeo = new THREE.TorusGeometry(0.75, 0.055, 16, 48);
    const haloMat = new THREE.MeshStandardMaterial({
      color: 0x8c5c47,
      emissive: 0x8c5c47,
      emissiveIntensity: 0.25,
      roughness: 0.25,
      metalness: 0.7,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI / 2.2;
    halo.position.set(0, 1.25, 0);
    headGroup.add(halo);

    // Floating torso pod below head
    const bodyGeo = new THREE.CapsuleGeometry(0.42, 0.35, 12, 24);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xf8ede5,
      roughness: 0.35,
      metalness: 0.2,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    bodyMesh.position.set(0, -1.28, 0);
    kaiGroup.add(bodyMesh);

    const pointer = { x: 0, y: 0 };
    const handleMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.x = THREE.MathUtils.clamp(nx, -1.3, 1.3);
      pointer.y = THREE.MathUtils.clamp(ny, -1.3, 1.3);
    };
    window.addEventListener("pointermove", handleMove);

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
      bounceRef.current = THREE.MathUtils.lerp(bounceRef.current, 0, 0.07);

      kaiGroup.position.y = Math.sin(tSec * 2.2) * 0.12 + bounceRef.current * 0.35;
      halo.rotation.z = tSec * 0.9;

      headGroup.rotation.y = THREE.MathUtils.lerp(
        headGroup.rotation.y,
        pointer.x * 0.55,
        0.09
      );
      headGroup.rotation.x = THREE.MathUtils.lerp(
        headGroup.rotation.x,
        -pointer.y * 0.35 - bounceRef.current * 0.22,
        0.09
      );

      // Gentle blink every ~4s
      const blinkWave = Math.sin(tSec * 1.5);
      const eyeScaleY = blinkWave > 0.985 ? 0.15 : 1;
      leftEye.scale.y = eyeScaleY;
      rightEye.scale.y = eyeScaleY;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animateFrame);
    };
    rafId = window.requestAnimationFrame(animateFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      ro.disconnect();
      [headGeo, visorGeo, eyeGeo, earGeo, haloGeo, bodyGeo].forEach((g) => g.dispose());
      [headMat, visorMat, eyeMat, earMat, haloMat, bodyMat].forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleSayHello = () => {
    bounceRef.current = 1;
    setGreetingIdx((prev) => (prev + 1) % KAI_GREETINGS.length);
  };

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={mountRef}
        onClick={handleSayHello}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleSayHello();
          }
        }}
        aria-label="KAI 3D AI Mascot — click to say hello"
        className="w-full h-[300px] sm:h-[340px] cursor-pointer select-none"
      />

      <button
        type="button"
        onClick={handleSayHello}
        className="max-w-md w-full rounded-2xl bg-white border border-[#4A8CB0]/35 px-4 py-3 hover:border-[#016180] hover:shadow-md transition text-left flex items-start gap-3"
      >
        <div className="w-9 h-9 rounded-xl bg-[#016180] text-[#F8EDE5] flex items-center justify-center shrink-0 mt-0.5">
          <MessageCircleHeart size={18} />
        </div>
        <div>
          <p className="text-sm font-semibold text-[#4C2C17]">
            {pick(KAI_GREETINGS[greetingIdx])}
          </p>
          <p className="text-[11px] text-[#8C5C47] font-semibold mt-1">
            {t.landing.kaiClickHint}
          </p>
        </div>
      </button>
    </div>
  );
}

export default KaiMascotCanvas;
