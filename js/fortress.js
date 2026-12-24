import * as THREE from '../vendor/three.module.min.js';

const GRAVITY = 15.5;
const FORTRESS_Z = -2.6;
const CANNON_POS = new THREE.Vector3(0, 0.42, 4.45);

export const STAGE_DEFS = [
  {
    name: 'GINGERBREAD GATEHOUSE',
    subtitle: 'Blast the red Ornament Bomb to bring down the whole arch!',
    ammo: ['snowball', 'bomb', 'triple', 'bell', 'snowball'],
    pieces: [
      // Ground pillars & central explosive bauble-bomb
      { type: 'ice', x: -1.18, y: 0.65, z: 0, w: 0.46, h: 1.30, d: 0.56 },
      { type: 'ice', x:  1.18, y: 0.65, z: 0, w: 0.46, h: 1.30, d: 0.56 },
      { type: 'bomb', x: 0.0,  y: 0.36, z: 0.18, r: 0.36 },
      { type: 'snowman', x: -0.58, y: 0.52, z: -0.15, r: 0.40 },
      { type: 'gift', x: 0.62, y: 0.34, z: -0.10, w: 0.58, h: 0.58, d: 0.58, toy: 'train' },

      // Second floor gingerbread bridge
      { type: 'gingerbread', x: 0.0, y: 1.48, z: 0, w: 3.10, h: 0.36, d: 0.78 },

      // Upper turret & cocky roof snowman!
      { type: 'candy', x: -0.82, y: 2.26, z: 0, w: 0.34, h: 1.20, d: 0.34 },
      { type: 'candy', x:  0.82, y: 2.26, z: 0, w: 0.34, h: 1.20, d: 0.34 },
      { type: 'snowman', x: 0.0, y: 2.18, z: 0, r: 0.42 },
      { type: 'gingerbread', x: 0.0, y: 3.04, z: 0, w: 2.20, h: 0.36, d: 0.74 },
    ],
  },
  {
    name: 'CANDY-CANE TWIN TOWERS',
    subtitle: 'Tap mid-air with Triple Frost or chain the twin bombs!',
    ammo: ['triple', 'bomb', 'bell', 'snowball', 'bomb', 'snowball'],
    pieces: [
      // Left Tower Base
      { type: 'ice', x: -1.62, y: 0.65, z: 0, w: 0.42, h: 1.30, d: 0.54 },
      { type: 'candy', x: -0.70, y: 0.65, z: 0, w: 0.34, h: 1.30, d: 0.34 },
      { type: 'bomb', x: -1.16, y: 0.36, z: 0.10, r: 0.35 },
      { type: 'gingerbread', x: -1.16, y: 1.48, z: 0, w: 1.46, h: 0.34, d: 0.76 },
      { type: 'snowman', x: -1.16, y: 2.14, z: 0, r: 0.38 },
      { type: 'ice', x: -1.58, y: 2.22, z: 0, w: 0.36, h: 1.14, d: 0.50 },

      // Right Tower Base
      { type: 'candy', x:  0.70, y: 0.65, z: 0, w: 0.34, h: 1.30, d: 0.34 },
      { type: 'ice', x:  1.62, y: 0.65, z: 0, w: 0.42, h: 1.30, d: 0.54 },
      { type: 'bomb', x:  1.16, y: 0.36, z: 0.10, r: 0.35 },
      { type: 'gingerbread', x:  1.16, y: 1.48, z: 0, w: 1.46, h: 0.34, d: 0.76 },
      { type: 'snowman', x:  1.16, y: 2.14, z: 0, r: 0.38 },
      { type: 'ice', x:  1.58, y: 2.22, z: 0, w: 0.36, h: 1.14, d: 0.50 },

      // Center Ground Rescuable Gift
      { type: 'gift', x: 0.0, y: 0.34, z: 0.12, w: 0.60, h: 0.60, d: 0.60, toy: 'drum' },

      // Grand Skybridge uniting Twin Towers
      { type: 'gingerbread', x: 0.0, y: 2.96, z: 0, w: 3.70, h: 0.36, d: 0.76 },
      { type: 'snowman', x: -0.46, y: 3.64, z: 0, r: 0.40 },
      { type: 'gift', x: 0.54, y: 3.46, z: 0, w: 0.58, h: 0.58, d: 0.58, toy: 'globe' },
    ],
  },
  {
    name: "ICE-KING'S CITADEL",
    subtitle: 'Topple the Crowned Ice-King & rescue the Royal Haul!',
    ammo: ['bomb', 'bell', 'triple', 'bomb', 'bell', 'snowball'],
    pieces: [
      // Ground floor armored ice & candy fortress with 2 flanking bombs!
      { type: 'ice', x: -1.68, y: 0.65, z: 0, w: 0.44, h: 1.30, d: 0.58 },
      { type: 'ice', x: -0.56, y: 0.65, z: 0, w: 0.42, h: 1.30, d: 0.58 },
      { type: 'ice', x:  0.56, y: 0.65, z: 0, w: 0.42, h: 1.30, d: 0.58 },
      { type: 'ice', x:  1.68, y: 0.65, z: 0, w: 0.44, h: 1.30, d: 0.58 },
      { type: 'bomb', x: -1.12, y: 0.36, z: 0.14, r: 0.36 },
      { type: 'bomb', x:  1.12, y: 0.36, z: 0.14, r: 0.36 },
      { type: 'gift', x: 0.0, y: 0.34, z: 0.08, w: 0.60, h: 0.60, d: 0.60, toy: 'stocking' },

      // 2nd Floor Grand Balcony
      { type: 'gingerbread', x: -1.12, y: 1.48, z: 0, w: 1.72, h: 0.36, d: 0.80 },
      { type: 'gingerbread', x:  1.12, y: 1.48, z: 0, w: 1.72, h: 0.36, d: 0.80 },

      // 2nd Floor Guards + Central Core Bomb!
      { type: 'snowman', x: -1.35, y: 2.15, z: 0, r: 0.38 },
      { type: 'snowman', x:  1.35, y: 2.15, z: 0, r: 0.38 },
      { type: 'candy', x: -0.74, y: 2.26, z: 0, w: 0.34, h: 1.20, d: 0.34 },
      { type: 'candy', x:  0.74, y: 2.26, z: 0, w: 0.34, h: 1.20, d: 0.34 },
      { type: 'bomb', x: 0.0, y: 2.02, z: 0.14, r: 0.36 },

      // 3rd Floor Royal Throne Deck + CROWNED ICE-KING BOSS!
      { type: 'gingerbread', x: 0.0, y: 3.04, z: 0, w: 2.72, h: 0.38, d: 0.84 },
      { type: 'iceking', x: 0.14, y: 3.92, z: 0, r: 0.56 },
      { type: 'gift', x: -1.04, y: 3.52, z: 0, w: 0.50, h: 0.50, d: 0.50, toy: 'star' },
    ],
  },
];

function createSkyBackdropMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      void main() {
        vec3 zenith = vec3(0.08, 0.14, 0.28);
        vec3 mid = vec3(0.20, 0.25, 0.42);
        vec3 horizon = vec3(0.76, 0.46, 0.28);
        vec3 col = mix(horizon, mid, smoothstep(0.06, 0.44, vUv.y));
        col = mix(col, zenith, smoothstep(0.42, 0.92, vUv.y));

        // Soft twinkling winter stars in upper twilight sky
        vec2 grid = floor(vUv * vec2(44.0, 28.0));
        vec2 local = fract(vUv * vec2(44.0, 28.0)) - 0.5;
        float h = hash(grid);
        if (h > 0.94 && vUv.y > 0.44) {
          float tw = 0.55 + 0.45 * sin(uTime * 3.0 + h * 40.0);
          float star = smoothstep(0.22, 0.02, length(local)) * tw;
          col += vec3(1.0, 0.94, 0.78) * star;
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
    depthWrite: false,
  });
}

function createBowMesh(mat, scale = 1) {
  const g = new THREE.Group();
  const earGeo = new THREE.TorusGeometry(0.11 * scale, 0.036 * scale, 8, 18);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(earGeo, mat);
    ear.scale.set(1.22, 0.78, 0.55);
    ear.position.set(s * 0.11 * scale, 0.02 * scale, 0);
    ear.rotation.z = s * -0.18;
    g.add(ear);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.055 * scale, 10, 8), mat);
  g.add(knot);
  return g;
}

