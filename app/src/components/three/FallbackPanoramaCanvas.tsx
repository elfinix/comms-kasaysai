import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Compass, Info, MoveHorizontal } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import type { LessonSlug, PanoramaHotspot } from "../../services/types";

interface FallbackPanoramaCanvasProps {
  themePreset: LessonSlug;
  hotspots: PanoramaHotspot[];
}

const SKY_PALETTES: Record<
  LessonSlug,
  { top: string; mid: string; horizon: string; ground: string; silhouette: string }
> = {
  introduction: {
    top: "#014A63",
    mid: "#4A8CB0",
    horizon: "#E6C9A8",
    ground: "#8C5C47",
    silhouette: "#4C2C17",
  },
  mesopotamia: {
    top: "#1E4B63",
    mid: "#C98D59",
    horizon: "#F2D4A7",
    ground: "#8C5C47",
    silhouette: "#5B361F",
  },
  "ancient-egypt": {
    top: "#0A5A78",
    mid: "#D9A85B",
    horizon: "#F6DFB3",
    ground: "#B68247",
    silhouette: "#6E4726",
  },
  "indus-valley": {
    top: "#0F5B73",
    mid: "#6DA0B8",
    horizon: "#E8D2BE",
    ground: "#9B6751",
    silhouette: "#5A3826",
  },
  "ancient-china": {
    top: "#0E4159",
    mid: "#4A8CB0",
    horizon: "#E7DFD3",
    ground: "#6E5A49",
    silhouette: "#3B281B",
  },
};

