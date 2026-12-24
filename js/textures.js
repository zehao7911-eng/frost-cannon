import * as THREE from '../vendor/three.module.min.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function createRng(seed = 1225) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// 1. Cozy Christmas Twilight Snowy Courtyard Ground (Rich Blue-Shadowed Snow so White Snowmen & Ice Pop!)
function createSnowGroundTextures() {
  const size = 512;
  const diff = makeCanvas(size, size);
  const ctx = diff.getContext('2d');
  const bump = makeCanvas(size, size);
  const bctx = bump.getContext('2d');
  const rng = createRng(1224);

  ctx.fillStyle = '#6e88ad';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Soft drifted twilight snow swells
  for (let i = 0; i < 65; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 36 + rng() * 90;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    const bright = rng() > 0.45;
    g.addColorStop(0, bright ? 'rgba(154, 180, 212, 0.34)' : 'rgba(64, 86, 122, 0.30)');
    g.addColorStop(1, 'rgba(110, 136, 173, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    const bg = bctx.createRadialGradient(x, y, 2, x, y, r);
    bg.addColorStop(0, bright ? 'rgba(175,175,175,0.28)' : 'rgba(90,90,90,0.28)');
    bg.addColorStop(1, 'rgba(128,128,128,0)');
    bctx.fillStyle = bg;
    bctx.beginPath();
    bctx.arc(x, y, r, 0, Math.PI * 2);
    bctx.fill();
  }

  // Subtle crystalline frost glints
  for (let i = 0; i < 480; i++) {
    ctx.fillStyle = 'rgba(235, 244, 255, 0.32)';
    ctx.fillRect(rng() * size, rng() * size, 2, 2);
  }

  const map = new THREE.CanvasTexture(diff);
  const bumpMap = new THREE.CanvasTexture(bump);
  [map, bumpMap].forEach((t) => {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 5);
    t.anisotropy = 4;
  });
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

// 2. Faceted Crystal Ice Block Texture (internal frost fractures!)
function createIceBlockTextures() {
  const size = 256;
  const diff = makeCanvas(size, size);
  const ctx = diff.getContext('2d');
  const bump = makeCanvas(size, size);
  const bctx = bump.getContext('2d');
  const rng = createRng(7701);

  const g = ctx.createLinearGradient(0, 0, size, size);
  g.addColorStop(0, '#9bd6f4');
  g.addColorStop(0.5, '#bce8fc');
  g.addColorStop(1, '#7ec2eb');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Frosted edge bevel highlight
  ctx.strokeStyle = 'rgba(236, 249, 255, 0.72)';
  ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, size - 10, size - 10);

  // Internal crystalline veins
  for (let i = 0; i < 18; i++) {
    const x1 = rng() * size;
    const y1 = rng() * size;
    const x2 = x1 + (rng() - 0.5) * 120;
    const y2 = y1 + (rng() - 0.5) * 120;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 1.2 + rng() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    bctx.strokeStyle = 'rgba(190,190,190,0.45)';
    bctx.lineWidth = 2;
    bctx.beginPath();
    bctx.moveTo(x1, y1);
    bctx.lineTo(x2, y2);
    bctx.stroke();
  }

  const map = new THREE.CanvasTexture(diff);
  const bumpMap = new THREE.CanvasTexture(bump);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

// 3. Spiced Gingerbread Fortress Wall Texture with Royal Icing Scallops & Gumdrops!
function createGingerbreadTextures() {
  const size = 256;
  const diff = makeCanvas(size, size);
  const ctx = diff.getContext('2d');
  const bump = makeCanvas(size, size);
  const bctx = bump.getContext('2d');
  const rng = createRng(3312);

  // Warm golden-brown baked biscuit base
  const g = ctx.createLinearGradient(0, 0, 0, size);
  g.addColorStop(0, '#a8602c');
  g.addColorStop(0.5, '#965122');
  g.addColorStop(1, '#7c3f18');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Baked biscuit crumb speckles
  for (let i = 0; i < 700; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(220, 154, 92, 0.22)' : 'rgba(54, 22, 8, 0.26)';
    ctx.fillRect(x, y, 2 + rng() * 3, 2 + rng() * 3);
    bctx.fillStyle = rng() > 0.5 ? '#969696' : '#6c6c6c';
    bctx.fillRect(x, y, 2, 2);
  }

  // Piped White Royal Icing Border Frame & Top Scallops!
  ctx.strokeStyle = '#efe5d6';
  ctx.lineWidth = 10;
  ctx.strokeRect(12, 12, size - 24, size - 24);
  bctx.strokeStyle = '#d4d4d4';
  bctx.lineWidth = 10;
  bctx.strokeRect(12, 12, size - 24, size - 24);

  // Festive royal icing zig-zag across center
  ctx.strokeStyle = '#f2e8da';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let x = 22; x <= size - 22; x += 26) {
    const y = 128 + (((x - 22) / 26) % 2 === 0 ? -16 : 16);
    if (x === 22) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  // Colored sugar gumdrop studs in corners
  const drops = [
    [32, 32, '#cc1c2e'],
    [size - 32, 32, '#1a7d4c'],
    [32, size - 32, '#1a7d4c'],
    [size - 32, size - 32, '#cc1c2e'],
  ];
  drops.forEach(([dx, dy, col]) => {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(dx, dy, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.arc(dx - 3, dy - 3, 4, 0, Math.PI * 2);
    ctx.fill();
  });

  const map = new THREE.CanvasTexture(diff);
  const bumpMap = new THREE.CanvasTexture(bump);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap };
}

// 4. Carved Oak / Cedar Wood (Cannon Carriage & Fortress Timbers)
function createOakTexture() {
  const size = 256;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const rng = createRng(5212);
  ctx.fillStyle = '#4e2514';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 200; i++) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(130, 74, 38, 0.24)' : 'rgba(22, 8, 4, 0.30)';
    ctx.fillRect(0, rng() * size, size, 1.5 + rng() * 3);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedBrassTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const rng = createRng(6215);
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#f4d47e');
  g.addColorStop(0.5, '#c69236');
  g.addColorStop(1, '#f7dd94');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    ctx.fillStyle = rng() > 0.5 ? 'rgba(255,250,224,0.12)' : 'rgba(64,40,10,0.12)';
    ctx.fillRect(0, y, 256, 1.4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCandyCaneTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f2e8d6';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#c4182a';
  ctx.lineWidth = 22;
  for (let i = -128; i < 256; i += 44) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGiftWrapTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#a81828';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(18, 84, 54, 0.72)';
  for (let i = 0; i < 256; i += 64) {
    ctx.fillRect(i, 0, 24, 256);
    ctx.fillRect(0, i, 256, 24);
  }
  ctx.fillStyle = '#f2cc70';
  for (let i = 10; i < 256; i += 64) {
    ctx.fillRect(i, 0, 4, 256);
    ctx.fillRect(0, i, 256, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStarSparkTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 1, 64, 64, 54);
  g.addColorStop(0, 'rgba(255,253,242,1)');
  g.addColorStop(0.28, 'rgba(255,222,138,0.85)');
  g.addColorStop(1, 'rgba(255,190,80,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  ctx.save();
  ctx.translate(64, 64);
  for (let i = 0; i < 2; i++) {
    ctx.rotate(Math.PI / 2);
    const rg = ctx.createLinearGradient(-56, 0, 56, 0);
    rg.addColorStop(0, 'rgba(255,238,180,0)');
    rg.addColorStop(0.5, 'rgba(255,252,235,0.95)');
    rg.addColorStop(1, 'rgba(255,238,180,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(-56, -2.8, 112, 5.6);
  }
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSnowPuffTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 58);
  g.addColorStop(0, 'rgba(242,248,255,0.92)');
  g.addColorStop(0.5, 'rgba(210,228,246,0.52)');
  g.addColorStop(1, 'rgba(180,206,232,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Cozy Pixar Winter Twilight Golden-Hour PMREM Environment
function createWinterSkyEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const s = new THREE.Scene();
  s.background = new THREE.Color('#233252');

  // Warm golden Christmas dusk sun glow low on horizon
  const sunGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 7),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffbe6e').multiplyScalar(2.2), side: THREE.DoubleSide })
  );
  sunGlow.position.set(4, 3.5, -9);
  sunGlow.lookAt(0, 1, 0);
  s.add(sunGlow);

  // Soft arctic blue zenith sky
  const skyDome = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#6b98cc').multiplyScalar(1.4), side: THREE.DoubleSide })
  );
  skyDome.rotation.x = Math.PI / 2;
  skyDome.position.set(0, 9, 0);
  s.add(skyDome);

  // Warm village lantern bounce from sides
  const sideGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 6),
    new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffa858').multiplyScalar(1.6), side: THREE.DoubleSide })
  );
  sideGlow.position.set(-8, 2.5, 1);
  sideGlow.lookAt(0, 1, 0);
  s.add(sideGlow);

  const rt = pmrem.fromScene(s, 0.04);
  pmrem.dispose();
  return rt.texture;
}

export function createFrostTextures(renderer) {
  return {
    snowGround: createSnowGroundTextures(),
    ice: createIceBlockTextures(),
    gingerbread: createGingerbreadTextures(),
    oak: createOakTexture(),
    brass: createBrushedBrassTexture(),
    candyCane: createCandyCaneTexture(),
    giftWrap: createGiftWrapTexture(),
    starSpark: createStarSparkTexture(),
    snowPuff: createSnowPuffTexture(),
    envMap: createWinterSkyEnvMap(renderer),
  };
}
