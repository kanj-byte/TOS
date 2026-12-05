import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;

/**
 * Probes WebGL2 renderer string once to identify software rasterizers
 * (SwiftShader, llvmpipe, WARP) and immediately frees the probe context.
 */
export function isSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') {
    cachedSoftwareGl = false;
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function createStudioRenderer(container: HTMLElement, softwareGl: boolean): THREE.WebGLRenderer {
  const renderer = new THREE.WebGLRenderer({
    antialias: !softwareGl,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(softwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = !softwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setSize(container.clientWidth || 1, container.clientHeight || 1);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  return renderer;
}

export function applyStudioEnvironment(renderer: THREE.WebGLRenderer, scene: THREE.Scene): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  pmrem.dispose();
  return envTex;
}

/**
 * Software-WebGL safe pacing using WebGL2 fenceSync so the main thread
 * is never starved during CPU rasterization.
 */
export function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  registerTimer: (id: number) => void
): void {
  const gl = renderer.getContext() as WebGL2RenderingContext | null;
  if (!gl || typeof gl.fenceSync !== 'function') {
    registerTimer(window.setTimeout(cb, 85));
    return;
  }
  const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
  gl.flush();
  const poll = () => {
    if (!sync) {
      registerTimer(window.setTimeout(cb, 80));
      return;
    }
    const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
    if (state === gl.UNSIGNALED) {
      registerTimer(window.setTimeout(poll, 5));
    } else {
      gl.deleteSync(sync);
      registerTimer(window.setTimeout(cb, 80));
    }
  };
  registerTimer(window.setTimeout(poll, 5));
}

// ============================================================================
// PROCEDURAL PBR TEXTURES (Zero External Assets / Zero 404s)
// ============================================================================

function finalizeColorTexture(
  canvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

export function createTravertineTexture(maxAnisotropy = 4, repeat = 2): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#DDD5C7';
  ctx.fillRect(0, 0, 512, 512);

  // Layered warm sedimentary veins
  for (let y = 0; y < 512; y += 3) {
    const wave = Math.sin(y * 0.04) * 10 + Math.cos(y * 0.09) * 5;
    const tone = 212 + Math.floor(Math.sin(y * 0.06 + wave * 0.1) * 14);
    ctx.fillStyle = `rgba(${tone}, ${tone - 9}, ${tone - 22}, 0.45)`;
    ctx.fillRect(0, y, 512, 2 + (y % 3));
  }

  // Subtle architectural stone pores
  for (let i = 0; i < 650; i++) {
    const x = (i * 97) % 512;
    const y = (i * 53) % 512;
    const w = 3 + (i % 14);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(130, 118, 102, 0.18)' : 'rgba(248, 244, 236, 0.22)';
    ctx.fillRect(x, y, w, 1.5);
  }

  // Crisp subtle ashlar stone joint lines
  ctx.strokeStyle = 'rgba(110, 100, 88, 0.16)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 256);
  ctx.moveTo(128, 256);
  ctx.lineTo(128, 512);
  ctx.stroke();

  return finalizeColorTexture(canvas, maxAnisotropy, repeat, repeat);
}

export function createConcreteTexture(maxAnisotropy = 4, repeat = 2): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#9E9990';
  ctx.fillRect(0, 0, 512, 512);

  // Board-formed horizontal shuttering bands
  const planks = 8;
  const h = 512 / planks;
  for (let i = 0; i < planks; i++) {
    const shade = 148 + ((i * 19) % 18) - 9;
    ctx.fillStyle = `rgb(${shade}, ${shade - 4}, ${shade - 9})`;
    ctx.fillRect(0, i * h, 512, h - 1);
    ctx.fillStyle = 'rgba(55, 52, 48, 0.28)';
    ctx.fillRect(0, (i + 1) * h - 1.5, 512, 1.5);
  }

  // Fine mineral grain & formwork tie holes
  for (let i = 0; i < 1400; i++) {
    const x = (i * 131) % 512;
    const y = (i * 79) % 512;
    const v = i % 2 === 0 ? 70 : 210;
    ctx.fillStyle = `rgba(${v}, ${v - 3}, ${v - 6}, 0.08)`;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.fillStyle = 'rgba(58, 54, 50, 0.45)';
  [128, 384].forEach((x) => {
    [128, 384].forEach((y) => {
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  return finalizeColorTexture(canvas, maxAnisotropy, repeat, repeat);
}

export function createWalnutWoodTexture(maxAnisotropy = 4, repeat = 1): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#6E4F35';
  ctx.fillRect(0, 0, 512, 512);

  for (let x = 0; x < 512; x += 2) {
    const grain = Math.sin(x * 0.05) * 14 + Math.sin(x * 0.17) * 6;
    const r = Math.min(255, Math.max(0, 106 + grain));
    const g = Math.min(255, Math.max(0, 74 + grain * 0.72));
    const b = Math.min(255, Math.max(0, 48 + grain * 0.5));
    ctx.fillStyle = `rgb(${Math.floor(r)}, ${Math.floor(g)}, ${Math.floor(b)})`;
    ctx.fillRect(x, 0, 2, 512);
  }

  // Cathedral arch rings
  ctx.strokeStyle = 'rgba(48, 30, 18, 0.18)';
  ctx.lineWidth = 2;
  for (let k = 0; k < 12; k++) {
    ctx.beginPath();
    ctx.ellipse(256 + (k % 3 - 1) * 90, 256, 20 + k * 16, 180 + k * 25, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  return finalizeColorTexture(canvas, maxAnisotropy, repeat, repeat);
}

export function createWovenTextileTexture(
  maxAnisotropy = 4,
  baseHex = '#1E3A5F',
  weftHex = '#D9CBB5',
  repeat = 4
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  const step = 8;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      const parity = ((x / step) + (y / step)) % 2 === 0;
      ctx.fillStyle = parity ? weftHex : baseHex;
      ctx.globalAlpha = parity ? 0.34 : 0.9;
      ctx.fillRect(x + 1, y + 1, step - 2, step - 3);
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(x, y, step, 1);
    }
  }
  ctx.globalAlpha = 1;
  return finalizeColorTexture(canvas, maxAnisotropy, repeat, repeat);
}

export function createArtCanvasTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Raw gessoed linen ground
  ctx.fillStyle = '#EFE9DD';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(130, 118, 100, 0.08)';
  for (let i = 0; i < 512; i += 4) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Expressive contemporary brushwork (burnt sienna, deep ultramarine, raw ochre, charcoal)
  const strokes = [
    { x: 110, y: 150, w: 220, h: 130, rot: -0.25, color: 'rgba(154, 52, 18, 0.85)' },
    { x: 260, y: 210, w: 185, h: 150, rot: 0.35, color: 'rgba(30, 58, 138, 0.82)' },
    { x: 170, y: 310, w: 240, h: 95, rot: -0.1, color: 'rgba(182, 145, 86, 0.78)' },
    { x: 310, y: 120, w: 130, h: 170, rot: 0.55, color: 'rgba(28, 25, 23, 0.72)' },
    { x: 210, y: 240, w: 160, h: 70, rot: -0.42, color: 'rgba(247, 244, 238, 0.88)' },
  ];

  strokes.forEach((s) => {
    ctx.save();
    ctx.translate(s.x + s.w / 2, s.y + s.h / 2);
    ctx.rotate(s.rot);
    ctx.fillStyle = s.color;
    for (let b = 0; b < 14; b++) {
      const offsetY = (b - 7) * (s.h / 16);
      const jitterW = s.w * (0.78 + ((b * 37) % 25) / 100);
      ctx.fillRect(-jitterW / 2, offsetY, jitterW, s.h / 11);
    }
    ctx.restore();
  });

  // Fine calligraphic charcoal arcs
  ctx.strokeStyle = 'rgba(26, 24, 22, 0.75)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(80, 380);
  ctx.bezierCurveTo(160, 120, 340, 420, 430, 110);
  ctx.stroke();

  return finalizeColorTexture(canvas, maxAnisotropy, 1, 1);
}

export function createClayTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#B36A4C';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    const tone = Math.sin(y * 0.25) * 8;
    ctx.fillStyle = `rgba(${175 + tone}, ${102 + tone * 0.6}, ${74 + tone * 0.5}, 0.45)`;
    ctx.fillRect(0, y, 256, 2);
  }
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(65, 32, 20, 0.16)' : 'rgba(235, 195, 175, 0.12)';
    ctx.fillRect((i * 71) % 256, (i * 43) % 256, 2, 2);
  }
  return finalizeColorTexture(canvas, maxAnisotropy, 2, 2);
}