export class FrostCourtyard {
  constructor(scene, textures, callbacks = {}) {
    this.scene = scene;
    this.textures = textures;
    this.cb = callbacks;

    this.root = new THREE.Group();
    this.scene.add(this.root);

    this.time = 0;
    this.stageIdx = 0;

    // Interactive entities
    this.pieces = [];       // destructible blocks, bombs, snowmen, gifts
    this.projectiles = [];  // active snowballs / bombs / bells in flight
    this.debris = [];       // shattered ice shards, biscuit chunks, flying hats/carrots/crowns!
    this.particles = [];    // snow puffs, fire sparks, shockwave rings
    this.rescuedToys = [];  // 3D collectible toys proudly arranged on foreground trophy rail!
    this.flyingToys = [];

    // Foreground Brass Toy Cannon & Aim Arc
    this.cannonPivot = null;
    this.barrelGroup = null;
    this.loadedAmmoMesh = null;
    this.cannonRecoil = 0;
    this.aimDots = [];
    this.aimReticle = null;
    this.aimTarget = new THREE.Vector3(0, 1.3, FORTRESS_Z);
    this.isAiming = false;
    this.currentAmmo = 'snowball';
    this.skyMat = null;
    this.snowfall = null;
    this.victoryShowcase = null;

    this._initMaterials();
    this._buildLighting();
    this._buildWinterVillageBackdrop();
    this._buildBrassSnowCannon();
    this._buildAimPreview();
    this._buildFallingSnow();
  }

  _initMaterials() {
    const t = this.textures;
    this.mats = {
      snowGround: new THREE.MeshStandardMaterial({
        map: t.snowGround.map,
        bumpMap: t.snowGround.bumpMap,
        bumpScale: 0.03,
        roughness: 0.88,
        metalness: 0.02,
      }),
      snow: new THREE.MeshStandardMaterial({ color: '#dce7f4', roughness: 0.86, metalness: 0.02 }),
      hillSnow: new THREE.MeshStandardMaterial({ color: '#4f6b94', roughness: 0.94, metalness: 0.02 }),
      crystalGlass: new THREE.MeshPhysicalMaterial({
        color: '#f2f9ff',
        roughness: 0.05,
        metalness: 0.02,
        transparent: true,
        opacity: 0.25,
        clearcoat: 1.0,
        depthWrite: false,
      }),
      ice: new THREE.MeshPhysicalMaterial({
        map: t.ice.map,
        bumpMap: t.ice.bumpMap,
        bumpScale: 0.025,
        color: '#b4e4ff',
        roughness: 0.14,
        metalness: 0.06,
        transparent: true,
        opacity: 0.84,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      }),
      gingerbread: new THREE.MeshStandardMaterial({
        map: t.gingerbread.map,
        bumpMap: t.gingerbread.bumpMap,
        bumpScale: 0.03,
        roughness: 0.68,
        metalness: 0.04,
      }),
      oak: new THREE.MeshStandardMaterial({ map: t.oak, roughness: 0.56, metalness: 0.06 }),
      darkWood: new THREE.MeshStandardMaterial({ color: '#24110a', roughness: 0.52 }),
      brass: new THREE.MeshStandardMaterial({ map: t.brass, color: '#f5d47a', roughness: 0.22, metalness: 0.88 }),
      candyCane: new THREE.MeshStandardMaterial({ map: t.candyCane, roughness: 0.22, metalness: 0.06 }),
      giftWrap: new THREE.MeshStandardMaterial({ map: t.giftWrap, roughness: 0.36, metalness: 0.14 }),
      crimson: new THREE.MeshStandardMaterial({ color: '#c4182a', roughness: 0.24, metalness: 0.20 }),
      bombMat: new THREE.MeshStandardMaterial({
        color: '#d41a2c',
        emissive: '#ff4818',
        emissiveIntensity: 0.55,
        roughness: 0.16,
        metalness: 0.42,
      }),
      emerald: new THREE.MeshStandardMaterial({ color: '#16603e', roughness: 0.42 }),
      pine: new THREE.MeshStandardMaterial({ color: '#0f3621', roughness: 0.84 }),
      pineFrost: new THREE.MeshStandardMaterial({ color: '#1b4f33', roughness: 0.80 }),
      carrot: new THREE.MeshStandardMaterial({ color: '#f06e18', roughness: 0.46 }),
      coal: new THREE.MeshStandardMaterial({ color: '#18181a', roughness: 0.62 }),
      tripleMat: new THREE.MeshStandardMaterial({
        color: '#9ee8ff',
        emissive: '#3ea8e8',
        emissiveIntensity: 0.55,
        roughness: 0.18,
      }),
    };
  }

  _buildLighting() {
    this.hemi = new THREE.HemisphereLight('#a8c8f2', '#2b1b14', 0.76);
    this.scene.add(this.hemi);

    // Warm Golden-Hour Christmas Sun Key Light casting crisp courtyard shadows!
    this.sunLight = new THREE.DirectionalLight('#ffdfb0', 1.62);
    this.sunLight.position.set(5.5, 9.5, 6.2);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 26;
    const d = 6.2;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    // Cool snowy twilight rim fill from left-back
    this.rimLight = new THREE.DirectionalLight('#7eaee8', 0.62);
    this.rimLight.position.set(-6.0, 5.2, -5.0);
    this.scene.add(this.rimLight);

    // Cozy warm lantern light near the cannon & toy showcase rail
    this.cannonLight = new THREE.PointLight('#ffd48a', 1.15, 8.5, 1.6);
    this.cannonLight.position.set(0, 2.2, 5.4);
    this.scene.add(this.cannonLight);
  }

  _buildWinterVillageBackdrop() {
    // Twilight Golden-Hour Winter Sky Plane
    this.skyMat = createSkyBackdropMaterial();
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(34, 22), this.skyMat);
    sky.position.set(0, 7.0, -14.5);
    this.root.add(sky);

    // Snowy Courtyard Ground Plane
    const ground = new THREE.Mesh(new THREE.BoxGeometry(24, 0.6, 22), this.mats.snowGround);
    ground.position.set(0, -0.30, -1.5);
    ground.receiveShadow = true;
    this.root.add(ground);

    // Raised Circular Timber & Brass Courtyard Fortress Stage at z = FORTRESS_Z (-2.6)
    const stageBase = new THREE.Mesh(new THREE.CylinderGeometry(2.58, 2.76, 0.24, 36), this.mats.oak);
    stageBase.position.set(0, -0.10, FORTRESS_Z);
    stageBase.receiveShadow = true;
    this.root.add(stageBase);

    const snowDeck = new THREE.Mesh(new THREE.CylinderGeometry(2.44, 2.48, 0.08, 36), this.mats.snowGround);
    snowDeck.position.set(0, 0.01, FORTRESS_Z);
    snowDeck.receiveShadow = true;
    this.root.add(snowDeck);

    const lip = new THREE.Mesh(new THREE.TorusGeometry(2.58, 0.045, 8, 44), this.mats.brass);
    lip.rotation.x = Math.PI / 2;
    lip.position.set(0, 0.03, FORTRESS_Z);
    this.root.add(lip);

