import * as THREE from '../vendor/three.module.min.js';
import { createFrostTextures } from './textures.js';
import { CannonAudio } from './audio.js';
import { FrostPostFX } from './postfx.js';
import { FrostCourtyard, STAGE_DEFS } from './fortress.js';

const IS_MOBILE = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || window.innerWidth <= 520;
const MAX_DPR = IS_MOBILE ? 1.35 : 1.75;

const AMMO_META = {
  snowball: { icon: '❄', label: 'SNOW', cls: 'ammo-snow' },
  bomb:     { icon: '🔥', label: 'BOMB', cls: 'ammo-bomb' },
  triple:   { icon: '✦', label: '3× SPLIT', cls: 'ammo-triple' },
  bell:     { icon: '🔔', label: 'WRECKER', cls: 'ammo-bell' },
};

// DOM Elements
const stageEl = document.getElementById('portrait-stage');
const canvas = document.getElementById('game-canvas');
const fxCanvas = document.getElementById('fx-canvas');
const fxCtx = fxCanvas.getContext('2d');

const hudStageNum = document.getElementById('hud-stage-num');
const hudStageName = document.getElementById('hud-stage-name');
const hudTargets = document.getElementById('hud-targets');
const hudToys = document.getElementById('hud-toys');
const btnSound = document.getElementById('btn-sound');
const iconSoundOn = document.getElementById('icon-sound-on');
const iconSoundOff = document.getElementById('icon-sound-off');

const aimBanner = document.getElementById('aim-banner');
const stageBanner = document.getElementById('stage-banner');
const stageBannerTitle = document.getElementById('stage-banner-title');
const stageBannerSub = document.getElementById('stage-banner-sub');
const retryBar = document.getElementById('retry-bar');
const btnRetryStage = document.getElementById('btn-retry-stage');
const ammoRack = document.getElementById('ammo-rack');

const readyPanel = document.getElementById('ready-panel');
const btnStart = document.getElementById('btn-start');

const revealPanel = document.getElementById('reveal-panel');
const revealHeadline = document.getElementById('reveal-headline');
const revealStars = document.getElementById('reveal-stars');
const revealQuip = document.getElementById('reveal-quip');
const statStages = document.getElementById('stat-stages');
const statToys = document.getElementById('stat-toys');
const statShots = document.getElementById('stat-shots');
const btnReplay = document.getElementById('btn-replay');

// ---- THREE.JS RENDERER & SCENE ----
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: !IS_MOBILE,
  powerPreference: 'high-performance',
  alpha: false,
});
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#182442');
scene.fog = new THREE.FogExp2('#1b2846', 0.014);

const camera = new THREE.PerspectiveCamera(50, 9 / 16, 0.2, 60);
camera.position.set(0, 3.85, 8.65);
camera.lookAt(0, 1.95, -2.60);

const textures = createFrostTextures(renderer);
scene.environment = textures.envMap;

const audio = new CannonAudio();

// ---- 2D PROJECTED VISCERAL ACTION CALLOUTS & SHOCKWAVES (ZERO SCORE GRINDING!) ----
const shockwaves = [];
const callouts = [];
const projVec = new THREE.Vector3();

function project3D(vec) {
  projVec.copy(vec).project(camera);
  return {
    x: (projVec.x * 0.5 + 0.5) * stageW,
    y: (-projVec.y * 0.5 + 0.5) * stageH,
  };
}

function spawnCallout(vec3, text, color = '#ffe994', big = false) {
  const pt = project3D(vec3);
  shockwaves.push({ x: pt.x, y: pt.y, r: big ? 14 : 8, maxR: big ? 84 : 46, life: 1, color });
  if (text) {
    callouts.push({
      x: Math.max(76, Math.min(stageW - 76, pt.x)),
      y: Math.max(92, Math.min(stageH - 120, pt.y)),
      text,
      color,
      life: 1,
      big,
    });
  }
}