function createProceduralEquirectTexture(preset: LessonSlug): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const p = SKY_PALETTES[preset];
  const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  grad.addColorStop(0, p.top);
  grad.addColorStop(0.42, p.mid);
  grad.addColorStop(0.55, p.horizon);
  grad.addColorStop(0.57, p.ground);
  grad.addColorStop(1, "#3A2315");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle celestial sun glow
  const sunGrad = ctx.createRadialGradient(260, 175, 10, 260, 175, 110);
  sunGrad.addColorStop(0, "rgba(255, 248, 224, 0.92)");
  sunGrad.addColorStop(1, "rgba(255, 248, 224, 0)");
  ctx.fillStyle = sunGrad;
  ctx.fillRect(140, 60, 240, 240);

  // Horizon architectural silhouettes matching civilization
  ctx.fillStyle = p.silhouette;
  const baseY = 290;
  if (preset === "ancient-egypt") {
    // Pyramids along horizon
    const peaks = [
      [180, 140, 210],
      [410, 175, 240],
      [760, 115, 180],
    ];
    peaks.forEach(([cx, h, w]) => {
      ctx.beginPath();
      ctx.moveTo(cx - w / 2, baseY);
      ctx.lineTo(cx, baseY - h);
      ctx.lineTo(cx + w / 2, baseY);
      ctx.closePath();
      ctx.fill();
    });
  } else if (preset === "mesopotamia") {
    // Stepped Ziggurat terraces
    ctx.fillRect(260, baseY - 40, 240, 40);
    ctx.fillRect(300, baseY - 76, 160, 36);
    ctx.fillRect(340, baseY - 108, 80, 32);
    ctx.fillRect(680, baseY - 50, 160, 50);
  } else if (preset === "indus-valley") {
    // Citadel blocks & brick skyline
    for (let x = 80; x < 940; x += 95) {
      const h = 35 + ((x * 13) % 55);
      ctx.fillRect(x, baseY - h, 72, h);
    }
  } else if (preset === "ancient-china") {
    // Rolling ridge + Great Wall watchtowers
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= 1024; x += 64) {
      const y = baseY - 48 - Math.sin(x * 0.015) * 32 - Math.cos(x * 0.03) * 18;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(1024, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(240, baseY - 110, 40, 50);
    ctx.fillRect(690, baseY - 102, 40, 50);
  } else {
    // River valley hills
    ctx.beginPath();
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= 1024; x += 32) {
      const y = baseY - 26 - Math.sin(x * 0.012) * 24;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(1024, baseY);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle river shimmer band
  ctx.fillStyle = "rgba(74, 140, 176, 0.35)";
  ctx.fillRect(0, baseY + 12, canvas.width, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function FallbackPanoramaCanvas({
  themePreset,
  hotspots,
}: FallbackPanoramaCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const yawRef = useRef(0);
  const pitchRef = useRef(0);
  const targetYawRef = useRef(0.35);
  const targetPitchRef = useRef(0.05);
  const [selectedHotspot, setSelectedHotspot] = useState<PanoramaHotspot | null>(
    hotspots[0] ?? null
  );
  const { pick, language } = useLanguage();

  useEffect(() => {
    setSelectedHotspot(hotspots[0] ?? null);
  }, [hotspots]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      72,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      100
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const sphereGeo = new THREE.SphereGeometry(20, 48, 32);
    sphereGeo.scale(-1, 1, 1);
    const texture = createProceduralEquirectTexture(themePreset);
    const sphereMat = new THREE.MeshBasicMaterial({ map: texture });
    const sphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(sphere);

    // Add 3D glowing pins for each hotspot
    const markerGeos: THREE.BufferGeometry[] = [];
    const markerMats: THREE.Material[] = [];
    hotspots.forEach((hs) => {
      const phi = THREE.MathUtils.degToRad(90 - hs.pitch);
      const theta = THREE.MathUtils.degToRad(hs.yaw);
      const radius = 14;
      const geo = new THREE.OctahedronGeometry(0.65, 0);
      const mat = new THREE.MeshBasicMaterial({ color: 0xf8ede5 });
      markerGeos.push(geo);
      markerMats.push(mat);
      const pin = new THREE.Mesh(geo, mat);
      pin.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
      scene.add(pin);
    });

    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYawRef.current -= dx * 0.0055;
      targetPitchRef.current = THREE.MathUtils.clamp(
        targetPitchRef.current + dy * 0.004,
        -0.55,
        0.55
      );
    };
    const onUp = () => {
      dragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    const renderLoop = () => {
      if (!dragging) {
        targetYawRef.current += 0.0008;
      }
      yawRef.current = THREE.MathUtils.lerp(yawRef.current, targetYawRef.current, 0.08);
      pitchRef.current = THREE.MathUtils.lerp(pitchRef.current, targetPitchRef.current, 0.08);

      const lookAt = new THREE.Vector3(
        Math.cos(pitchRef.current) * Math.cos(yawRef.current),
        Math.sin(pitchRef.current),
        Math.cos(pitchRef.current) * Math.sin(yawRef.current)
      );
      camera.lookAt(lookAt);
      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };
    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      ro.disconnect();
      sphereGeo.dispose();
      sphereMat.dispose();
      texture.dispose();
      markerGeos.forEach((g) => g.dispose());
      markerMats.forEach((m) => m.dispose());
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [themePreset, hotspots]);

  const focusHotspot = (hs: PanoramaHotspot) => {
    setSelectedHotspot(hs);
    targetYawRef.current = THREE.MathUtils.degToRad(hs.yaw);
    targetPitchRef.current = THREE.MathUtils.degToRad(hs.pitch);
  };

  return (
    <div className="relative rounded-2xl overflow-hidden border border-[#4C2C17]/15 bg-[#014A63]">
      <div
        ref={mountRef}
        className="w-full h-[300px] sm:h-[380px] cursor-grab active:cursor-grabbing"
      />

      {/* Drag Hint Pill */}
      <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#4C2C17]/75 backdrop-blur-xs text-[#F8EDE5] px-3 py-1 text-[11px] font-semibold">
        <MoveHorizontal size={13} />
        <span>
          {language === "fil"
            ? "I-drag upang umikot 360° · Pano.cool Ready"
            : "Drag to look 360° · Pano.cool Ready"}
        </span>
      </div>

      {/* Interactive Hotspot Selector Pills */}
      <div className="bg-[#016180] px-4 py-3 text-[#F8EDE5] space-y-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#F8EDE5]/75 mr-1">
            <Compass size={13} />
            Hotspots:
          </span>
          {hotspots.map((hs) => {
            const active = selectedHotspot?.id === hs.id;
            return (
              <button
                key={hs.id}
                type="button"
                onClick={() => focusHotspot(hs)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "bg-[#F8EDE5] text-[#016180] shadow-xs"
                    : "bg-white/15 text-[#F8EDE5] hover:bg-white/25"
                }`}
              >
                {pick(hs.title)}
              </button>
            );
          })}
        </div>

        {selectedHotspot && (
          <div className="rounded-xl bg-white/12 border border-white/15 px-3.5 py-2.5 flex items-start gap-2.5">
            <Info size={16} className="shrink-0 mt-0.5 text-[#F8EDE5]" />
            <div>
              <p className="text-xs font-bold">{pick(selectedHotspot.title)}</p>
              <p className="text-xs text-[#F8EDE5]/85 mt-0.5 leading-relaxed">
                {pick(selectedHotspot.description)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FallbackPanoramaCanvas;
