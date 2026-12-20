import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const CIVILIZATION_FACETS = [
  {
    name: { en: "Mesopotamia", fil: "Mesopotamia" },
    era: "3500 BCE",
    fact: {
      en: "Cuneiform clay tablets & the Great Ziggurat of Ur",
      fil: "Tabletang cuneiform at ang Dakilang Ziggurat ng Ur",
    },
    color: 0x8c5c47,
  },
  {
    name: { en: "Ancient Egypt", fil: "Sinaunang Ehipto" },
    era: "3100 BCE",
    fact: {
      en: "Pyramids of Giza, hieroglyphs & the Gift of the Nile",
      fil: "Mga Piramide ng Giza, hieroglyphics at Handog ng Nilo",
    },
    color: 0xd4a259,
  },
  {
    name: { en: "Indus Valley", fil: "Lambak ng Indus" },
    era: "2600 BCE",
    fact: {
      en: "Mohenjo-daro grid streets & ancient civic drainage",
      fil: "Grid pattern ng Mohenjo-daro at sistemang paagusan",
    },
    color: 0x4a8cb0,
  },
  {
    name: { en: "Ancient China", fil: "Sinaunang Tsina" },
    era: "1600 BCE",
    fact: {
      en: "Yellow River dynasties, papermaking & the Silk Road",
      fil: "Mga dinastiya ng Huang He, papel at ang Silk Road",
    },
    color: 0x016180,
  },
];

function HeroArtifactCanvas() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const pulseRef = useRef(0);
  const colorTargetRef = useRef(new THREE.Color(CIVILIZATION_FACETS[0].color));
  const [activeIndex, setActiveIndex] = useState(0);
  const { pick, t } = useLanguage();

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xf8ede5, 0.9);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff5ec, 1.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x4a8cb0, 2.2, 16);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Inner glowing faceted historical globe
    const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x016180,
      roughness: 0.28,
      metalness: 0.45,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.24, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xf8ede5,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    rootGroup.add(wireMesh);

    // Three interlocking astrolabe rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x8c5c47,
      roughness: 0.3,
      metalness: 0.7,
    });
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.045, 16, 72),
      ringMat1
    );
    ring1.rotation.x = Math.PI * 0.34;
    rootGroup.add(ring1);

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x4a8cb0,
      roughness: 0.25,
      metalness: 0.65,
    });
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.035, 16, 72),
      ringMat2
    );
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.22;
    rootGroup.add(ring2);

    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0x4c2c17,
      roughness: 0.4,
      metalness: 0.55,
    });
    const ring3 = new THREE.Mesh(
      new THREE.TorusGeometry(2.3, 0.022, 12, 72),
      ringMat3
    );
    ring3.rotation.x = Math.PI * 0.48;
    rootGroup.add(ring3);

    // Four civilization orbital relics
    const orbitGroup = new THREE.Group();
    rootGroup.add(orbitGroup);
    const orbGeos: THREE.BufferGeometry[] = [];
    const orbMats: THREE.Material[] = [];

    CIVILIZATION_FACETS.forEach((civ, idx) => {
      const angle = (idx / CIVILIZATION_FACETS.length) * Math.PI * 2;
      const geo = new THREE.OctahedronGeometry(0.18, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: civ.color,
        emissive: civ.color,
        emissiveIntensity: 0.35,
        roughness: 0.2,
        metalness: 0.6,
      });
      orbGeos.push(geo);
      orbMats.push(mat);
      const orb = new THREE.Mesh(geo, mat);
      orb.position.set(
        Math.cos(angle) * 2.05,
        Math.sin(angle * 2) * 0.45,
        Math.sin(angle) * 2.05
      );
      orbitGroup.add(orb);
    });

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.x = THREE.MathUtils.clamp(nx, -1.5, 1.5);
      pointer.y = THREE.MathUtils.clamp(ny, -1.5, 1.5);
    };
    window.addEventListener("pointermove", handlePointerMove);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animateFrame = () => {
      const elapsed = clock.getElapsedTime();
      const boost = pulseRef.current;
      pulseRef.current = THREE.MathUtils.lerp(pulseRef.current, 0, 0.05);

      coreMat.color.lerp(colorTargetRef.current, 0.06);
      const scale = 1 + boost * 0.14;
      coreMesh.scale.setScalar(scale);
      wireMesh.scale.setScalar(scale * 1.02);

      coreMesh.rotation.y += 0.005 + boost * 0.06;
      coreMesh.rotation.x += 0.002;
      wireMesh.rotation.y -= 0.004;
      ring1.rotation.z += 0.004 + boost * 0.04;
      ring2.rotation.z -= 0.003 + boost * 0.03;
      ring3.rotation.y += 0.0025;
      orbitGroup.rotation.y = elapsed * 0.45 + boost * 0.8;

      // Smooth cursor following
      rootGroup.rotation.y = THREE.MathUtils.lerp(
        rootGroup.rotation.y,
        pointer.x * 0.55,
        0.06
      );
      rootGroup.rotation.x = THREE.MathUtils.lerp(
        rootGroup.rotation.x,
        -pointer.y * 0.35,
        0.06
      );

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animateFrame);
    };
    rafId = window.requestAnimationFrame(animateFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ring1.geometry.dispose();
      ringMat1.dispose();
      ring2.geometry.dispose();
      ringMat2.dispose();
      ring3.geometry.dispose();
      ringMat3.dispose();
      orbGeos.forEach((g) => g.dispose());
      orbMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleInteract = () => {
    const next = (activeIndex + 1) % CIVILIZATION_FACETS.length;
    setActiveIndex(next);
    pulseRef.current = 1;
    colorTargetRef.current.setHex(CIVILIZATION_FACETS[next].color);
  };

  const currentFacet = CIVILIZATION_FACETS[activeIndex];

  return (
    <div className="relative w-full h-[360px] sm:h-[430px] flex flex-col items-center justify-center">
      <div
        ref={mountRef}
        onClick={handleInteract}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleInteract();
          }
        }}
        aria-label="Interactive 3D Astrolabe — click to cycle ancient civilizations"
        className="w-full h-full cursor-pointer select-none"
      />

      <button
        type="button"
        onClick={handleInteract}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[92%] max-w-sm rounded-2xl bg-white/92 backdrop-blur-md border border-[#4C2C17]/15 px-4 py-2.5 shadow-lg hover:border-[#016180] transition text-left"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#016180]">
            <Sparkles size={14} className="text-[#8C5C47]" />
            {pick(currentFacet.name)} · {currentFacet.era}
          </span>
          <span className="text-[10px] font-mono text-[#4C2C17]/55">
            {activeIndex + 1}/4
          </span>
        </div>
        <p className="text-xs text-[#4C2C17]/80 mt-0.5 line-clamp-1">
          {pick(currentFacet.fact)}
        </p>
        <p className="text-[10px] text-[#8C5C47] font-semibold mt-1">
          {t.landing.heroHint}
        </p>
      </button>
    </div>
  );
}

export default HeroArtifactCanvas;