function renderFxCanvas(dt) {
  fxCtx.clearRect(0, 0, stageW, stageH);

  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.life -= dt * 2.8;
    if (sw.life <= 0) { shockwaves.splice(i, 1); continue; }
    const rad = sw.r + (1 - sw.life) * sw.maxR;
    fxCtx.save();
    fxCtx.globalAlpha = sw.life * 0.85;
    fxCtx.strokeStyle = sw.color;
    fxCtx.lineWidth = 2 + sw.life * 3.5;
    fxCtx.beginPath();
    fxCtx.arc(sw.x, sw.y, rad, 0, Math.PI * 2);
    fxCtx.stroke();
    fxCtx.restore();
  }

  for (let i = callouts.length - 1; i >= 0; i--) {
    const c = callouts[i];
    c.life -= dt * 1.15;
    c.y -= dt * 36;
    if (c.life <= 0) { callouts.splice(i, 1); continue; }
    fxCtx.save();
    fxCtx.globalAlpha = Math.min(1, c.life * 1.8);
    fxCtx.font = c.big ? '900 18px Georgia, serif' : '900 13.5px -apple-system, sans-serif';
    fxCtx.textAlign = 'center';
    fxCtx.lineWidth = 4;
    fxCtx.strokeStyle = 'rgba(18, 12, 10, 0.94)';
    fxCtx.strokeText(c.text, c.x, c.y);
    fxCtx.fillStyle = c.color;
    fxCtx.fillText(c.text, c.x, c.y);
    fxCtx.restore();
  }
}

// ---- GAME STATE ----
const state = {
  phase: 'ready', // 'ready' | 'playing' | 'stageClear' | 'outOfAmmo' | 'reveal'
  stageIdx: 0,
  ammoList: [],
  selectedAmmoIdx: 0,
  shotsFired: 0,
  toysRescued: 0,
  totalToys: 5,
  settleTimer: 0,
  slowMoTimer: 0,
  hitStop: 0,
  blastFlash: 0,
  camShake: 0,
  revealAngle: 0,
};

const courtyard = new FrostCourtyard(scene, textures, {
  onCannonFire(ammoType) {
    audio.playCannonFire(ammoType);
    state.camShake = Math.max(state.camShake, ammoType === 'bell' ? 0.24 : 0.14);
  },
  onTripleSplit() {
    audio.playTripleSplit();
    state.camShake = 0.12;
  },
  onIceShatter(pos) {
    audio.playIceShatter();
    spawnCallout(pos, 'SHATTER!', '#b6f0ff', false);
  },
  onWoodCrunch(broken, pos) {
    audio.playWoodCrunch(broken);
    if (broken) spawnCallout(pos, 'CRUNCH!', '#ffcf92', false);
  },
  onExplosion(pos) {
    audio.playBombExplode();
    state.blastFlash = 1.0;
    state.camShake = 0.44;
    state.hitStop = 0.036;
    spawnCallout(pos, 'KA-BOOM!!', '#ffbe55', true);
  },
  onSnowmanPop(isKing, wasLastTarget, pos) {
    audio.playSnowmanPop(isKing);
    state.camShake = isKing ? 0.48 : 0.26;
    state.hitStop = isKing || wasLastTarget ? 0.045 : 0.024;
    if (wasLastTarget || isKing) {
      // DRAMATIC SLOW-MOTION KILL-CAM FINISHER!!
      state.slowMoTimer = 0.95;
    }
    spawnCallout(pos, isKing ? 'ICE-KING TOPPLED!!' : 'POPPED!', '#fff2a4', true);
    updateObjectiveHud();
    if (wasLastTarget && state.phase === 'playing') {
      triggerStageClear();
    }
  },
  onGiftRescue(toyKind, pos) {
    state.toysRescued++;
    audio.playGiftRescue();
    spawnCallout(pos, '🎁 TOY RESCUED!', '#88ffb8', true);
    updateObjectiveHud();
  },
});

// IMPORTANT: Declare adaptiveReduced BEFORE handleResize()!
let adaptiveReduced = false;
let postFX = null;
let stageW = 390;
let stageH = 844;

function handleResize() {
  const rect = stageEl.getBoundingClientRect();
  stageW = Math.max(240, Math.round(rect.width));
  stageH = Math.max(320, Math.round(rect.height));
  const dpr = Math.min(window.devicePixelRatio || 1, adaptiveReduced ? 1.1 : MAX_DPR);

  renderer.setPixelRatio(dpr);
  renderer.setSize(stageW, stageH, false);

  fxCanvas.width = Math.round(stageW * dpr);
  fxCanvas.height = Math.round(stageH * dpr);
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const aspect = stageW / stageH;
  camera.aspect = aspect;
  camera.fov = aspect < 0.50 ? 52 : (aspect < 0.58 ? 46 : 43);
  camera.updateProjectionMatrix();

  const rtW = Math.max(2, Math.floor(stageW * dpr));
  const rtH = Math.max(2, Math.floor(stageH * dpr));
  if (!postFX) {
    postFX = new FrostPostFX(renderer, rtW, rtH);
  } else {
    postFX.resize(rtW, rtH);
  }
}

