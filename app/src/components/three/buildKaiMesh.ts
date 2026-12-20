import * as THREE from "three";
import {
  createKaiFaceTexture,
  createPonchoTexture,
  createSalakotTexture,
  createSunEmblemTexture,
  type KaiMood,
} from "./kaiTextures";

export interface BuiltKaiModel {
  kaiGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArmPivot: THREE.Group;
  rightArmPivot: THREE.Group;
  hoverRing: THREE.Mesh;
  faceMat: THREE.MeshBasicMaterial;
  faceTextures: Record<KaiMood, THREE.CanvasTexture>;
  dispose: () => void;
}

export function buildKaiModel(initialMood: KaiMood = "happy"): BuiltKaiModel {
  const salakotTex = createSalakotTexture();
  const sunEmblemTex = createSunEmblemTexture();
  const ponchoTex = createPonchoTexture();
  const faceTextures: Record<KaiMood, THREE.CanvasTexture> = {
    happy: createKaiFaceTexture("happy"),
    curious: createKaiFaceTexture("curious"),
    wink: createKaiFaceTexture("wink"),
    excited: createKaiFaceTexture("excited"),
  };

  const disposableGeos: THREE.BufferGeometry[] = [];
  const disposableMats: THREE.Material[] = [];
  const track = <G extends THREE.BufferGeometry, M extends THREE.Material>(
    geo: G,
    mat: M
  ) => {
    disposableGeos.push(geo);
    disposableMats.push(mat);
    return new THREE.Mesh(geo, mat);
  };

  const kaiGroup = new THREE.Group();
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.45;
  kaiGroup.add(headGroup);

  // 1. Glossy White/Cream Rounded Robot Head
  const headMesh = track(
    new THREE.SphereGeometry(0.88, 32, 32),
    new THREE.MeshStandardMaterial({
      color: 0xfbf8f4,
      roughness: 0.24,
      metalness: 0.12,
    })
  );
  headMesh.scale.set(1.08, 0.92, 0.94);
  headGroup.add(headMesh);

  // 2. Curved Dark Visor Screen with Expressive Face Texture
  const faceMat = new THREE.MeshBasicMaterial({ map: faceTextures[initialMood] });
  const visorMesh = track(
    new THREE.SphereGeometry(
      0.85,
      32,
      24,
      -Math.PI * 0.34,
      Math.PI * 0.68,
      Math.PI * 0.3,
      Math.PI * 0.42
    ),
    faceMat
  );
  visorMesh.rotation.y = Math.PI * 0.5;
  visorMesh.scale.set(1.06, 0.92, 0.98);
  visorMesh.position.z = 0.04;
  headGroup.add(visorMesh);

  // 3. Side Headphone Ear Cups with Glowing Cyan Rings
  const earMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.3,
    metalness: 0.45,
  });
  const earRingMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.2,
    roughness: 0.2,
  });
  const earGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24);
  const earRingGeo = new THREE.TorusGeometry(0.18, 0.035, 12, 28);
  disposableGeos.push(earGeo, earRingGeo);
  disposableMats.push(earMat, earRingMat);

  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(earGeo, earMat);
    ear.rotation.z = Math.PI / 2;
    ear.position.set(side * 0.96, -0.02, 0.04);
    headGroup.add(ear);

    const ring = new THREE.Mesh(earRingGeo, earRingMat);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(side * 1.03, -0.02, 0.04);
    headGroup.add(ring);
  });

  // 4. Conical Woven Salakot + Crisp Flush 3D Sun Badge
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.78, -0.02);
  hatGroup.rotation.x = -0.08;
  headGroup.add(hatGroup);

  const hatRadius = 1.48;
  const hatHeight = 0.68;

  const hatMesh = track(
    new THREE.ConeGeometry(hatRadius, hatHeight, 48, 1, true),
    new THREE.MeshStandardMaterial({
      map: salakotTex,
      roughness: 0.65,
      metalness: 0.08,
    })
  );
  hatMesh.rotation.y = Math.PI;
  hatGroup.add(hatMesh);

  const normalLen = Math.hypot(hatRadius, hatHeight);
  const nx = hatRadius / normalLen;
  const nz = hatHeight / normalLen;
  const slopeTiltX = -Math.atan2(hatRadius, hatHeight);

  const sunBadge = track(
    new THREE.PlaneGeometry(0.62, 0.62),
    new THREE.MeshBasicMaterial({
      map: sunEmblemTex,
      transparent: true,
      depthWrite: false,
    })
  );
  sunBadge.position.set(0, nx * 0.02, hatRadius * 0.5 + nz * 0.02);
  sunBadge.rotation.x = slopeTiltX;
  hatGroup.add(sunBadge);

  const hatUnder = track(
    new THREE.CircleGeometry(hatRadius, 48),
    new THREE.MeshStandardMaterial({ color: 0x4c2c17, roughness: 0.85 })
  );
  hatUnder.rotation.x = Math.PI / 2;
  hatUnder.position.set(0, -hatHeight / 2, 0);
  hatGroup.add(hatUnder);

  // 5. Cream Heritage Poncho
  const ponchoMesh = track(
    new THREE.CylinderGeometry(0.48, 0.82, 0.78, 32),
    new THREE.MeshStandardMaterial({
      map: ponchoTex,
      roughness: 0.55,
      metalness: 0.05,
    })
  );
  ponchoMesh.position.set(0, -0.66, 0);
  kaiGroup.add(ponchoMesh);

  // 6. Sculpted Crimson Bandana Neckerchief + Complete Golden Sun Medallion Brooch
  const scarfMat = new THREE.MeshStandardMaterial({
    color: 0xb92b27,
    roughness: 0.48,
    metalness: 0.08,
  });
  const scarfFoldMat = new THREE.MeshStandardMaterial({
    color: 0x991f1c,
    roughness: 0.52,
    metalness: 0.06,
  });

  // Main wrapped collar hugging the neck
  const scarfCollar = track(
    new THREE.TorusGeometry(0.52, 0.115, 16, 36),
    scarfMat
  );
  scarfCollar.rotation.x = Math.PI / 2;
  scarfCollar.position.set(0, -0.27, 0.02);
  kaiGroup.add(scarfCollar);

  // Subtle front V-knot gather behind the medallion
  const knotBase = track(new THREE.SphereGeometry(0.16, 18, 16), scarfFoldMat);
  knotBase.scale.set(1.25, 0.9, 0.75);
  knotBase.position.set(0, -0.34, 0.54);
  kaiGroup.add(knotBase);

  // Sculpted leaf/ribbon scarf tail shape (ExtrudeGeometry with soft bevel)
  const tailShape = new THREE.Shape();
  tailShape.moveTo(0, 0);
  tailShape.bezierCurveTo(-0.14, -0.1, -0.18, -0.3, -0.05, -0.44);
  tailShape.quadraticCurveTo(0, -0.48, 0.05, -0.44);
  tailShape.bezierCurveTo(0.16, -0.3, 0.14, -0.1, 0, 0);

  const tailGeo = new THREE.ExtrudeGeometry(tailShape, {
    depth: 0.035,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 3,
  });
  disposableGeos.push(tailGeo);

  // Tilt tails outward along the poncho's exact slope so they drape cleanly ON TOP of the poncho
  const ponchoSlopeX = -Math.atan2(0.82 - 0.48, 0.78) - 0.06;

  const tieLeft = new THREE.Mesh(tailGeo, scarfMat);
  tieLeft.position.set(-0.04, -0.36, 0.56);
  tieLeft.rotation.set(ponchoSlopeX, -0.12, -0.36);
  kaiGroup.add(tieLeft);

  const tieRight = new THREE.Mesh(tailGeo, scarfMat);
  tieRight.position.set(0.04, -0.36, 0.56);
  tieRight.rotation.set(ponchoSlopeX, 0.12, 0.36);
  kaiGroup.add(tieRight);

  // Complete Golden Sun Medallion Brooch sitting proudly in front of the knot
  const medallionGroup = new THREE.Group();
  medallionGroup.position.set(0, -0.33, 0.65);
  medallionGroup.rotation.x = -0.12;
  kaiGroup.add(medallionGroup);

  const medallionBody = track(
    new THREE.CylinderGeometry(0.145, 0.145, 0.045, 28),
    new THREE.MeshStandardMaterial({
      color: 0xe5a93c,
      roughness: 0.28,
      metalness: 0.62,
    })
  );
  medallionBody.rotation.x = Math.PI / 2;
  medallionGroup.add(medallionBody);

  const medallionRim = track(
    new THREE.TorusGeometry(0.142, 0.02, 12, 28),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xb45309,
      emissiveIntensity: 0.25,
      roughness: 0.24,
      metalness: 0.72,
    })
  );
  medallionRim.position.z = 0.018;
  medallionGroup.add(medallionRim);

  const medallionSun = track(
    new THREE.CircleGeometry(0.132, 28),
    new THREE.MeshBasicMaterial({
      map: sunEmblemTex,
      transparent: true,
    })
  );
  medallionSun.position.z = 0.028;
  medallionGroup.add(medallionSun);

  // 7. Rounded Arms (both pivoted so either side can wave)
  const armMat = new THREE.MeshStandardMaterial({
    color: 0xfbf8f4,
    roughness: 0.28,
    metalness: 0.1,
  });
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.76, -0.42, 0.14);
  kaiGroup.add(leftArmPivot);

  const leftArm = track(new THREE.CapsuleGeometry(0.16, 0.3, 10, 16), armMat);
  leftArm.position.set(-0.14, 0.12, 0.08);
  leftArm.rotation.z = 0.72;
  leftArmPivot.add(leftArm);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.76, -0.42, 0.14);
  kaiGroup.add(rightArmPivot);

  const rightArm = track(new THREE.CapsuleGeometry(0.16, 0.3, 10, 16), armMat);
  rightArm.position.set(0.14, 0.12, 0.08);
  rightArm.rotation.z = -0.7;
  rightArmPivot.add(rightArm);

  // 8. Lower Hovering Pod + Glowing Cyan Hover Ring
  const podMesh = track(
    new THREE.SphereGeometry(
      0.44,
      24,
      16,
      0,
      Math.PI * 2,
      Math.PI * 0.45,
      Math.PI * 0.55
    ),
    new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.25,
      metalness: 0.5,
    })
  );
  podMesh.position.set(0, -0.96, 0);
  kaiGroup.add(podMesh);

  const hoverRing = track(
    new THREE.TorusGeometry(0.46, 0.04, 12, 36),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.75,
    })
  );
  hoverRing.rotation.x = Math.PI / 2;
  hoverRing.position.set(0, -1.5, 0);
  kaiGroup.add(hoverRing);

  const dispose = () => {
    disposableGeos.forEach((g) => g.dispose());
    disposableMats.forEach((m) => m.dispose());
    salakotTex.dispose();
    sunEmblemTex.dispose();
    ponchoTex.dispose();
    Object.values(faceTextures).forEach((tex) => tex.dispose());
  };

  return {
    kaiGroup,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    hoverRing,
    faceMat,
    faceTextures,
    dispose,
  };
}
