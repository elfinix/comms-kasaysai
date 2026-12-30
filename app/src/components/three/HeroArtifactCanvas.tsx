import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Compass } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { CIVILIZATION_FACETS } from "./heroArtifactData";

const SCENE_CONFIG = {
  cameraZ: 7.2,
  modelScale: 1.0,
};

interface HeroArtifactCanvasProps {
  holdReveal?: boolean;
  onReadyChange?: (ready: boolean) => void;
}

function HeroArtifactCanvas({
  holdReveal = false,
  onReadyChange,
}: HeroArtifactCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const hotspotRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const pulseRef = useRef(0);
  const activeIdxRef = useRef(0);
  const colorTargetRef = useRef(new THREE.Color(CIVILIZATION_FACETS[0].color));
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const { pick } = useLanguage();

  const selectFacet = useCallback((nextIndex: number) => {
    const wrapped =
      ((nextIndex % CIVILIZATION_FACETS.length) + CIVILIZATION_FACETS.length) %
      CIVILIZATION_FACETS.length;
    activeIdxRef.current = wrapped;
    setActiveIndex(wrapped);
    pulseRef.current = 1;
    colorTargetRef.current.setHex(CIVILIZATION_FACETS[wrapped].color);
  }, []);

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

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const updateCameraFit = (width: number, height: number) => {
      const aspect = width / Math.max(height, 1);
      camera.aspect = aspect;
      camera.position.z =
        aspect < 1 ? SCENE_CONFIG.cameraZ / aspect : SCENE_CONFIG.cameraZ;
      camera.updateProjectionMatrix();
      renderer.setSize(width, Math.max(height, 1));
    };

    updateCameraFit(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xf8ede5, 0.92));

    const keyLight = new THREE.DirectionalLight(0xfff5ec, 1.5);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x4a8cb0, 2.2, 16);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.scale.setScalar(SCENE_CONFIG.modelScale);
    scene.add(rootGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.15, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: CIVILIZATION_FACETS[0].color,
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

    const orbitGroup = new THREE.Group();
    rootGroup.add(orbitGroup);
    const orbMeshes: THREE.Mesh[] = [];
    const orbGeos: THREE.BufferGeometry[] = [];
    const orbMats: THREE.MeshStandardMaterial[] = [];

    CIVILIZATION_FACETS.forEach((civ, idx) => {
      const angle = (idx / CIVILIZATION_FACETS.length) * Math.PI * 2;
      const geo = new THREE.OctahedronGeometry(0.19, 0);
      const mat = new THREE.MeshStandardMaterial({
        color: civ.color,
        emissive: civ.color,
        emissiveIntensity: idx === 0 ? 0.8 : 0.28,
        roughness: 0.2,
        metalness: 0.6,
      });
      orbGeos.push(geo);
      orbMats.push(mat);
      const orb = new THREE.Mesh(geo, mat);
      orb.userData = { facetIndex: idx };
      orb.position.set(
        Math.cos(angle) * 2.05,
        Math.sin(angle * 2) * 0.45,
        Math.sin(angle) * 2.05
      );
      orbMeshes.push(orb);
      orbitGroup.add(orb);
    });

    const raycaster = new THREE.Raycaster();
    const worldVec = new THREE.Vector3();
    const pointer = { x: 0, y: 0 };
    const drag = {
      active: false,
      movedPx: 0,
      lastX: 0,
      lastY: 0,
      offsetY: 0,
      offsetX: 0,
      velY: 0,
      velX: 0,
    };
    let hovered = false;

    const dom = renderer.domElement;

    const onWindowPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      pointer.x = THREE.MathUtils.clamp(nx, -1.4, 1.4);
      pointer.y = THREE.MathUtils.clamp(ny, -1.4, 1.4);

      if (drag.active) {
        const dx = e.clientX - drag.lastX;
        const dy = e.clientY - drag.lastY;
        drag.movedPx += Math.hypot(dx, dy);
        drag.lastX = e.clientX;
        drag.lastY = e.clientY;
        drag.velY = dx * 0.0085;
        drag.velX = dy * 0.0065;
        drag.offsetY += drag.velY;
        drag.offsetX = THREE.MathUtils.clamp(drag.offsetX + drag.velX, -1.1, 1.1);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      drag.active = true;
      drag.movedPx = 0;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      setIsDragging(true);
    };

    const onWindowPointerUp = (e: PointerEvent) => {
      if (!drag.active) return;
      drag.active = false;
      setIsDragging(false);

      if (drag.movedPx < 7) {
        const rect = dom.getBoundingClientRect();
        const mouse = new THREE.Vector2(
          ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
          -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1)
        );
        raycaster.setFromCamera(mouse, camera);
        const hitOrbs = raycaster.intersectObjects(orbMeshes, false);
        if (hitOrbs.length > 0) {
          const hitIdx = hitOrbs[0].object.userData.facetIndex as number;
          selectFacet(hitIdx);
        } else {
          selectFacet(activeIdxRef.current + 1);
        }
      }
    };

    const onPointerEnter = () => {
      hovered = true;
    };
    const onPointerLeave = () => {
      hovered = false;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointerenter", onPointerEnter);
    dom.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointermove", onWindowPointerMove);
    window.addEventListener("pointerup", onWindowPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      updateCameraFit(container.clientWidth, container.clientHeight);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animateFrame = () => {
      const elapsed = clock.getElapsedTime();
      const boost = pulseRef.current;
      pulseRef.current = THREE.MathUtils.lerp(pulseRef.current, 0, 0.05);

      if (!drag.active) {
        drag.offsetY += drag.velY;
        drag.offsetX = THREE.MathUtils.clamp(drag.offsetX + drag.velX, -1.1, 1.1);
        drag.velY *= 0.93;
        drag.velX *= 0.93;
      }

      coreMat.color.lerp(colorTargetRef.current, 0.07);
      const targetScale = (hovered ? 1.03 : 1) + boost * 0.13;
      coreMesh.scale.setScalar(
        THREE.MathUtils.lerp(coreMesh.scale.x, targetScale, 0.12)
      );
      wireMesh.scale.setScalar(coreMesh.scale.x * 1.02);
      wireMat.opacity = THREE.MathUtils.lerp(
        wireMat.opacity,
        hovered ? 0.5 : 0.34,
        0.1
      );

      coreMesh.rotation.y += 0.0045 + boost * 0.055;
      coreMesh.rotation.x += 0.0018;
      wireMesh.rotation.y -= 0.0035;
      ring1.rotation.z += 0.004 + boost * 0.035;
      ring2.rotation.z -= 0.003 + boost * 0.025;
      ring3.rotation.y += 0.0022;
      orbitGroup.rotation.y = elapsed * 0.24 + boost * 0.45;

      orbMeshes.forEach((orb, idx) => {
        const isCurrent = idx === activeIdxRef.current;
        const orbScale = isCurrent ? 1.35 + Math.sin(elapsed * 4) * 0.08 : 0.9;
        orb.scale.setScalar(THREE.MathUtils.lerp(orb.scale.x, orbScale, 0.12));
        orbMats[idx].emissiveIntensity = THREE.MathUtils.lerp(
          orbMats[idx].emissiveIntensity,
          isCurrent ? 0.95 : 0.22,
          0.1
        );
      });

      const targetY = drag.offsetY + pointer.x * 0.42;
      const targetX = drag.offsetX - pointer.y * 0.28;
      rootGroup.rotation.y = THREE.MathUtils.lerp(rootGroup.rotation.y, targetY, 0.08);
      rootGroup.rotation.x = THREE.MathUtils.lerp(rootGroup.rotation.x, targetX, 0.08);

      rootGroup.updateMatrixWorld(true);
      renderer.render(scene, camera);
      projectHotspots();
      rafId = window.requestAnimationFrame(animateFrame);
    };

    const projectHotspots = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      orbMeshes.forEach((orb, idx) => {
        const btn = hotspotRefs.current[idx];
        if (!btn) return;
        orb.getWorldPosition(worldVec);
        const depthZ = worldVec.z;
        worldVec.project(camera);

        const x = (worldVec.x * 0.5 + 0.5) * width;
        const y = (-worldVec.y * 0.5 + 0.5) * height;
        const isFront = depthZ > -0.25;
        const depthNorm = THREE.MathUtils.clamp((depthZ + 2.2) / 4.4, 0, 1);

        btn.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -140%) scale(${(
          0.86 +
          depthNorm * 0.16
        ).toFixed(2)})`;
        btn.style.opacity = isFront
          ? idx === activeIdxRef.current
            ? "1"
            : "0.9"
          : "0.42";
        btn.style.zIndex = String(Math.round(depthNorm * 20) + 10);
      });
    };

    // Perform an immediate initial render + hotspot projection before the first rAF tick
    rootGroup.updateMatrixWorld(true);
    renderer.render(scene, camera);
    projectHotspots();
    setIsReady(true);
    onReadyChange?.(true);

    rafId = window.requestAnimationFrame(animateFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointerenter", onPointerEnter);
      dom.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointermove", onWindowPointerMove);
      window.removeEventListener("pointerup", onWindowPointerUp);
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
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [selectFacet]);

  const currentFacet = CIVILIZATION_FACETS[activeIndex];
  const showContent = isReady && !holdReveal;

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div className="relative w-full h-[320px] sm:h-[380px] overflow-visible">
        {/* Skeleton placeholder matching the 3D Astrolabe while WebGL / auth initializes */}
        {!showContent && (
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border-2 border-[#4C2C17]/10 flex items-center justify-center">
              <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-full ks-skeleton" />
            </div>
          </div>
        )}

        <div
          ref={mountRef}
          role="application"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              selectFacet(activeIndex + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              selectFacet(activeIndex - 1);
            }
          }}
          aria-label="Interactive 3D Astrolabe — drag to spin, click a hotspot to switch civilizations"
          className={`absolute -inset-12 sm:-inset-20 select-none touch-none transition-opacity duration-300 ${
            showContent ? "opacity-100" : "opacity-0 pointer-events-none"
          } ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        >
          {/* Floating 3D-tracked Civilization Callout Hotspots */}
          {CIVILIZATION_FACETS.map((civ, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={civ.id}
                ref={(el) => {
                  hotspotRefs.current[idx] = el;
                }}
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  selectFacet(idx);
                }}
                style={{
                  backgroundColor: active ? civ.hex : "rgba(248, 237, 229, 0.92)",
                  color: active ? "#F8EDE5" : "#4C2C17",
                  borderColor: active ? "#F8EDE5" : civ.hex,
                  opacity: 0,
                }}
                className="pointer-events-auto absolute top-0 left-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] sm:text-[11px] font-bold whitespace-nowrap backdrop-blur-xs transition-[filter,background-color,color,border-color] duration-200 hover:brightness-90 will-change-transform"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: active ? "#F8EDE5" : civ.hex }}
                />
                <span>{pick(civ.shortName)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Inverted Compact Civilization Card (with skeleton until 3D model & auth are ready) */}
      {!showContent ? (
        <div
          aria-hidden="true"
          className="relative z-10 w-full max-w-sm rounded-2xl border border-[#4C2C17]/12 bg-white/70 px-4 py-3 space-y-2"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="h-4 w-40 rounded-md ks-skeleton" />
            <div className="h-4 w-10 rounded-full ks-skeleton" />
          </div>
          <div className="h-3 w-full rounded-md ks-skeleton" />
          <div className="h-3 w-2/3 rounded-md ks-skeleton" />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => selectFacet(activeIndex + 1)}
          style={{ backgroundColor: currentFacet.hex }}
          className="relative z-10 w-full max-w-sm rounded-2xl border border-white/20 px-4 py-3 text-left text-[#F8EDE5] overflow-hidden transition-[background-color,box-shadow] duration-500 ease-out hover:shadow-lg active:scale-[0.99]"
        >
          {/* Subtle sweeping sheen on civilization switch */}
          <span
            key={`sheen-${currentFacet.id}`}
            aria-hidden="true"
            className="ks-sheen-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          <div key={currentFacet.id} className="ks-card-reveal relative z-10 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#F8EDE5]">
                <Compass size={14} className="shrink-0 opacity-90" />
                <span>
                  {pick(currentFacet.name)} · {currentFacet.era}
                </span>
              </span>
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-mono font-bold text-[#F8EDE5] shrink-0">
                {activeIndex + 1}/4
              </span>
            </div>
            <p className="text-xs text-[#F8EDE5]/90 leading-relaxed">
              {pick(currentFacet.fact)}
            </p>
          </div>
        </button>
      )}
    </div>
  );
}

export default HeroArtifactCanvas;