handleResize();
window.addEventListener('resize', handleResize);

function updateObjectiveHud() {
  const def = STAGE_DEFS[state.stageIdx];
  hudStageNum.textContent = `STAGE ${state.stageIdx + 1}/${STAGE_DEFS.length}`;
  hudStageName.textContent = def.name;
  const left = courtyard.getRemainingTargets();
  hudTargets.textContent = left > 0 ? `⛄ ${left} LEFT` : '⛄ CLEAR!';
  hudToys.textContent = `🎁 ${state.toysRescued}/${state.totalToys} TOYS`;
}

function renderAmmoRack() {
  ammoRack.innerHTML = '';
  state.ammoList.forEach((ammo, idx) => {
    const meta = AMMO_META[ammo] || AMMO_META.snowball;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `ammo-slot ${meta.cls}${idx === state.selectedAmmoIdx ? ' active' : ''}`;
    btn.innerHTML = `<span class="ammo-ico">${meta.icon}</span><span class="ammo-lbl">${meta.label}</span>`;
    btn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      if (state.phase !== 'playing') return;
      audio.ensureContext();
      state.selectedAmmoIdx = idx;
      courtyard.setCurrentAmmo(ammo);
      renderAmmoRack();
      updateAimBanner();
    });
    ammoRack.appendChild(btn);
  });
}

function updateAimBanner() {
  if (state.phase !== 'playing') {
    aimBanner.classList.add('hidden');
    return;
  }
  aimBanner.classList.remove('hidden');
  if (courtyard.hasSplittableTriple()) {
    aimBanner.textContent = '✦ TAP ANYWHERE NOW TO SPLIT ×3! ✦';
    aimBanner.classList.add('split-now');
  } else {
    aimBanner.classList.remove('split-now');
    const ammo = state.ammoList[state.selectedAmmoIdx];
    if (ammo === 'bomb') aimBanner.textContent = '🔥 CINNAMON BOMB · Drag & release to detonate!';
    else if (ammo === 'triple') aimBanner.textContent = '✦ TRIPLE FROST · Fire, then tap mid-air to split!';
    else if (ammo === 'bell') aimBanner.textContent = '🔔 GOLDEN BELL · Plows straight through walls!';
    else aimBanner.textContent = STAGE_DEFS[state.stageIdx].subtitle;
  }
}

function beginStage(idx) {
  state.stageIdx = idx;
  state.phase = 'playing';
  state.ammoList = [...STAGE_DEFS[idx].ammo];
  state.selectedAmmoIdx = 0;
  state.settleTimer = 0;
  shockwaves.length = 0;
  callouts.length = 0;

  courtyard.loadStage(idx);
  courtyard.setCurrentAmmo(state.ammoList[0]);

  document.body.classList.remove('state-ready', 'state-reveal');
  document.body.classList.add('state-playing');
  readyPanel.classList.add('hidden');
  revealPanel.classList.add('hidden');
  retryBar.classList.add('hidden');
  stageBanner.classList.add('hidden');
  ammoRack.classList.remove('hidden');

  updateObjectiveHud();
  renderAmmoRack();
  updateAimBanner();
}

function triggerStageClear() {
  state.phase = 'stageClear';
  aimBanner.classList.add('hidden');
  courtyard.rescueRemainingStageGifts();
  const isFinal = state.stageIdx >= STAGE_DEFS.length - 1;
  audio.playStageClear(isFinal);

  setTimeout(() => {
    if (state.phase !== 'stageClear') return;
    if (isFinal) {
      showVictoryReveal();
    } else {
      stageBannerTitle.textContent = `${STAGE_DEFS[state.stageIdx].name} DEMOLISHED!`;
      stageBannerSub.textContent = `Next up: ${STAGE_DEFS[state.stageIdx + 1].name}`;
      stageBanner.classList.remove('hidden');
      setTimeout(() => {
        if (state.phase === 'stageClear') {
          beginStage(state.stageIdx + 1);
        }
      }, 1650);
    }
  }, 1150);
}

