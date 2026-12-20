import * as THREE from "three";

export type KaiMood = "happy" | "curious" | "wink" | "excited";

/** Procedural woven bamboo salakot texture with the golden Philippine sun on the front slope */
export function createSalakotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Warm golden-straw base gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, "#E2AF63");
  grad.addColorStop(0.55, "#CE9345");
  grad.addColorStop(1, "#A86C2C");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  // Subtle woven banig/bamboo strips
  ctx.strokeStyle = "rgba(92, 50, 18, 0.25)";
  ctx.lineWidth = 2;
  for (let y = 16; y < 245; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  for (let x = 0; x < 512; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 12, 256);
    ctx.stroke();
  }

  // Dark espresso rim trim at bottom edge
  ctx.fillStyle = "#4C2C17";
  ctx.fillRect(0, 240, 512, 16);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Crisp 512×512 transparent emblem texture for the flat 3D golden sun mounted on the salakot slope */
export function createSunEmblemTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.clearRect(0, 0, 512, 512);
  ctx.save();
  ctx.translate(256, 256);

  // Subtle warm glow behind emblem
  const glow = ctx.createRadialGradient(0, 0, 70, 0, 0, 230);
  glow.addColorStop(0, "rgba(253, 224, 71, 0.35)");
  glow.addColorStop(1, "rgba(253, 224, 71, 0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, 230, 0, Math.PI * 2);
  ctx.fill();

  // 12 crisp tapered sun rays
  ctx.fillStyle = "#FDE047";
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle - 0.14) * 104, Math.sin(angle - 0.14) * 104);
    ctx.lineTo(Math.cos(angle) * 196, Math.sin(angle) * 196);
    ctx.lineTo(Math.cos(angle + 0.14) * 104, Math.sin(angle + 0.14) * 104);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Perfectly circular sun core
  ctx.fillStyle = "#FEF08A";
  ctx.strokeStyle = "#D97706";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(0, 0, 96, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Procedural cream poncho texture with traditional terracotta/crimson geometric border */
export function createPonchoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = "#F7EAD9";
  ctx.fillRect(0, 0, 512, 256);

  // Geometric border band near bottom hem
  ctx.fillStyle = "#A93226";
  ctx.fillRect(0, 196, 512, 46);

  ctx.fillStyle = "#E9C79E";
  ctx.fillRect(0, 202, 512, 4);
  ctx.fillRect(0, 234, 512, 4);

  // Repeating diamond/wave heritage motif
  ctx.strokeStyle = "#F8EDE5";
  ctx.lineWidth = 3;
  for (let x = 16; x < 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x - 10, 219);
    ctx.lineTo(x, 209);
    ctx.lineTo(x + 10, 219);
    ctx.lineTo(x, 229);
    ctx.closePath();
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Procedural glowing cyan visor face texture supporting 4 moods from KAI's concept art */
export function createKaiFaceTexture(mood: KaiMood): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Glossy dark navy screen background
  const bg = ctx.createRadialGradient(256, 110, 20, 256, 128, 260);
  bg.addColorStop(0, "#1E293B");
  bg.addColorStop(1, "#0B1120");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 256);

  ctx.strokeStyle = "#5EEAD4";
  ctx.fillStyle = "#7DD3FC";
  ctx.shadowColor = "#38BDF8";
  ctx.shadowBlur = 18;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (mood === "happy") {
    // Glowing ^ ^ happy eyes
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.arc(165, 130, 38, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(347, 130, 38, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();

    // Cute rosy open smile
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#FB7185";
    ctx.beginPath();
    ctx.arc(256, 162, 26, 0, Math.PI);
    ctx.closePath();
    ctx.fill();

    // Whisker accents
    ctx.strokeStyle = "#7DD3FC";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(96, 152);
    ctx.lineTo(116, 156);
    ctx.moveTo(98, 168);
    ctx.lineTo(116, 168);
    ctx.moveTo(416, 152);
    ctx.lineTo(396, 156);
    ctx.moveTo(414, 168);
    ctx.lineTo(396, 168);
    ctx.stroke();
  } else if (mood === "curious") {
    // Big glowing cyan oval eyes
    ctx.beginPath();
    ctx.ellipse(172, 120, 24, 34, 0, 0, Math.PI * 2);
    ctx.ellipse(340, 120, 24, 34, 0, 0, Math.PI * 2);
    ctx.fill();

    // Small curious smile
    ctx.shadowBlur = 6;
    ctx.strokeStyle = "#7DD3FC";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 174, 16, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  } else if (mood === "wink") {
    // Left glowing oval eye
    ctx.beginPath();
    ctx.ellipse(172, 120, 23, 32, 0, 0, Math.PI * 2);
    ctx.fill();

    // Right playful < wink
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(372, 98);
    ctx.lineTo(324, 122);
    ctx.lineTo(372, 144);
    ctx.stroke();

    // Rosy cheerful smile
    ctx.shadowBlur = 8;
    ctx.fillStyle = "#FB7185";
    ctx.beginPath();
    ctx.arc(256, 162, 24, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
  } else {
    // Excited > < eyes
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(142, 98);
    ctx.lineTo(192, 122);
    ctx.lineTo(142, 144);
    ctx.moveTo(370, 98);
    ctx.lineTo(320, 122);
    ctx.lineTo(370, 144);
    ctx.stroke();

    // Big excited smile
    ctx.shadowBlur = 10;
    ctx.fillStyle = "#FB7185";
    ctx.beginPath();
    ctx.arc(256, 160, 30, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
