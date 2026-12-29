import { useEffect, useRef } from "react";
import * as THREE from "three";

interface NileVoyage3DProps {
  activeStop: number;
  totalStops: number;
}

function NileVoyage3D({ activeStop, totalStops }: NileVoyage3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef(0);

  progressRef.current =
    totalStops > 1 ? Math.max(0, Math.min(1, activeStop / (totalStops - 1))) : 0;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 124;

    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100);
    camera.position.set(0, 2.55, 8.8);
    camera.lookAt(0, 0.25, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Warm desert sunset + Nile reflection lighting
    const ambient = new THREE.AmbientLight(0xffe9c7, 0.95);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xfff1cf, 1.4);
    sun.position.set(5, 7, 6);
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0x66b2cc, 0.55);
    fill.position.set(-6, 3, 4);
    scene.add(fill);

    // Shimmering Nile River Strip (wide enough to span ultra-wide banners seamlessly)
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0e6b85,
      emissive: 0x063647,
      emissiveIntensity: 0.45,
      roughness: 0.22,
      metalness: 0.35,
    });
    const river = new THREE.Mesh(new THREE.BoxGeometry(58, 0.22, 2.4), waterMat);
    river.position.set(0, -0.15, 0);
    scene.add(river);

    // Far Golden Desert Shore
    const sandMat = new THREE.MeshStandardMaterial({
      color: 0xc59352,
      roughness: 0.9,
      metalness: 0.04,
    });
    const farShore = new THREE.Mesh(new THREE.BoxGeometry(58, 0.34, 2.8), sandMat);
    farShore.position.set(0, -0.05, -2.25);
    scene.add(farShore);

    // Miniature Distant Pyramids toward the Northern Nile (right side)
    const pyramidMat = new THREE.MeshStandardMaterial({
      color: 0xd9a85c,
      roughness: 0.78,
      metalness: 0.08,
    });
    const pyramidSpecs: [number, number, number, number][] = [
      [8.2, 1.5, 1.25, -2.4],
      [9.6, 1.15, 0.95, -2.65],
      [7.0, 0.85, 0.72, -2.25],
    ];
    pyramidSpecs.forEach(([px, h, r, pz]) => {
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(r, h, 4), pyramidMat);
      pyr.position.set(px, h / 2 + 0.08, pz);
      pyr.rotation.y = Math.PI / 4;
      scene.add(pyr);
    });

    // Stylized Nile Palm Trees along the fertile banks
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f7a52, roughness: 0.8 });
    [-11.5, -8.2, -4.8, -1.6, 1.8, 4.7].forEach((tx) => {
      const palm = new THREE.Group();
      palm.position.set(tx, 0.12, -1.55);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.75, 6), trunkMat);
      trunk.position.y = 0.37;
      trunk.rotation.z = tx < 0 ? -0.1 : 0.08;
      palm.add(trunk);

      const crown = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.25, 6), leafMat);
      crown.position.set(tx < 0 ? -0.04 : 0.03, 0.78, 0);
      palm.add(crown);
      scene.add(palm);
    });

    // 3D Egyptian Felucca Sailboat
    const boatGroup = new THREE.Group();
    scene.add(boatGroup);

    const hullMat = new THREE.MeshStandardMaterial({
      color: 0x5c3317,
      roughness: 0.65,
      metalness: 0.08,
    });
    const hullTrimMat = new THREE.MeshStandardMaterial({
      color: 0xe3b261,
      roughness: 0.4,
      metalness: 0.35,
    });
    const sailMat = new THREE.MeshStandardMaterial({
      color: 0xfbf4e9,
      emissive: 0x4a3519,
      emissiveIntensity: 0.15,
      roughness: 0.7,
      side: THREE.DoubleSide,
    });

    // Curved-look multi-segment wooden hull
    const hullBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.24, 0.48), hullMat);
    hullBase.position.y = 0.12;
    boatGroup.add(hullBase);

    const bow = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.52, 4), hullMat);
    bow.rotation.z = -Math.PI / 2;
    bow.rotation.x = Math.PI / 4;
    bow.position.set(0.75, 0.2, 0);
    boatGroup.add(bow);

    const stern = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.42, 4), hullMat);
    stern.rotation.z = Math.PI / 2;
    stern.rotation.x = Math.PI / 4;
    stern.position.set(-0.7, 0.18, 0);
    boatGroup.add(stern);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.05, 0.51), hullTrimMat);
    trim.position.y = 0.25;
    boatGroup.add(trim);

    // Central Mast & Yardarm
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.38, 8), hullMat);
    mast.position.set(0.04, 0.88, 0);
    boatGroup.add(mast);

    // Billowing Felucca Lateen Sail (swept forward toward the right / North)
    const sailShape = new THREE.Shape();
    sailShape.moveTo(-0.46, 0.34);
    sailShape.quadraticCurveTo(-0.08, 1.05, 0.08, 1.56);
    sailShape.quadraticCurveTo(0.46, 0.92, 0.54, 0.34);
    sailShape.closePath();

    const sailGeo = new THREE.ShapeGeometry(sailShape);
    const sailMesh = new THREE.Mesh(sailGeo, sailMat);
    sailMesh.position.set(0, 0, 0.04);
    boatGroup.add(sailMesh);

    // Golden pennon flag streaming behind the mast top
    const flag = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.03), hullTrimMat);
    flag.position.set(-0.08, 1.56, 0);
    boatGroup.add(flag);

    // Glowing water wake ripples trailing the stern (left side)
    const wakeMat = new THREE.MeshBasicMaterial({
      color: 0xb7e4f2,
      transparent: true,
      opacity: 0.45,
    });
    const wake = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.02, 0.26), wakeMat);
    wake.position.set(-1.0, 0.01, 0);
    boatGroup.add(wake);

    const getBoatSpanX = (w: number, h: number) => {
      const aspect = w / Math.max(1, h);
      const halfVisibleWidth = Math.tan(THREE.MathUtils.degToRad(15)) * 8.8 * aspect;
      // Align Stop 1 and Stop 6 directly over the outer stop circles
      return Math.max(2.2, halfVisibleWidth * 0.78);
    };

    let spanX = getBoatSpanX(width, height);
    let currentX = -spanX + progressRef.current * (spanX * 2);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 124;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      spanX = getBoatSpanX(w, h);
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

      const targetX = -spanX + progressRef.current * (spanX * 2);
      const dx = targetX - currentX;
      currentX += dx * 0.08;

      boatGroup.position.x = currentX;
      boatGroup.position.y = Math.sin(t * 2.4) * 0.045;
      // Always stay oriented sailing North (left -> right) with subtle pitch
      boatGroup.rotation.y = 0;
      boatGroup.rotation.z =
        Math.sin(t * 1.9) * 0.035 + Math.max(-0.08, Math.min(0.08, -dx * 0.025));

      // Gentle sail breeze & shimmering wake
      sailMesh.rotation.y = Math.sin(t * 2.1) * 0.1;
      wake.scale.x = 0.8 + Math.min(1.1, Math.abs(dx) * 0.35) + Math.sin(t * 5) * 0.1;
      wakeMat.opacity = 0.25 + Math.min(0.45, Math.abs(dx) * 0.16);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      resizeObserver?.disconnect();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-[110px] sm:h-[126px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#2A160B]/40 via-[#4C2C17]/20 to-[#0B4659]/35 border border-[#E3B261]/20"
      aria-label="3D Nile River Felucca Voyage"
    />
  );
}

export default NileVoyage3D;