function showVictoryReveal() {
  state.phase = 'reveal';
  document.body.classList.remove('state-ready', 'state-playing');
  document.body.classList.add('state-reveal');
  stageBanner.classList.add('hidden');
  ammoRack.classList.add('hidden');
  aimBanner.classList.add('hidden');
  retryBar.classList.add('hidden');
  revealPanel.classList.remove('hidden');

  courtyard.showVictoryShowcase();

  const stars = state.shotsFired <= 7 ? '★★★' : (state.shotsFired <= 11 ? '★★☆' : '★☆☆');
  revealHeadline.textContent = state.toysRescued >= 4 ? 'CHRISTMAS SAVED!' : 'FORTRESSES CRUSHED!';
  revealStars.textContent = stars;
  revealQuip.textContent = state.shotsFired <= 7
    ? 'Surgical demolition! Every castle collapsed in record shots!'
    : 'The Ice-King lost his crown and the Christmas toys are free!';

  statStages.textContent = `${STAGE_DEFS.length}/${STAGE_DEFS.length}`;
  statToys.textContent = `${state.toysRescued}/${state.totalToys}`;
  statShots.textContent = `${state.shotsFired}`;
  state.revealAngle = 0;
}

function startNewCampaign() {
  audio.ensureContext();
  state.shotsFired = 0;
  state.toysRescued = 0;
  shockwaves.length = 0;
  callouts.length = 0;
  courtyard.resetAll();
  beginStage(0);
}

// ---- DIRECT 3D RAYCAST TARGET AIMING ON CANVAS ----
const raycaster = new THREE.Raycaster();
const targetPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 2.6); // plane z = -2.6 (FORTRESS_Z)
const hitPt = new THREE.Vector3();
let activePointerId = null;

function screenToFortressPoint(clientX, clientY) {
  const rect = stageEl.getBoundingClientRect();
  const nx = ((clientX - rect.left) / rect.width) * 2 - 1;
  const ny = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera({ x: nx, y: ny }, camera);
  if (raycaster.ray.intersectPlane(targetPlane, hitPt)) {
    return hitPt;
  }
  return new THREE.Vector3(nx * 2.2, 1.5, -2.6);
}

canvas.addEventListener('pointerdown', (e) => {
  if (state.phase === 'reveal' || state.phase === 'stageClear' || state.phase === 'outOfAmmo') return;
  audio.ensureContext();

  if (state.phase === 'ready') {
    startNewCampaign();
  }

  // If a Triple Frost Snowball is currently in mid-air, tapping anywhere splits it into 3!
  if (courtyard.hasSplittableTriple()) {
    courtyard.triggerTripleSplit();
    updateAimBanner();
    return;
  }

  if (state.ammoList.length === 0 || courtyard.hasActiveProjectiles()) return;

  activePointerId = e.pointerId;
  canvas.setPointerCapture(e.pointerId);
  const pt = screenToFortressPoint(e.clientX, e.clientY);
  courtyard.updateAimTarget(pt, true);
});

canvas.addEventListener('pointermove', (e) => {
  if (activePointerId !== e.pointerId || state.phase !== 'playing') return;
  const pt = screenToFortressPoint(e.clientX, e.clientY);
  courtyard.updateAimTarget(pt, true);
});

function releaseAim(e) {
  if (activePointerId !== e.pointerId) return;
  activePointerId = null;
  if (state.phase !== 'playing' || state.ammoList.length === 0) {
    courtyard.updateAimTarget(courtyard.aimTarget, false);
    return;
  }

  const ammo = state.ammoList[state.selectedAmmoIdx] || 'snowball';
  state.ammoList.splice(state.selectedAmmoIdx, 1);
  if (state.selectedAmmoIdx >= state.ammoList.length) {
    state.selectedAmmoIdx = Math.max(0, state.ammoList.length - 1);
  }
  state.shotsFired++;
  state.settleTimer = 1.65;

  courtyard.fireCannon(ammo);
  if (state.ammoList.length > 0) {
    courtyard.setCurrentAmmo(state.ammoList[state.selectedAmmoIdx]);
  }
  renderAmmoRack();
  updateAimBanner();
}