    // Foreground Wooden Parapet & Toy Trophy Showcase Rail behind the Cannon!
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.56, 1.8), this.mats.oak);
    parapet.position.set(0, 0.14, 4.75);
    parapet.receiveShadow = true;
    this.root.add(parapet);

    const parapetTrim = new THREE.Mesh(new THREE.BoxGeometry(6.86, 0.07, 0.10), this.mats.brass);
    parapetTrim.position.set(0, 0.44, 3.86);
    this.root.add(parapetTrim);

    // Rolling Twilight-Shadowed Snow Hills neatly behind village cottages & pines!
    [
      { x: -4.2, z: -11.4, rx: 5.8, ry: 2.1, rz: 3.0 },
      { x:  4.4, z: -11.8, rx: 6.2, ry: 2.4, rz: 3.2 },
      { x:  0.0, z: -12.6, rx: 8.0, ry: 2.2, rz: 3.0 },
    ].forEach((h) => {
      const mound = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), this.mats.hillSnow);
      mound.scale.set(h.rx, h.ry, h.rz);
      mound.position.set(h.x, -0.2, h.z);
      this.root.add(mound);
    });

    // Two Cozy Warmly-Lit Alpine Holiday Cottages standing cleanly in front of hills (glowing windows unobstructed!)
    const buildCottage = (cx, cz, ry, scale = 1) => {
      const cg = new THREE.Group();
      cg.position.set(cx, 0, cz);
      cg.rotation.y = ry;
      cg.scale.setScalar(scale);

      const walls = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.3, 1.4), this.mats.oak);
      walls.position.y = 0.65;
      cg.add(walls);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.42, 1.15, 4), this.mats.snow);
      roof.rotation.y = Math.PI / 4;
      roof.position.y = 1.82;
      cg.add(roof);

      const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.85, 0.32), this.mats.crimson);
      chimney.position.set(0.45, 1.95, -0.18);
      cg.add(chimney);

      const winMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd46e').multiplyScalar(1.85) });
      [-0.36, 0.36].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.38), winMat);
        win.position.set(wx, 0.72, 0.71);
        cg.add(win);
      });
      this.root.add(cg);
    };
    buildCottage(-2.05, -6.5, 0.30, 0.90);
    buildCottage(2.15, -6.7, -0.32, 0.94);

    // Snow-Laden Alpine Pine Trees with warm fairy baubles framing courtyard & village cleanly!
    const buildPine = (px, pz, sc, lit = false) => {
      const pg = new THREE.Group();
      pg.position.set(px, 0, pz);
      pg.scale.setScalar(sc);
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.48, 8), this.mats.darkWood);
      trunk.position.y = 0.24;
      pg.add(trunk);
      [
        { r: 0.78, h: 0.95, y: 0.78, m: this.mats.pine },
        { r: 0.60, h: 0.86, y: 1.38, m: this.mats.pineFrost },
        { r: 0.40, h: 0.74, y: 1.92, m: this.mats.pine },
      ].forEach((t, ti) => {
        const c = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 8), t.m);
        c.position.y = t.y;
        pg.add(c);
        if (lit) {
          for (let b = 0; b < 3; b++) {
            const a = (b / 3) * Math.PI * 2 + ti;
            const dot = new THREE.Mesh(
              new THREE.SphereGeometry(0.055, 8, 6),
              new THREE.MeshBasicMaterial({ color: (b + ti) % 2 === 0 ? '#ffe082' : '#ff6868' })
            );
            dot.position.set(Math.cos(a) * t.r * 0.78, t.y - 0.14, Math.sin(a) * t.r * 0.78);
            pg.add(dot);
          }
        }
      });
      this.root.add(pg);
    };
    [
      [-2.85, -4.1, 1.02, true], [2.85, -4.2, 1.06, true],
      [-3.55, -6.0, 1.15, false], [3.55, -5.9, 1.12, false],
      [-0.65, -7.8, 0.92, true], [0.78, -7.9, 0.98, false],
    ].forEach(([x, z, s, lit]) => buildPine(x, z, s, lit));

    // Warm Glowing Victorian Streetlamp framed cleanly on Left Edge of Courtyard!
    const lamp = new THREE.Group();
    lamp.position.set(-2.12, 0, -2.05);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.4, 10), this.mats.coal);
    pole.position.y = 1.2;
    lamp.add(pole);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 12, 10),
      new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffda78').multiplyScalar(1.9) })
    );
    bulb.position.y = 2.48;
    lamp.add(bulb);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.20, 6), this.mats.coal);
    cap.position.y = 2.70;
    lamp.add(cap);
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: this.textures.starSpark,
        color: '#ffcf68',
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.position.y = 2.48;
    halo.scale.set(1.1, 1.1, 1);
    lamp.add(halo);
    this.root.add(lamp);
  }

  // ---- FOREGROUND CARVED OAK & BRUSHED BRASS TOY SNOWBALL CANNON ----
  _buildBrassSnowCannon() {
    const base = new THREE.Group();
    base.position.copy(CANNON_POS);

    // Oak carriage cheeks + twin brass spoked wheels
    [-0.36, 0.36].forEach((side) => {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.42, 0.85), this.mats.oak);
      cheek.position.set(side, 0.22, 0.05);
      cheek.castShadow = true;
      base.add(cheek);

      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.05, 10, 22), this.mats.brass);
      wheel.rotation.y = Math.PI / 2;
      wheel.position.set(side * 1.38, 0.24, 0.14);
      wheel.castShadow = true;
      base.add(wheel);

      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 12), this.mats.crimson);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(side * 1.38, 0.24, 0.14);
      base.add(hub);
    });

    // Swiveling Yaw/Pitch Brass Barrel Assembly
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.46, 0);

    const barrelGroup = new THREE.Group();
    // Turned flared antique brass cannon barrel pointing along -Z!
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 1.35, 22), this.mats.brass);
    barrel.rotation.x = Math.PI / 2;
    barrel.position.z = -0.30;
    barrel.castShadow = true;
    barrelGroup.add(barrel);

    // Decorative crimson velvet collar & brass muzzle flange ring
    const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.052, 10, 24), this.mats.brass);
    muzzleRing.position.z = -0.96;
    barrelGroup.add(muzzleRing);

    const midBand = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 10, 24), this.mats.crimson);
    midBand.position.z = -0.25;
    barrelGroup.add(midBand);

    const cascabel = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), this.mats.brass);
    cascabel.position.z = 0.44;
    barrelGroup.add(cascabel);

    // Visibly loaded special projectile peeking cleanly out of cannon muzzle!
    const loaded = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 14), this.mats.snow);
    loaded.position.set(0, 0, -0.96);
    barrelGroup.add(loaded);
    this.loadedAmmoMesh = loaded;

    pivot.add(barrelGroup);
    base.add(pivot);
    this.root.add(base);

    this.cannonPivot = pivot;
    this.barrelGroup = barrelGroup;
  }

  _buildAimPreview() {
    const dotGeo = new THREE.SphereGeometry(0.068, 10, 8);
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: '#ffe688',
        transparent: true,
        opacity: 0.90 - i * 0.04,
      });
      const dot = new THREE.Mesh(dotGeo, mat);
      dot.visible = false;
      this.root.add(dot);
      this.aimDots.push(dot);
    }

    // Crisp 3D Target Reticle Ring projected onto the fortress target plane!
    const ret = new THREE.Group();
    const outer = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.036, 8, 28),
      new THREE.MeshBasicMaterial({ color: '#ffe680' })
    );
    const inner = new THREE.Mesh(
      new THREE.RingGeometry(0.06, 0.12, 20),
      new THREE.MeshBasicMaterial({ color: '#ff5c4a', side: THREE.DoubleSide })
    );
    ret.add(outer, inner);
    ret.visible = false;
    this.root.add(ret);
    this.aimReticle = ret;
  }

  _buildFallingSnow() {
    const count = 58;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] = (Math.random() - 0.5) * 11.0;
      pos[i * 3 + 1] = Math.random() * 8.0;
      pos[i * 3 + 2] = -7.5 + Math.random() * 13.0;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      map: this.textures.snowPuff,
      color: '#ffffff',
      size: 0.19,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });
    this.snowfall = new THREE.Points(geo, mat);
    this.root.add(this.snowfall);
  }

  // ---- SCULPTED 3D FORTRESS PIECES & COLLECTIBLE TOYS ----
  _createPieceMesh(def) {
    const g = new THREE.Group();

    if (def.type === 'ice') {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(def.w, def.h, def.d), this.mats.ice);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      g.add(mesh);
    } else if (def.type === 'gingerbread') {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(def.w, def.h, def.d), this.mats.gingerbread);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      g.add(mesh);
      // Frosting/snow cap along the top edge of every gingerbread bridge!
      const snowCap = new THREE.Mesh(new THREE.BoxGeometry(def.w + 0.04, 0.075, def.d + 0.04), this.mats.snow);
      snowCap.position.y = def.h * 0.5 + 0.02;
      g.add(snowCap);
    } else if (def.type === 'candy') {
      const rad = def.w * 0.52;
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, def.h, 16), this.mats.candyCane);
      cyl.castShadow = true;
      cyl.receiveShadow = true;
      g.add(cyl);
      [-def.h * 0.47, def.h * 0.47].forEach((ry) => {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(rad * 1.12, rad * 1.12, 0.07, 16), this.mats.brass);
        cap.position.y = ry;
        g.add(cap);
      });
    } else if (def.type === 'bomb') {
      // Glossy Glowing Crimson Christmas Bauble-Bomb with Brass Crown & Sparking Fuse!
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(def.r, 20, 16), this.mats.bombMat);
      sphere.castShadow = true;
      g.add(sphere);

      const band = new THREE.Mesh(new THREE.TorusGeometry(def.r * 1.02, 0.032, 8, 22), this.mats.brass);
      band.rotation.x = Math.PI / 2;
      g.add(band);

      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.12, 12), this.mats.brass);
      cap.position.y = def.r + 0.03;
      g.add(cap);

      const spark = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.textures.starSpark,
          color: '#ffcf54',
          transparent: true,
          opacity: 0.95,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      spark.position.y = def.r + 0.19;
      spark.scale.set(0.42, 0.42, 1);
      g.add(spark);
      g.userData.spark = spark;
    } else if (def.type === 'gift') {
      const box = new THREE.Mesh(new THREE.BoxGeometry(def.w, def.h, def.d), this.mats.giftWrap);
      box.castShadow = true;
      g.add(box);
      const ribA = new THREE.Mesh(new THREE.BoxGeometry(def.w * 0.22, def.h + 0.03, def.d + 0.03), this.mats.brass);
      const ribB = new THREE.Mesh(new THREE.BoxGeometry(def.w + 0.03, def.h + 0.03, def.d * 0.22), this.mats.brass);
      g.add(ribA, ribB);
      const bow = createBowMesh(this.mats.brass, 1.35);
      bow.position.y = def.h * 0.52;
      g.add(bow);
    } else if (def.type === 'snowman' || def.type === 'iceking') {
      const isKing = def.type === 'iceking';
      const s = isKing ? 1.42 : 1.0;

      // Plump lower snow belly
      const bot = new THREE.Mesh(new THREE.SphereGeometry(0.34 * s, 18, 14), this.mats.snow);
      bot.position.y = -0.18 * s;
      bot.castShadow = true;
      g.add(bot);

      // Head sphere
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.24 * s, 16, 14), this.mats.snow);
      head.position.y = 0.28 * s;
      head.castShadow = true;
      g.add(head);

      // Festive Crimson Knit Scarf + trailing scarf tail
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.22 * s, 0.055 * s, 8, 18), isKing ? this.mats.crimson : this.mats.emerald);
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 0.08 * s;
      g.add(scarf);

      // Pointy Orange Carrot Nose!
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.05 * s, 0.24 * s, 10), this.mats.carrot);
      nose.rotation.x = Math.PI / 2;
      nose.position.set(0, 0.28 * s, 0.28 * s);
      g.add(nose);

      // Coal eyes & mischievous V-shaped grumpy eyebrows!
      [-0.085 * s, 0.085 * s].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.034 * s, 8, 8), this.mats.coal);
        eye.position.set(ex, 0.34 * s, 0.21 * s);
        g.add(eye);
        const brow = new THREE.Mesh(new THREE.BoxGeometry(0.095 * s, 0.025 * s, 0.03 * s), this.mats.coal);
        brow.position.set(ex, 0.40 * s, 0.22 * s);
        brow.rotation.z = ex < 0 ? -0.35 : 0.35;
        g.add(brow);
      });

      // Twig arms
      [-1, 1].forEach((side) => {
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.022 * s, 0.026 * s, 0.42 * s, 6), this.mats.darkWood);
        arm.position.set(side * 0.38 * s, 0.02 * s, 0);
        arm.rotation.z = side * -0.95;
        g.add(arm);
      });

      if (isKing) {
        // Gleaming 3D Gilded Brass Royal Crown with Ruby Gems!
        const crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.23 * s, 0.19 * s, 0.16 * s, 16), this.mats.brass);
        crownBand.position.y = 0.56 * s;
        g.add(crownBand);
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2;
          const spike = new THREE.Mesh(new THREE.ConeGeometry(0.055 * s, 0.18 * s, 4), this.mats.brass);
          spike.position.set(Math.cos(a) * 0.18 * s, 0.68 * s, Math.sin(a) * 0.18 * s);
          g.add(spike);
        }
        const ruby = new THREE.Mesh(new THREE.OctahedronGeometry(0.065 * s, 0), this.mats.crimson);
        ruby.position.set(0, 0.56 * s, 0.23 * s);
        g.add(ruby);
      } else {
        // Jaunty Tilted Black Silk Top Hat with Crimson Band!
        const hat = new THREE.Group();
        hat.position.set(0.03 * s, 0.50 * s, 0);
        hat.rotation.z = -0.14;
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.25 * s, 0.25 * s, 0.035 * s, 16), this.mats.coal);
        const top = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.17 * s, 0.24 * s, 16), this.mats.coal);
        top.position.y = 0.13 * s;
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.175 * s, 0.175 * s, 0.055 * s, 16), this.mats.crimson);
        band.position.y = 0.045 * s;
        hat.add(brim, top, band);
        g.add(hat);
      }
    }

    return g;
  }

  // Handcrafted 3D Rescued Toy Models for the Foreground Showcase Shelf!
  _createRescuedToyMesh(kind) {
    const g = new THREE.Group();
    if (kind === 'train') {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.28, 14), this.mats.crimson);
      b.rotation.z = Math.PI / 2; b.position.set(0.04, 0.14, 0); g.add(b);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.20, 0.18), this.mats.emerald);
      cab.position.set(-0.12, 0.16, 0); g.add(cab);
      const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.025, 0.12, 10), this.mats.brass);
      stack.position.set(0.12, 0.24, 0); g.add(stack);
    } else if (kind === 'drum') {
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.20, 18), this.mats.crimson);
      shell.position.y = 0.11; g.add(shell);
      const head = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.152, 0.015, 18), this.mats.snow);
      head.position.y = 0.215; g.add(head);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.018, 8, 20), this.mats.brass);
      rim.rotation.x = Math.PI / 2; rim.position.y = 0.20; g.add(rim);
      [-1, 1].forEach((s) => {
        const st = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.014, 0.26, 6), this.mats.oak);
        st.rotation.z = Math.PI / 2; st.rotation.y = s * 0.45; st.position.y = 0.235; g.add(st);
      });
    } else if (kind === 'globe') {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.09, 16), this.mats.darkWood);
      base.position.y = 0.045; g.add(base);
      const tr = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 7), this.mats.pineFrost);
      tr.position.y = 0.17; g.add(tr);
      const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), this.mats.brass);
      st.position.y = 0.27; g.add(st);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.165, 18, 14), this.mats.crystalGlass);
      dome.position.y = 0.20; g.add(dome);
    } else if (kind === 'stocking') {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.075, 0.22, 14), this.mats.crimson);
      leg.position.y = 0.14; g.add(leg);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.07, 14), this.mats.snow);
      cuff.position.y = 0.25; g.add(cuff);
      const coin = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 12), this.mats.brass);
      coin.position.y = 0.30; coin.rotation.x = 0.5; g.add(coin);
    } else {
      // 'star'
      const spGeo = new THREE.ConeGeometry(0.05, 0.16, 4);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const sp = new THREE.Mesh(spGeo, this.mats.brass);
        sp.position.set(Math.cos(a) * 0.07, 0.19 + Math.sin(a) * 0.07, 0);
        sp.rotation.z = a - Math.PI / 2;
        g.add(sp);
      }
    }
    return g;
  }

  // ---- LOAD STAGE FORTRESS ----
  loadStage(idx) {
    this.stageIdx = idx;
    this._clearFortressEntities();
    if (this.victoryShowcase) {
      this.root.remove(this.victoryShowcase);
      this.victoryShowcase = null;
    }

    const def = STAGE_DEFS[idx];
    for (const p of def.pieces) {
      const mesh = this._createPieceMesh(p);
      const px = p.x;
      const py = p.y;
      const pz = FORTRESS_Z + (p.z || 0);
      mesh.position.set(px, py, pz);
      this.root.add(mesh);

      const isRound = p.type === 'bomb' || p.type === 'snowman' || p.type === 'iceking';
      const hx = isRound ? p.r : p.w * 0.5;
      const hy = isRound ? (p.type === 'iceking' ? 0.68 : (p.type === 'snowman' ? 0.52 : p.r)) : p.h * 0.5;
      const hz = isRound ? p.r : p.d * 0.5;

      this.pieces.push({
        type: p.type,
        toy: p.toy || 'star',
        x: px,
        y: py,
        z: pz,
        hx,
        hy,
        hz,
        vx: 0,
        vy: 0,
        vz: 0,
        angVel: new THREE.Vector3(),
        hp: p.type === 'iceking' ? 2 : (p.type === 'gingerbread' ? 2 : 1),
        sleeping: true,
        alive: true,
        hitCooldown: 0,
        mesh,
      });
    }
  }

  _clearFortressEntities() {
    this.pieces.forEach((p) => this.root.remove(p.mesh));
    this.pieces = [];
    this.projectiles.forEach((pr) => this.root.remove(pr.mesh));
    this.projectiles = [];
    this.debris.forEach((d) => this.root.remove(d.mesh));
    this.debris = [];
    this.particles.forEach((pt) => this.root.remove(pt.sprite));
    this.particles = [];
  }

  rescueRemainingStageGifts() {
    for (const p of this.pieces) {
      if (p.alive && p.type === 'gift') {
        this._destroyPiece(p, new THREE.Vector3(0, 4, 0));
      }
    }
  }

  resetAll() {
    this._clearFortressEntities();
    this.rescuedToys.forEach((t) => this.root.remove(t));
    this.rescuedToys = [];
    this.flyingToys.forEach((ft) => this.root.remove(ft.mesh));
    this.flyingToys = [];
    if (this.victoryShowcase) {
      this.root.remove(this.victoryShowcase);
      this.victoryShowcase = null;
    }
    this.loadStage(0);
  }

  setCurrentAmmo(ammoType) {
    this.currentAmmo = ammoType;
    if (!this.loadedAmmoMesh) return;
    if (ammoType === 'bomb') {
      this.loadedAmmoMesh.material = this.mats.bombMat;
      this.loadedAmmoMesh.scale.setScalar(1.08);
    } else if (ammoType === 'triple') {
      this.loadedAmmoMesh.material = this.mats.tripleMat;
      this.loadedAmmoMesh.scale.setScalar(1.02);
    } else if (ammoType === 'bell') {
      this.loadedAmmoMesh.material = this.mats.brass;
      this.loadedAmmoMesh.scale.setScalar(1.32);
    } else {
      this.loadedAmmoMesh.material = this.mats.snow;
      this.loadedAmmoMesh.scale.setScalar(1.0);
    }
    this.loadedAmmoMesh.visible = true;
  }

  getRemainingTargets() {
    return this.pieces.filter((p) => p.alive && (p.type === 'snowman' || p.type === 'iceking')).length;
  }

  hasActiveProjectiles() {
    return this.projectiles.length > 0;
  }

  hasSplittableTriple() {
    return this.projectiles.some((pr) => pr.ammo === 'triple' && !pr.hasSplit && pr.age > 0.08);
  }

  // ---- EXACT BALLISTIC SOLVER & 3D AIM ARC ----
  _getMuzzleWorldPos() {
    const v = new THREE.Vector3(0, 0, -1.0);
    this.barrelGroup.localToWorld(v);
    return v;
  }

  _solveBallistic(start, target) {
    const dist = start.distanceTo(target);
    // Crisp flat-arc timing + subtle low-target compensation so ground bombs are 100% bullseye!
    const flightT = Math.max(0.36, Math.min(0.58, dist * 0.056));
    const aimY = target.y < 0.72 ? target.y + 0.14 : target.y;
    const vx = (target.x - start.x) / flightT;
    const vz = (target.z - start.z) / flightT;
    const vy = (aimY - start.y + 0.5 * GRAVITY * flightT * flightT) / flightT;
    return { vel: new THREE.Vector3(vx, vy, vz), flightT };
  }

  updateAimTarget(worldTarget, aiming = true) {
    this.isAiming = aiming;
    this.aimTarget.set(
      THREE.MathUtils.clamp(worldTarget.x, -2.35, 2.35),
      THREE.MathUtils.clamp(worldTarget.y, 0.25, 4.45),
      FORTRESS_Z
    );

    // Orient 3D brass cannon smoothly toward target!
    const dx = this.aimTarget.x - CANNON_POS.x;
    const dy = this.aimTarget.y - (CANNON_POS.y + 0.46);
    const dz = this.aimTarget.z - CANNON_POS.z;
    const yaw = Math.atan2(-dx, -dz);
    const horiz = Math.hypot(dx, dz);
    const pitch = Math.atan2(dy + 1.45, horiz);
    this.cannonPivot.rotation.y = THREE.MathUtils.clamp(yaw, -0.55, 0.55);
    this.barrelGroup.rotation.x = THREE.MathUtils.clamp(pitch, 0.08, 0.65);

    if (!aiming) {
      this.aimDots.forEach((d) => { d.visible = false; });
      this.aimReticle.visible = false;
      return;
    }

    const start = this._getMuzzleWorldPos();
    const { vel, flightT } = this._solveBallistic(start, this.aimTarget);

    for (let i = 0; i < this.aimDots.length; i++) {
      const t = ((i + 1) / (this.aimDots.length + 1)) * flightT;
      const px = start.x + vel.x * t;
      const py = start.y + vel.y * t - 0.5 * GRAVITY * t * t;
      const pz = start.z + vel.z * t;
      this.aimDots[i].position.set(px, py, pz);
      this.aimDots[i].visible = true;
    }

    this.aimReticle.position.set(this.aimTarget.x, this.aimTarget.y, FORTRESS_Z + 0.46);
    this.aimReticle.visible = true;
  }

  fireCannon(ammoType = 'snowball') {
    const start = this._getMuzzleWorldPos();
    const { vel } = this._solveBallistic(start, this.aimTarget);

    this._spawnProjectile(start, vel, ammoType, false);
    this.cannonRecoil = 1.0;
    this.aimDots.forEach((d) => { d.visible = false; });
    this.aimReticle.visible = false;
    this.isAiming = false;

    // Pillowy white snow-smoke puff out of brass muzzle!
    this._spawnSnowPuff(start, 10, '#f4f8ff');
    if (this.cb.onCannonFire) this.cb.onCannonFire(ammoType);
  }

  _spawnProjectile(pos, vel, ammoType, alreadySplit = false) {
    const rad = ammoType === 'bell' ? 0.34 : (ammoType === 'bomb' ? 0.27 : 0.23);
    const mat = ammoType === 'bomb'
      ? this.mats.bombMat
      : (ammoType === 'triple' ? this.mats.tripleMat : (ammoType === 'bell' ? this.mats.brass : this.mats.snow));

    const mesh = new THREE.Mesh(new THREE.SphereGeometry(rad, 18, 14), mat);
    mesh.position.copy(pos);
    mesh.castShadow = true;
    this.root.add(mesh);

    this.projectiles.push({
      ammo: ammoType,
      pos: pos.clone(),
      vel: vel.clone(),
      r: rad,
      age: 0,
      pierceLeft: ammoType === 'bell' ? 4 : 1,
      hasSplit: alreadySplit,
      mesh,
    });
  }

  triggerTripleSplit() {
    let splitDone = false;
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      if (pr.ammo === 'triple' && !pr.hasSplit && pr.age > 0.08) {
        pr.hasSplit = true;
        splitDone = true;
        const leftVel = pr.vel.clone().add(new THREE.Vector3(-2.6, 0.9, 0));
        const rightVel = pr.vel.clone().add(new THREE.Vector3(2.6, 0.9, 0));
        this._spawnProjectile(pr.pos, leftVel, 'triple', true);
        this._spawnProjectile(pr.pos, rightVel, 'triple', true);
        this._spawnSparkBurst(pr.pos, 16, '#9ae8ff');
      }
    }
    if (splitDone && this.cb.onTripleSplit) this.cb.onTripleSplit();
    return splitDone;
  }

  // ---- REAL 3D DESTRUCTION, SHATTERING, EXPLOSIONS & DOMINO COLLAPSES! ----
  _explodeAt(origin, radius = 2.85, power = 11.5) {
    this._spawnSparkBurst(origin, 34, '#ffae42');
    this._spawnSnowPuff(origin, 14, '#ffe2b8');

    // Expanding 3D golden shockwave sphere!
    const sw = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 18, 14),
      new THREE.MeshBasicMaterial({ color: '#ffba52', transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    sw.position.copy(origin);
    this.root.add(sw);
    this.particles.push({ sprite: sw, vel: new THREE.Vector3(), t: 0, ttl: 0.36, isShockwave: true, maxScale: radius * 2.1 });

    if (this.cb.onExplosion) this.cb.onExplosion(origin);

    for (const p of this.pieces) {
      if (!p.alive) continue;
      const dx = p.x - origin.x;
      const dy = p.y - origin.y;
      const dz = p.z - origin.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist < radius) {
        const falloff = 1 - dist / radius;
        p.sleeping = false;
        const nx = dist > 0.05 ? dx / dist : (Math.random() - 0.5);
        const ny = dist > 0.05 ? dy / dist : 0.7;
        const nz = dist > 0.05 ? dz / dist : -0.3;
        p.vx += nx * power * (0.45 + falloff);
        p.vy += Math.abs(ny) * power * 0.65 + 4.0 * falloff;
        p.vz += nz * power * 0.55;
        p.angVel.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, -nx * 9);

        if (p.type === 'bomb') {
          this._destroyPiece(p, new THREE.Vector3(nx * 5, 4, nz * 3));
        } else if (falloff > 0.25 || p.type === 'ice' || p.type === 'snowman' || p.type === 'gift') {
          this._damagePiece(p, 2, new THREE.Vector3(nx * power, 5.5, nz * 4));
        }
      }
    }
    this._wakeUnsupportedBlocks();
  }

  _damagePiece(p, dmg, impulseVec) {
    if (!p.alive) return;
    p.sleeping = false;
    p.hp -= dmg;
    p.vx += impulseVec.x * 0.45;
    p.vy += Math.max(1.2, impulseVec.y * 0.35);
    p.vz += impulseVec.z * 0.35;
    p.angVel.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, -impulseVec.x * 0.8);

    if (p.hp <= 0) {
      this._destroyPiece(p, impulseVec);
    } else {
      // Cracked hit feedback (gingerbread / ice-king armor hit!)
      this._spawnSnowPuff(new THREE.Vector3(p.x, p.y, p.z), 6, p.type === 'gingerbread' ? '#d4945c' : '#e6f4ff');
      if (this.cb.onWoodCrunch) this.cb.onWoodCrunch(false, { x: p.x, y: p.y, z: p.z });
    }
    this._wakeUnsupportedBlocks();
  }

  _destroyPiece(p, impulseVec) {
    if (!p.alive) return;
    p.alive = false;
    const pos = new THREE.Vector3(p.x, p.y, p.z);
    this.root.remove(p.mesh);

    if (p.type === 'bomb') {
      this._explodeAt(pos, 2.95, 12.2);
      return;
    }

    if (p.type === 'ice') {
      // SHATTER into 10 glittering spinning crystal ice shards!
      for (let i = 0; i < 10; i++) {
        const sh = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.11 + Math.random() * 0.09, 0),
          this.mats.ice
        );
        sh.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * p.hx, (Math.random() - 0.5) * p.hy, (Math.random() - 0.5) * p.hz));
        this.root.add(sh);
        this.debris.push({
          mesh: sh,
          vel: new THREE.Vector3((Math.random() - 0.5) * 7 + impulseVec.x * 0.3, 2.2 + Math.random() * 4.5, (Math.random() - 0.5) * 5),
          angVel: new THREE.Vector3(Math.random() * 14, Math.random() * 14, Math.random() * 14),
          t: 0,
          ttl: 1.05,
        });
      }
      this._spawnSparkBurst(pos, 10, '#bdf0ff');
      if (this.cb.onIceShatter) this.cb.onIceShatter(pos);
    } else if (p.type === 'gingerbread' || p.type === 'candy') {
      // Break into tumbling gingerbread / peppermint chunks!
      const mat = p.type === 'candy' ? this.mats.candyCane : this.mats.gingerbread;
      for (let i = 0; i < 6; i++) {
        const chunk = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, 0.22), mat);
        chunk.position.copy(pos).add(new THREE.Vector3((Math.random() - 0.5) * p.hx, (Math.random() - 0.5) * p.hy, 0));
        chunk.castShadow = true;
        this.root.add(chunk);
        this.debris.push({
          mesh: chunk,
          vel: new THREE.Vector3((Math.random() - 0.5) * 6 + impulseVec.x * 0.25, 2.0 + Math.random() * 4.0, (Math.random() - 0.5) * 4),
          angVel: new THREE.Vector3(Math.random() * 10, Math.random() * 10, Math.random() * 10),
          t: 0,
          ttl: 1.15,
        });
      }
      if (this.cb.onWoodCrunch) this.cb.onWoodCrunch(true, pos);
    } else if (p.type === 'snowman' || p.type === 'iceking') {
      const isKing = p.type === 'iceking';
      // HILARIOUS SNOWMAN EXPLOSION: Flying Top Hat / Royal Crown + Carrot Nose + Snow Cloud!!
      this._spawnSnowPuff(pos, isKing ? 22 : 14, '#f2f8ff');
      this._spawnSparkBurst(pos, isKing ? 34 : 18, '#ffe688');

      // Launch spinning Top Hat OR Golden Royal Crown soaring high into the air!
      const hatMesh = isKing
        ? new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.22, 14), this.mats.brass)
        : new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.26, 14), this.mats.coal);
      hatMesh.position.copy(pos).add(new THREE.Vector3(0, 0.45, 0));
      this.root.add(hatMesh);
      this.debris.push({
        mesh: hatMesh,
        vel: new THREE.Vector3((Math.random() - 0.5) * 4.5, isKing ? 8.2 : 6.4, 2.2),
        angVel: new THREE.Vector3(8, 12, 9),
        t: 0,
        ttl: 1.65,
      });

      // Launch flying Orange Carrot Nose!
      const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 8), this.mats.carrot);
      carrot.position.copy(pos).add(new THREE.Vector3(0, 0.22, 0.2));
      this.root.add(carrot);
      this.debris.push({
        mesh: carrot,
        vel: new THREE.Vector3((Math.random() - 0.5) * 5.5, 5.2, 3.4),
        angVel: new THREE.Vector3(14, 9, 11),
        t: 0,
        ttl: 1.35,
      });

      const remaining = this.getRemainingTargets();
      if (this.cb.onSnowmanPop) this.cb.onSnowmanPop(isKing, remaining === 0, pos);
    } else if (p.type === 'gift') {
      // RESCUED GIFT BURSTS OPEN -> Launches a real 3D Collectible Toy onto the Foreground Trophy Rail!!
      this._spawnSparkBurst(pos, 26, '#ffe580');
      this._rescueToyFrom(pos, p.toy);
      if (this.cb.onGiftRescue) this.cb.onGiftRescue(p.toy, pos);
    }

    this._wakeUnsupportedBlocks();
  }

  _rescueToyFrom(origin, toyKind) {
    const toyMesh = this._createRescuedToyMesh(toyKind);
    toyMesh.position.copy(origin);
    toyMesh.scale.setScalar(0.5);
    this.root.add(toyMesh);

    const slotIdx = this.rescuedToys.length;
    const slotXs = [-1.75, 1.75, -1.25, 1.25, -2.25, 2.25];
    const targetX = slotXs[slotIdx % slotXs.length];
    const end = new THREE.Vector3(targetX, 0.44, 4.18);

    this.flyingToys.push({
      mesh: toyMesh,
      start: origin.clone(),
      end,
      t: 0,
      dur: 0.92,
    });
    this.rescuedToys.push(toyMesh);
  }

  // Wake any block whose supporting surface underneath shattered or moved away!
  _wakeUnsupportedBlocks() {
    let changed = true;
    while (changed) {
      changed = false;
      for (const p of this.pieces) {
        if (!p.alive || !p.sleeping) continue;
        if (p.y - p.hy <= 0.08) continue; // Resting solidly on snow ground

        // Count left-half and right-half support underneath this block
        let supportCount = 0;
        let supportXSum = 0;
        for (const below of this.pieces) {
          if (!below.alive || below === p || !below.sleeping) continue;
          const belowTop = below.y + below.hy;
          const pBot = p.y - p.hy;
          if (Math.abs(belowTop - pBot) < 0.22) {
            const overlapX = Math.min(p.x + p.hx, below.x + below.hx) - Math.max(p.x - p.hx, below.x - below.hx);
            if (overlapX > 0.08) {
              supportCount++;
              supportXSum += below.x;
            }
          }
        }

        // Wide bridge missing one end support OR completely unsupported -> WAKE & TIP!
        const isWideBridge = p.hx > 0.85;
        if (supportCount === 0 || (isWideBridge && supportCount === 1 && Math.abs((supportXSum / supportCount) - p.x) > 0.45)) {
          p.sleeping = false;
          const tiltDir = supportCount === 1 ? Math.sign(p.x - supportXSum) : (Math.random() > 0.5 ? 1 : -1);
          p.vx += tiltDir * 1.15;
          p.angVel.z = -tiltDir * 2.8;
          changed = true;
        }
      }
    }
  }

  // Victory 3D Showcase Diorama (Ornate Jewelled Ice-King Crown + 5 Handcrafted Rescued Toys!)
  showVictoryShowcase() {
    this._clearFortressEntities();
    const g = new THREE.Group();
    g.position.set(0, 0.08, FORTRESS_Z + 0.55);
    g.scale.setScalar(0.05);

    const ped = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.34, 0.34, 30), this.mats.oak);
    ped.position.y = 0.17;
    ped.castShadow = true;
    g.add(ped);

    const trim = new THREE.Mesh(new THREE.TorusGeometry(1.20, 0.055, 10, 32), this.mats.brass);
    trim.rotation.x = Math.PI / 2;
    trim.position.y = 0.34;
    g.add(trim);

    // Ornate Hollow Jewelled Royal Crown of the Ice-King with Crimson Velvet Cushion!
    const cushion = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), this.mats.crimson);
    cushion.scale.set(1, 0.65, 1);
    cushion.position.y = 0.56;
    g.add(cushion);

    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.49, 0.44, 0.24, 22, 1, true), this.mats.brass);
    band.material = this.mats.brass.clone();
    band.material.side = THREE.DoubleSide;
    band.position.y = 0.48;
    g.add(band);

    const bandRim = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.036, 8, 24), this.mats.brass);
    bandRim.rotation.x = Math.PI / 2;
    bandRim.position.y = 0.59;
    g.add(bandRim);

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.30, 5), this.mats.brass);
      sp.position.set(Math.cos(a) * 0.45, 0.74, Math.sin(a) * 0.45);
      g.add(sp);
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), this.mats.snow);
      pearl.position.set(Math.cos(a) * 0.45, 0.90, Math.sin(a) * 0.45);
      g.add(pearl);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 0), i % 2 === 0 ? this.mats.crimson : this.mats.emerald);
      gem.position.set(Math.cos(a) * 0.48, 0.48, Math.sin(a) * 0.48);
      g.add(gem);
    }

    // Orbiting rescued 3D toys arranged cleanly around the crown pedestal!
    const toyTypes = ['train', 'drum', 'globe', 'stocking', 'star'];
    toyTypes.forEach((tk, idx) => {
      const a = (idx / toyTypes.length) * Math.PI * 2;
      const tm = this._createRescuedToyMesh(tk);
      tm.scale.setScalar(1.28);
      tm.position.set(Math.cos(a) * 0.88, 0.36, Math.sin(a) * 0.88);
      tm.rotation.y = -a;
      g.add(tm);
    });

    this.root.add(g);
    this.victoryShowcase = g;
    this._spawnSparkBurst(new THREE.Vector3(0, 1.35, FORTRESS_Z + 0.55), 18, '#ffe888');
  }

  _spawnSparkBurst(origin, count, colorHex) {
    for (let i = 0; i < count; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.textures.starSpark,
          color: colorHex,
          transparent: true,
          opacity: 1,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sp.position.copy(origin);
      const sz = 0.24 + Math.random() * 0.28;
      sp.scale.set(sz, sz, 1);
      this.root.add(sp);
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.0 + Math.random() * 4.8;
      this.particles.push({
        sprite: sp,
        vel: new THREE.Vector3(Math.cos(ang) * spd, 1.8 + Math.random() * 4.2, Math.sin(ang) * spd),
        t: 0,
        ttl: 0.48 + Math.random() * 0.34,
        isSmoke: false,
      });
    }
  }

  _spawnSnowPuff(origin, count, colorHex = '#f2f8ff') {
    for (let i = 0; i < count; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: this.textures.snowPuff,
          color: colorHex,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        })
      );
      sp.position.copy(origin);
      const sz = 0.36 + Math.random() * 0.36;
      sp.scale.set(sz, sz, 1);
      this.root.add(sp);
      const ang = Math.random() * Math.PI * 2;
      const spd = 1.0 + Math.random() * 2.6;
      this.particles.push({
        sprite: sp,
        vel: new THREE.Vector3(Math.cos(ang) * spd, 1.0 + Math.random() * 2.4, Math.sin(ang) * spd),
        t: 0,
        ttl: 0.55 + Math.random() * 0.35,
        isSmoke: true,
      });
    }
  }

  // ---- MAIN SIMULATION UPDATE ----
  update(dt) {
    this.time += dt;
    if (this.skyMat) this.skyMat.uniforms.uTime.value = this.time;

    // Cannon barrel recoil recovery
    this.cannonRecoil = Math.max(0, this.cannonRecoil - dt * 5.2);
    this.barrelGroup.position.z = this.cannonRecoil * 0.34;
    if (this.loadedAmmoMesh) {
      this.loadedAmmoMesh.visible = !this.hasActiveProjectiles();
    }

    // Reticle spin
    if (this.aimReticle && this.aimReticle.visible) {
      this.aimReticle.rotation.z += dt * 2.4;
      this.aimReticle.scale.setScalar(1 + Math.sin(this.time * 8) * 0.08);
    }

    // 1. Update Active Projectiles & Collisions with Fortress Pieces!
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.age += dt;
      pr.vel.y -= GRAVITY * dt;
      pr.pos.addScaledVector(pr.vel, dt);
      pr.mesh.position.copy(pr.pos);
      pr.mesh.rotation.x -= dt * 10;

      // Subtle flight trail puffs
      if (Math.random() < dt * 28) {
        this._spawnSnowPuff(pr.pos, 1, pr.ammo === 'bomb' ? '#ffbe68' : '#ebf6ff');
      }

      let consumed = false;
      for (const p of this.pieces) {
        if (!p.alive) continue;
        // Expanded friendly hit test so shots feel punchy & accurate!
        const dx = Math.max(0, Math.abs(pr.pos.x - p.x) - p.hx);
        const dy = Math.max(0, Math.abs(pr.pos.y - p.y) - p.hy);
        const dz = Math.max(0, Math.abs(pr.pos.z - p.z) - p.hz);
        const dist = Math.hypot(dx, dy, dz);
        if (dist < pr.r + 0.08) {
          if (pr.ammo === 'bomb') {
            this._explodeAt(pr.pos.clone(), 2.85, 11.8);
            consumed = true;
            break;
          }
          const dmg = pr.ammo === 'bell' ? 2 : 1;
          this._damagePiece(p, dmg, pr.vel.clone().multiplyScalar(0.85));
          pr.pierceLeft--;
          if (pr.pierceLeft <= 0) {
            this._spawnSnowPuff(pr.pos, 7, '#f0f7ff');
            consumed = true;
            break;
          }
        }
      }

      // Ground bounce or out-of-bounds cleanup
      if (!consumed && pr.pos.y < pr.r) {
        if (pr.ammo === 'bomb') {
          this._explodeAt(pr.pos.clone(), 2.65, 10.5);
          consumed = true;
        } else {
          pr.pos.y = pr.r;
          pr.vel.y = Math.abs(pr.vel.y) * 0.42;
          pr.vel.x *= 0.72;
          pr.vel.z *= 0.72;
          this._spawnSnowPuff(pr.pos, 4, '#eef6ff');
          if (pr.age > 1.2 || pr.vel.length() < 2.2) consumed = true;
        }
      }
      if (pr.age > 2.6 || pr.pos.z < -12 || Math.abs(pr.pos.x) > 9) consumed = true;

      if (consumed) {
        this.root.remove(pr.mesh);
        this.projectiles.splice(i, 1);
      }
    }

    // 2. Update Falling & Tumbling Fortress Pieces (Real Domino Crushing!)
    for (const p of this.pieces) {
      if (!p.alive) continue;
      p.hitCooldown = Math.max(0, p.hitCooldown - dt);

      // Animate glowing bomb sparks & subtle cheeky snowman bob while sleeping
      if (p.type === 'bomb' && p.mesh.userData.spark) {
        const sc = 0.36 + 0.14 * Math.sin(this.time * 18 + p.x);
        p.mesh.userData.spark.scale.set(sc, sc, 1);
      }
      if (p.sleeping && (p.type === 'snowman' || p.type === 'iceking')) {
        p.mesh.rotation.z = Math.sin(this.time * 3.4 + p.x * 2) * 0.06;
        continue;
      }
      if (p.sleeping) continue;

      // Active dynamic gravity & tumbling!
      p.vy -= GRAVITY * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.z += p.vz * dt;

      p.mesh.position.set(p.x, p.y, p.z);
      p.mesh.rotation.x += p.angVel.x * dt;
      p.mesh.rotation.y += p.angVel.y * dt;
      p.mesh.rotation.z += p.angVel.z * dt;

      // Ground impact check (falling snowmen / fragile ice / bombs shatter on hard slam!)
      const floorY = p.hy * 0.85;
      if (p.y < floorY) {
        const slamSpeed = Math.abs(p.vy);
        p.y = floorY;
        p.vy = slamSpeed * 0.25;
        p.vx *= 0.72;
        p.vz *= 0.72;
        p.angVel.multiplyScalar(0.65);

        if (slamSpeed > 4.2) {
          if (p.type === 'bomb') {
            this._destroyPiece(p, new THREE.Vector3(0, 4, 0));
            continue;
          }
          if (p.type === 'snowman' || p.type === 'ice' || p.type === 'gift') {
            this._destroyPiece(p, new THREE.Vector3(p.vx, 3.5, p.vz));
            continue;
          }
          if (p.type === 'iceking' && slamSpeed > 5.4) {
            this._damagePiece(p, 1, new THREE.Vector3(0, 3, 0));
            continue;
          }
        }
      }

      // Falling beam crushing another piece below!
      const speed = Math.hypot(p.vx, p.vy, p.vz);
      if (speed > 2.4 && p.hitCooldown <= 0) {
        for (const o of this.pieces) {
          if (!o.alive || o === p) continue;
          if (
            Math.abs(p.x - o.x) < p.hx + o.hx - 0.05 &&
            Math.abs(p.y - o.y) < p.hy + o.hy - 0.05 &&
            Math.abs(p.z - o.z) < p.hz + o.hz + 0.15
          ) {
            p.hitCooldown = 0.22;
            o.sleeping = false;
            if (o.type === 'bomb' || o.type === 'snowman' || o.type === 'gift' || (o.type === 'ice' && speed > 4.0)) {
              this._damagePiece(o, 1, new THREE.Vector3(p.vx, Math.abs(p.vy) + 1.5, p.vz));
            } else if (o.type === 'iceking' && speed > 4.2) {
              this._damagePiece(o, 1, new THREE.Vector3(p.vx, 2.0, 0));
            } else {
              o.vx += p.vx * 0.45;
              o.angVel.z += p.angVel.z * 0.4;
            }
          }
        }
      }

      // Knocked clean off the snow courtyard edge -> Instant Knockout!
      if (Math.abs(p.x) > 3.1 || p.z < FORTRESS_Z - 2.6 || p.z > FORTRESS_Z + 2.6) {
        if (p.type === 'snowman' || p.type === 'iceking' || p.type === 'gift') {
          this._destroyPiece(p, new THREE.Vector3(p.vx, 3, p.vz));
        }
      }
    }

    // 3. Flying Rescued Toys arcing onto the foreground Wooden Showcase Rail!
    for (let i = this.flyingToys.length - 1; i >= 0; i--) {
      const ft = this.flyingToys[i];
      ft.t += dt / ft.dur;
      const u = Math.min(1, ft.t);
      const ease = 1 - Math.pow(1 - u, 3);
      ft.mesh.position.lerpVectors(ft.start, ft.end, ease);
      ft.mesh.position.y += Math.sin(u * Math.PI) * 2.2;
      ft.mesh.rotation.y = ease * Math.PI * 2;
      ft.mesh.scale.setScalar(THREE.MathUtils.lerp(0.65, 1.08, ease));
      if (u >= 1) this.flyingToys.splice(i, 1);
    }

    // 4. Victory Crown & Toy Haul Showcase
    if (this.victoryShowcase) {
      const s = THREE.MathUtils.lerp(this.victoryShowcase.scale.x, 1.05, Math.min(1, dt * 4.5));
      this.victoryShowcase.scale.setScalar(s);
      this.victoryShowcase.rotation.y += dt * 0.55;
    }

    // 5. Shattered Ice Shards, Biscuit Chunks & Flying Snowman Hats/Carrots!
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const d = this.debris[i];
      d.t += dt;
      d.vel.y -= GRAVITY * dt;
      d.mesh.position.addScaledVector(d.vel, dt);
      d.mesh.rotation.x += d.angVel.x * dt;
      d.mesh.rotation.y += d.angVel.y * dt;
      d.mesh.rotation.z += d.angVel.z * dt;
      if (d.mesh.position.y < 0.08) {
        d.mesh.position.y = 0.08;
        d.vel.y = Math.abs(d.vel.y) * 0.35;
        d.vel.x *= 0.7;
        d.vel.z *= 0.7;
      }
      if (d.t > d.ttl * 0.72) {
        d.mesh.scale.multiplyScalar(0.92);
      }
      if (d.t >= d.ttl) {
        this.root.remove(d.mesh);
        this.debris.splice(i, 1);
      }
    }

    // 6. Explosion Shockwaves, Snow Puffs & Gold Sparkles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.t += dt;
      const life = 1 - p.t / p.ttl;
      if (p.isShockwave) {
        const sc = THREE.MathUtils.lerp(0.6, p.maxScale, 1 - life);
        p.sprite.scale.setScalar(sc);
        p.sprite.material.opacity = Math.max(0, life * 0.72);
      } else {
        p.vel.y -= (p.isSmoke ? 1.5 : 8.5) * dt;
        p.sprite.position.addScaledVector(p.vel, dt);
        p.sprite.material.opacity = Math.max(0, life * (p.isSmoke ? 0.75 : 1.0));
        if (p.isSmoke) p.sprite.scale.multiplyScalar(1 + dt * 1.1);
      }
      if (p.t >= p.ttl) {
        this.root.remove(p.sprite);
        p.sprite.material.dispose();
        this.particles.splice(i, 1);
      }
    }

    // 7. Gentle Winter Snowfall
    if (this.snowfall) {
      const pos = this.snowfall.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let y = pos.getY(i) - dt * 0.95;
        let x = pos.getX(i) + Math.sin(this.time * 1.4 + i) * dt * 0.25;
        if (y < 0.05) y = 7.8;
        pos.setXYZ(i, x, y, pos.getZ(i));
      }
      pos.needsUpdate = true;
    }
  }
}