export function createPaperTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#F3EFE6';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = (i * 59) % 256;
    const y = (i * 97) % 256;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(180, 172, 158, 0.16)' : 'rgba(255, 255, 255, 0.35)';
    ctx.fillRect(x, y, 4 + (i % 6), 1);
  }
  return finalizeColorTexture(canvas, maxAnisotropy, 2, 2);
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 14, 128, 128, 124);
  grad.addColorStop(0, 'rgba(15, 14, 13, 0.58)');
  grad.addColorStop(0.55, 'rgba(15, 14, 13, 0.22)');
  grad.addColorStop(1, 'rgba(15, 14, 13, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Linear-space grayscale bump/roughness texture for architectural stone & concrete relief.
 */
export function createStoneBumpTexture(maxAnisotropy = 4, repeat = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#888888';
  ctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 2) {
    const band = 128 + Math.floor(Math.sin(y * 0.06) * 20);
    ctx.fillStyle = `rgb(${band},${band},${band})`;
    ctx.fillRect(0, y, 512, 2);
  }
  for (let i = 0; i < 1800; i++) {
    const x = (i * 107) % 512;
    const y = (i * 67) % 512;
    const w = 2 + (i % 9);
    const v = i % 3 === 0 ? 75 : 175;
    ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
    ctx.fillRect(x, y, w, 1.5);
  }
  // Subtle ashlar seams
  ctx.strokeStyle = 'rgba(40,40,40,0.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, 254, 254);
  ctx.strokeRect(256, 1, 254, 254);
  ctx.strokeRect(128, 256, 254, 254);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Crisp architectural drawing & elevation sheet on warm drafting vellum.
 */
export function createBlueprintTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#EFE9DD';
  ctx.fillRect(0, 0, 512, 384);

  // Fine drafting grid
  ctx.strokeStyle = 'rgba(120, 108, 92, 0.14)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 512; x += 24) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 384);
    ctx.stroke();
  }
  for (let y = 0; y <= 384; y += 24) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Border frame & title block
  ctx.strokeStyle = '#2B2621';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 476, 348);
  ctx.strokeRect(352, 296, 142, 70);

  // Architectural floor plan & colonnade section
  ctx.strokeStyle = '#1E1B18';
  ctx.lineWidth = 2.2;
  ctx.strokeRect(54, 58, 240, 140);
  ctx.strokeRect(86, 84, 176, 88);

  // Structural columns & skylight arcs
  ctx.fillStyle = '#1E1B18';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(66 + i * 42, 54, 6, 8);
    ctx.fillRect(66 + i * 42, 194, 6, 8);
  }

  // Section elevation drawing below
  ctx.strokeStyle = '#8F4D2B';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(54, 296);
  ctx.lineTo(310, 296);
  ctx.moveTo(74, 296);
  ctx.lineTo(74, 232);
  ctx.lineTo(286, 232);
  ctx.lineTo(286, 296);
  ctx.stroke();

  // Golden sun angle ray diagram
  ctx.strokeStyle = '#B69156';
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(330, 70);
  ctx.lineTo(130, 296);
  ctx.moveTo(380, 96);
  ctx.lineTo(185, 296);
  ctx.stroke();
  ctx.setLineDash([]);

  // Compass circle
  ctx.strokeStyle = '#2B2621';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(420, 130, 34, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(420, 88);
  ctx.lineTo(420, 172);
  ctx.moveTo(378, 130);
  ctx.lineTo(462, 130);
  ctx.stroke();

  return finalizeColorTexture(canvas, maxAnisotropy, 1, 1);
}