canvas.addEventListener('pointerup', releaseAim);
canvas.addEventListener('pointercancel', releaseAim);

// ---- BUTTONS & KEYBOARD SUPPORT ----
btnStart.addEventListener('click', startNewCampaign);
btnReplay.addEventListener('click', startNewCampaign);
btnRetryStage.addEventListener('click', () => {
  audio.ensureContext();
  beginStage(state.stageIdx);
});

btnSound.addEventListener('click', () => {
  audio.ensureContext();
  const muted = audio.toggleMute();
  iconSoundOn.classList.toggle('hidden', muted);
  iconSoundOff.classList.toggle('hidden', !muted);
});

window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' || e.code === 'Enter') {
    e.preventDefault();
    if (state.phase === 'ready' || state.phase === 'reveal') {
      startNewCampaign();
    } else if (state.phase === 'outOfAmmo') {
      beginStage(state.stageIdx);
    } else if (courtyard.hasSplittableTriple()) {
      courtyard.triggerTripleSplit();
    }
  }
});

// Initialize Ready diorama with Stage 1 Gingerbread Gatehouse standing live!
courtyard.loadStage(0);
courtyard.setCurrentAmmo('snowball');
updateObjectiveHud();

// ---- MAIN LOOP ----
let lastTs = performance.now();
let frameCount = 0;
let slowFrames = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
  lastTs = now;
  frameCount++;

  if (rawDt > 0.036) {
    slowFrames++;
    if (slowFrames > 45 && !adaptiveReduced) {
      adaptiveReduced = true;
      handleResize();
    }
  } else {
    slowFrames = Math.max(0, slowFrames - 1);
  }

  // Hit-stop micro-freeze & Dramatic Slow-Motion Kill-Cam!
  let simDt = rawDt;
  if (state.hitStop > 0) {
    state.hitStop = Math.max(0, state.hitStop - rawDt);
    simDt = rawDt * 0.08;
  } else if (state.slowMoTimer > 0) {
    state.slowMoTimer = Math.max(0, state.slowMoTimer - rawDt);
    simDt = rawDt * 0.34;
  }

  state.blastFlash = Math.max(0, state.blastFlash - rawDt * 3.8);
  state.camShake = Math.max(0, state.camShake - rawDt * 1.9);

  courtyard.update(simDt);
  renderFxCanvas(rawDt);

  // Check if out of ammo after last shot & falling debris settle
  if (state.phase === 'playing') {
    updateAimBanner();
    if (state.ammoList.length === 0 && !courtyard.hasActiveProjectiles()) {
      state.settleTimer -= rawDt;
      if (state.settleTimer <= 0 && courtyard.getRemainingTargets() > 0) {
        state.phase = 'outOfAmmo';
        audio.playFail();
        aimBanner.classList.add('hidden');
        ammoRack.classList.add('hidden');
        retryBar.classList.remove('hidden');
      }
    }
  }

  // Camera Choreography + Explosive Shake
  if (state.phase === 'reveal') {
    state.revealAngle += rawDt * 0.40;
    const ox = Math.sin(state.revealAngle) * 1.95;
    const oz = 4.55 + Math.cos(state.revealAngle) * 0.65;
    camera.position.lerp(new THREE.Vector3(ox, 2.75, oz), Math.min(1, rawDt * 2.5));
    camera.lookAt(0, 0.82, -2.05);
  } else {
    const sx = (Math.random() - 0.5) * state.camShake * 0.55;
    const sy = (Math.random() - 0.5) * state.camShake * 0.45;
    const idleSway = Math.sin(now * 0.00045) * 0.14;
    camera.position.lerp(new THREE.Vector3(idleSway + sx, 3.85 + sy, 8.65), Math.min(1, rawDt * 8));
    camera.lookAt(0, 1.95, -2.60);
  }

  if (frameCount % 2 === 0) {
    renderer.shadowMap.needsUpdate = true;
  }

  const slowVignette = state.slowMoTimer > 0 ? Math.min(1, state.slowMoTimer * 1.6) : 0;
  postFX.render(scene, camera, state.blastFlash, slowVignette, adaptiveReduced);
}

requestAnimationFrame(animate);
