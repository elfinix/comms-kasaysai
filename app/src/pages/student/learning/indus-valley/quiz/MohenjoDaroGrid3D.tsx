import { useEffect, useRef } from "react";
import * as THREE from "three";

export type SectorStatus = "locked" | "unlocked" | "answered";

interface MohenjoDaroGrid3DProps {
  statuses: SectorStatus[];
  selectedSector: number | null;
  onSelectSector: (idx: number) => void;
  rotateDeltaRef?: React.MutableRefObject<number>;
}

const SECTOR_POSITIONS: [number, number][] = [
  [-1.65, -1.65], // 0: River Gate (NW)
  [1.65, -1.65],  // 1: Twin Cities Plaza (NE)
  [-1.65, 1.65],  // 2: Silt & Granary Terrace (SW)
  [1.65, 1.65],   // 3: Planned Street Grid (SE)
  [0, 0],         // 4: Central Great Bath & Citadel (Center)
];

function MohenjoDaroGrid3D({
  statuses,
  selectedSector,
  onSelectSector,
  rotateDeltaRef,
}: MohenjoDaroGrid3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const statusesRef = useRef(statuses);
  const selectedRef = useRef(selectedSector);
  const onSelectRef = useRef(onSelectSector);

  statusesRef.current = statuses;
  selectedRef.current = selectedSector;
  onSelectRef.current = onSelectSector;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    const applyCameraFraming = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      const scaleFactor = aspect < 1.15 ? 1.15 / Math.max(0.65, aspect) : 1;
      camera.aspect = aspect;
      camera.position.set(0, 8.1 * scaleFactor, 11.0 * scaleFactor);
      camera.lookAt(0, -0.45, 0);
      camera.updateProjectionMatrix();
    };
    applyCameraFraming(width, height);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Warm heritage + blueprint lighting
    const ambient = new THREE.AmbientLight(0xdbeeff, 0.9);
    scene.add(ambient);

    const sunLight = new THREE.DirectionalLight(0xfff1dc, 1.35);
    sunLight.position.set(6, 11, 7);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x7cc7df, 0.65);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    // Root city turntable group
    const cityGroup = new THREE.Group();
    scene.add(cityGroup);

    // Base plinth (Mohenjo-Daro elevated mud-brick platform)
    const baseGeo = new THREE.BoxGeometry(5.9, 0.45, 5.9);
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x3b261b,
      roughness: 0.85,
      metalness: 0.05,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = -0.25;
    baseMesh.receiveShadow = true;
    cityGroup.add(baseMesh);

    // Subtle blueprint border frame around platform
    const borderGeo = new THREE.BoxGeometry(6.15, 0.18, 6.15);
    const borderMat = new THREE.MeshStandardMaterial({
      color: 0x1e4660,
      roughness: 0.5,
      metalness: 0.25,
    });
    const borderMesh = new THREE.Mesh(borderGeo, borderMat);
    borderMesh.position.y = -0.45;
    cityGroup.add(borderMesh);

    // Cross-shaped main drainage canals running through the planned grid
    const canalMatH = new THREE.MeshStandardMaterial({
      color: 0x1d4b63,
      emissive: 0x0a2b3d,
      emissiveIntensity: 0.4,
      roughness: 0.25,
      metalness: 0.2,
    });
    const canalH = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.06, 0.48), canalMatH);
    canalH.position.y = 0.01;
    cityGroup.add(canalH);

    const canalV = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.06, 5.6), canalMatH);
    canalV.position.y = 0.01;
    cityGroup.add(canalV);

    // Build 5 interactive 3D architectural sectors
    interface SectorVisual {
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      padMat: THREE.MeshStandardMaterial;
      beacon: THREE.Mesh;
      beaconMat: THREE.MeshStandardMaterial;
      waterMat?: THREE.MeshStandardMaterial;
      baseY: number;
    }

    const sectorVisuals: SectorVisual[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    const brickMatMain = new THREE.MeshStandardMaterial({
      color: 0xc99163,
      roughness: 0.8,
      metalness: 0.05,
    });
    const brickMatDark = new THREE.MeshStandardMaterial({
      color: 0x9c6642,
      roughness: 0.85,
      metalness: 0.05,
    });
    const brickMatLight = new THREE.MeshStandardMaterial({
      color: 0xdfba92,
      roughness: 0.75,
      metalness: 0.04,
    });

    SECTOR_POSITIONS.forEach(([sx, sz], idx) => {
      const group = new THREE.Group();
      group.position.set(sx, 0, sz);

      const isCenter = idx === 4;
      const padSize = isCenter ? 1.85 : 2.15;

      const padMat = new THREE.MeshStandardMaterial({
        color: 0x6f4b34,
        roughness: 0.75,
        metalness: 0.08,
      });
      const pad = new THREE.Mesh(
        new THREE.BoxGeometry(padSize, 0.2, padSize),
        padMat
      );
      pad.position.y = 0.1;
      pad.castShadow = true;
      pad.receiveShadow = true;
      pad.userData = { sectorIdx: idx };
      group.add(pad);

      let waterMat: THREE.MeshStandardMaterial | undefined;

      // Distinct miniature architecture per district
      if (isCenter) {
        // The Great Bath & Citadel (center elevated pool + stepped walls)
        const rim = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 1.4), brickMatDark);
        rim.position.y = 0.36;
        rim.castShadow = true;
        group.add(rim);

        waterMat = new THREE.MeshStandardMaterial({
          color: 0x265d78,
          emissive: 0x0d3d54,
          emissiveIntensity: 0.5,
          roughness: 0.15,
          metalness: 0.3,
        });
        const bathWater = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.95), waterMat);
        bathWater.position.y = 0.56;
        group.add(bathWater);

        // Corner pillars
        [
          [-0.56, -0.56],
          [0.56, -0.56],
          [-0.56, 0.56],
          [0.56, 0.56],
        ].forEach(([px, pz]) => {
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), brickMatLight);
          pillar.position.set(px, 0.68, pz);
          pillar.castShadow = true;
          group.add(pillar);
        });
      } else if (idx === 0) {
        // River Gate & Indus Pier
        const gateL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.92, 0.42), brickMatDark);
        gateL.position.set(-0.45, 0.62, -0.3);
        gateL.castShadow = true;
        group.add(gateL);

        const gateR = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.92, 0.42), brickMatDark);
        gateR.position.set(0.45, 0.62, -0.3);
        gateR.castShadow = true;
        group.add(gateR);

        const arch = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.24, 0.44), brickMatLight);
        arch.position.set(0, 1.12, -0.3);
        arch.castShadow = true;
        group.add(arch);

        waterMat = new THREE.MeshStandardMaterial({
          color: 0x265d78,
          emissive: 0x0d3d54,
          emissiveIntensity: 0.45,
          roughness: 0.2,
        });
        const riverStrip = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 0.55), waterMat);
        riverStrip.position.set(0, 0.22, 0.55);
        group.add(riverStrip);
      } else if (idx === 1) {
        // Harappa & Mohenjo-Daro Twin Towers / Houses
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 0.75), brickMatMain);
        b1.position.set(-0.42, 0.6, -0.35);
        b1.castShadow = true;
        group.add(b1);

        const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.65, 0.82), brickMatLight);
        b2.position.set(0.45, 0.5, 0.3);
        b2.castShadow = true;
        group.add(b2);

        const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.48, 0.55), brickMatDark);
        b3.position.set(-0.42, 0.42, 0.48);
        b3.castShadow = true;
        group.add(b3);
      } else if (idx === 2) {
        // Granary & Agricultural Terrace
        for (let r = -1; r <= 1; r++) {
          const granary = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.46, 0.34), brickMatMain);
          granary.position.set(0, 0.42, r * 0.54);
          granary.castShadow = true;
          group.add(granary);
        }
        const roof = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.1, 1.5), brickMatLight);
        roof.position.set(0, 0.7, 0);
        group.add(roof);
      } else {
        // Planned Right-Angle Street Grid Blocks
        [
          [-0.48, -0.48, 0.65],
          [0.48, -0.48, 0.52],
          [-0.48, 0.48, 0.48],
          [0.48, 0.48, 0.76],
        ].forEach(([bx, bz, bh]) => {
          const block = new THREE.Mesh(new THREE.BoxGeometry(0.68, bh, 0.68), brickMatMain);
          block.position.set(bx, 0.2 + bh / 2, bz);
          block.castShadow = true;
          group.add(block);
        });
      }

      // Floating Diamond Sector Beacon above each district
      const beaconMat = new THREE.MeshStandardMaterial({
        color: 0xe3b261,
        emissive: 0xb8823a,
        emissiveIntensity: 0.75,
        roughness: 0.25,
        metalness: 0.35,
      });
      const beacon = new THREE.Mesh(new THREE.OctahedronGeometry(0.22, 0), beaconMat);
      beacon.position.y = isCenter ? 1.55 : 1.48;
      group.add(beacon);

      // Invisible generous hit box for effortless clicking/tapping
      const hitMesh = new THREE.Mesh(
        new THREE.BoxGeometry(padSize, 1.7, padSize),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.position.y = 0.85;
      hitMesh.userData = { sectorIdx: idx };
      group.add(hitMesh);
      hitMeshes.push(hitMesh);

      cityGroup.add(group);
      sectorVisuals.push({
        group,
        hitMesh,
        padMat,
        beacon,
        beaconMat,
        waterMat,
        baseY: 0,
      });
    });

    // Pointer orbit + raycast click interaction
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let hoveredIdx: number | null = null;
    let isDragging = false;
    let dragMoved = false;
    let prevX = 0;
    let targetRotY = Math.PI * 0.22;
    let currentRotY = targetRotY;
    let targetTiltX = 0.08;
    let currentTiltX = 0.08;

    const updateRaycast = (clientX: number, clientY: number): number | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const idx = hits[0].object.userData.sectorIdx;
        return typeof idx === "number" ? idx : null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragMoved = false;
      prevX = e.clientX;
      renderer.domElement.style.cursor = "grabbing";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        prevX = e.clientX;
        if (Math.abs(dx) > 1.5) dragMoved = true;
        targetRotY += dx * 0.0085;
        return;
      }
      const hit = updateRaycast(e.clientX, e.clientY);
      hoveredIdx = hit;
      renderer.domElement.style.cursor = hit !== null ? "pointer" : "grab";
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = hoveredIdx !== null ? "pointer" : "grab";
      if (!dragMoved) {
        const hit = updateRaycast(e.clientX, e.clientY);
        if (hit !== null) {
          onSelectRef.current(hit);
        }
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 460;
      applyCameraFraming(w, h);
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);
    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
    resizeObserver?.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Apply external button rotation nudges if present
      if (rotateDeltaRef && rotateDeltaRef.current !== 0) {
        targetRotY += rotateDeltaRef.current;
        rotateDeltaRef.current = 0;
      }

      // Gentle ambient turntable spin when not actively dragging or editing a modal
      if (!isDragging && selectedRef.current === null) {
        targetRotY += 0.0022;
      }

      currentRotY += (targetRotY - currentRotY) * 0.09;
      currentTiltX += (targetTiltX - currentTiltX) * 0.09;
      cityGroup.rotation.y = currentRotY;
      cityGroup.rotation.x = currentTiltX;

      // Update canal luminosity based on total answered sectors
      const answeredCount = statusesRef.current.filter((s) => s === "answered").length;
      const ratio = answeredCount / 5;
      canalMatH.color.setHex(ratio > 0 ? 0x268fb8 : 0x1d4b63);
      canalMatH.emissive.setHex(ratio >= 1 ? 0x38bdf8 : 0x0e4f69);
      canalMatH.emissiveIntensity = 0.25 + ratio * 0.75 + Math.sin(t * 2.5) * 0.08;

      sectorVisuals.forEach((sv, idx) => {
        const status = statusesRef.current[idx] ?? "locked";
        const isHovered = hoveredIdx === idx;
        const isSelected = selectedRef.current === idx;

        const targetY = isSelected ? 0.24 : isHovered ? 0.14 : 0;
        sv.group.position.y += (targetY - sv.group.position.y) * 0.14;

        // Beacon bob + spin
        sv.beacon.rotation.y = t * 1.6 + idx;
        sv.beacon.position.y = (idx === 4 ? 1.55 : 1.48) + Math.sin(t * 2.4 + idx) * 0.08;

        if (status === "answered") {
          sv.padMat.color.setHex(0x1f6e8c);
          sv.beaconMat.color.setHex(0x34d399);
          sv.beaconMat.emissive.setHex(0x10b981);
          sv.beaconMat.emissiveIntensity = 0.9;
          if (sv.waterMat) {
            sv.waterMat.color.setHex(0x38bdf8);
            sv.waterMat.emissive.setHex(0x0284c7);
            sv.waterMat.emissiveIntensity = 0.85;
          }
        } else if (status === "unlocked") {
          sv.padMat.color.setHex(0x4a8cb0);
          sv.beaconMat.color.setHex(0x7cc7df);
          sv.beaconMat.emissive.setHex(0x016180);
          sv.beaconMat.emissiveIntensity = 0.85;
        } else {
          sv.padMat.color.setHex(isHovered ? 0x8c5c47 : 0x6f4b34);
          sv.beaconMat.color.setHex(0xfde047);
          sv.beaconMat.emissive.setHex(0xb8823a);
          sv.beaconMat.emissiveIntensity = isHovered ? 1.15 : 0.7;
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [rotateDeltaRef]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full touch-none select-none"
      aria-label="Interactive 3D Mohenjo-Daro City Grid"
    />
  );
}

export default MohenjoDaroGrid3D;