/**
 * Lived-in design studio pin-up wall covered with taped studies, sketches & material swatches.
 */
export function createPinupBoardTexture(maxAnisotropy = 4): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext('2d')!;

  // Warm linen pinboard backing
  ctx.fillStyle = '#C9BFB0';
  ctx.fillRect(0, 0, 512, 384);
  for (let y = 0; y < 384; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(90,80,68,0.06)' : 'rgba(255,250,242,0.05)';
    ctx.fillRect(0, y, 512, 1.5);
  }

  const sheets = [
    { x: 26, y: 28, w: 132, h: 165, bg: '#F4EFE5', accent: '#1E3A5F' },
    { x: 178, y: 36, w: 155, h: 120, bg: '#ECE4D6', accent: '#9A3412' },
    { x: 354, y: 26, w: 128, h: 174, bg: '#F7F3EA', accent: '#1F4E3D' },
    { x: 38, y: 214, w: 170, h: 132, bg: '#EFE9DD', accent: '#B69156' },
    { x: 230, y: 184, w: 112, h: 155, bg: '#221E1A', accent: '#D4B47A' },
    { x: 360, y: 220, w: 118, h: 128, bg: '#F2ECE0', accent: '#8F4D2B' },
  ];

  sheets.forEach((s) => {
    ctx.fillStyle = 'rgba(20, 18, 16, 0.22)';
    ctx.fillRect(s.x + 3, s.y + 4, s.w, s.h);
    ctx.fillStyle = s.bg;
    ctx.fillRect(s.x, s.y, s.w, s.h);

    // Architectural sketch marks inside sheet
    ctx.strokeStyle = s.accent;
    ctx.lineWidth = 1.6;
    ctx.strokeRect(s.x + 14, s.y + 18, s.w - 28, s.h * 0.52);
    ctx.beginPath();
    ctx.moveTo(s.x + 14, s.y + s.h * 0.78);
    ctx.lineTo(s.x + s.w - 18, s.y + s.h * 0.78);
    ctx.moveTo(s.x + 14, s.y + s.h * 0.86);
    ctx.lineTo(s.x + s.w * 0.65, s.y + s.h * 0.86);
    ctx.stroke();

    // Masking tape strips at top corners
    ctx.fillStyle = 'rgba(218, 206, 178, 0.85)';
    ctx.fillRect(s.x + s.w * 0.5 - 14, s.y - 5, 28, 10);
  });

  return finalizeColorTexture(canvas, maxAnisotropy, 1, 1);
}

/**
 * Soft volumetric daylight shaft texture for architectural north-window sunbeams.
 */
export function createSunbeamTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const vGrad = ctx.createLinearGradient(0, 0, 0, 512);
  vGrad.addColorStop(0.0, 'rgba(255, 232, 192, 0.34)');
  vGrad.addColorStop(0.45, 'rgba(255, 224, 176, 0.14)');
  vGrad.addColorStop(1.0, 'rgba(255, 215, 160, 0.0)');
  ctx.fillStyle = vGrad;
  ctx.fillRect(0, 0, 256, 512);

  // Soft horizontal feathering so beam edges never look hard
  ctx.globalCompositeOperation = 'destination-in';
  const hGrad = ctx.createLinearGradient(0, 0, 256, 0);
  hGrad.addColorStop(0.0, 'rgba(0,0,0,0)');
  hGrad.addColorStop(0.28, 'rgba(0,0,0,1)');
  hGrad.addColorStop(0.72, 'rgba(0,0,0,1)');
  hGrad.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = hGrad;
  ctx.fillRect(0, 0, 256, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

