import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { SceneKind, SkillCategoryKey } from '../data/portfolio';
import {
  buildAllSceneTargets,
  createSeededRandom,
  HERO_PARTICLE_COUNT,
  type MorphTarget,
} from '../scene/targets';

interface CosmicStageProps {
  activeScene: SceneKind;
  activeSkillCategory: SkillCategoryKey;
  holdProgress: number; // 0..1 on Connect scene
  holdCompleted: boolean;
}

const MORPH_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aColorFrom;
  attribute vec3 aColorTo;
  attribute float aSizeFrom;
  attribute float aSizeTo;
  attribute float aGroup;
  attribute float aSeed;

  uniform float uMorph;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uSceneMode; // 0=normal, 1=ripple(attendance), 2=skills, 3=connect
  uniform float uActiveGroup; // -1=all, 0..3=highlight orbit
  uniform float uHoldProgress;
  uniform vec2 uPointerWorld;
  uniform float uScatterStrength;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Staggered organic ease per particle for liquid cinematic morphing
    float stagger = aSeed * 0.28;
    float localT = clamp((uMorph - stagger) / (1.0 - 0.28), 0.0, 1.0);
    float easeT = localT * localT * (3.0 - 2.0 * localT);

    vec3 pos = mix(position, aTarget, easeT);

    // Subtle arc swirl during morph transition
    float swirlAmt = sin(easeT * 3.14159265) * 0.85;
    float angle = (aSeed - 0.5) * 2.2 * swirlAmt;
    float cs = cos(angle);
    float sn = sin(angle);
    pos.xz = vec2(pos.x * cs - pos.z * sn, pos.x * sn + pos.z * cs);
    pos.y += sin(uTime * 0.8 + aSeed * 18.0) * 0.045;

    // Gentle breeze ripple on Attendance Bot horizon / ring
    if (uSceneMode > 0.5 && uSceneMode < 1.5) {
      float wave = sin(pos.x * 1.4 - uTime * 2.1) * 0.14 * (aGroup > 1.5 ? 1.5 : 0.45);
      pos.y += wave;
    }

    // Pointer scatter & re-quantize interaction (Astro100MB & gentle hover push)
    if (uScatterStrength > 0.01) {
      vec2 diff = pos.xy - uPointerWorld;
      float dist = length(diff);
      float push = smoothstep(2.3, 0.0, dist) * uScatterStrength;
      vec2 dir = dist > 0.001 ? diff / dist : vec2(cos(aSeed * 6.283), sin(aSeed * 6.283));
      pos.xy += dir * push * 1.15;
      pos.z += push * (aSeed - 0.5) * 1.6;
    }

    // Connect finale: hold converges all dots toward radiant gold center
    vec3 col = mix(aColorFrom, aColorTo, easeT);
    float alpha = 0.92;
    if (uSceneMode > 2.5 && uHoldProgress > 0.001) {
      vec3 core = vec3(0.0, 0.95, 0.0);
      float pull = pow(uHoldProgress, 1.35) * (0.28 + aSeed * 0.42);
      pos = mix(pos, core + (pos - core) * 0.35, pull);
      vec3 pureGold = vec3(1.0, 0.86, 0.44);
      col = mix(col, pureGold, clamp(uHoldProgress * 1.15, 0.0, 1.0));
    }

    // Skills orbital ring highlighting
    float sizeScale = 1.0;
    if (uSceneMode > 1.5 && uSceneMode < 2.5 && uActiveGroup >= -0.1) {
      float isMatch = 1.0 - step(0.35, abs(aGroup - uActiveGroup));
      alpha = mix(0.22, 1.0, isMatch);
      sizeScale = mix(0.75, 1.35, isMatch);
    }

    // Twinkle modulation
    float twinkle = 0.82 + 0.18 * sin(uTime * (2.0 + aSeed * 3.0) + aSeed * 40.0);
    vColor = col * (0.95 + 0.25 * twinkle);
    vAlpha = alpha * twinkle;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float baseSize = mix(aSizeFrom, aSizeTo, easeT) * sizeScale;
    gl_PointSize = clamp((baseSize * 118.0 * uPixelRatio) / max(1.0, -mvPosition.z), 1.8, 32.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const MORPH_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Bright pinpoint star core + soft luminous halo
    float core = smoothstep(0.22, 0.0, d);
    float halo = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 2.6);
    float intensity = core * 0.95 + halo * 0.65;
    vec3 finalCol = mix(vColor, vec3(1.0, 0.98, 0.94), core * 0.45);
    gl_FragColor = vec4(finalCol, intensity * vAlpha);
  }
`;

const STAR_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float twinkle = 0.68 + 0.32 * sin(uTime * (0.65 + fract(aPhase) * 1.4) + aPhase * 6.2831);
    vColor = aColor * 1.25;
    vAlpha = twinkle;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = clamp(aSize * 78.0 * uPixelRatio / max(1.0, -mvPosition.z), 1.4, 9.5);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const STAR_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = pow(clamp(1.0 - d * 2.0, 0.0, 1.0), 2.4);
    gl_FragColor = vec4(vColor, glow * vAlpha);
  }
`;

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createSoftGlowTexture(innerHex: string, midRgba: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grad.addColorStop(0, innerHex);
    grad.addColorStop(0.22, midRgba);
    grad.addColorStop(0.58, 'rgba(20, 42, 92, 0.09)');
    grad.addColorStop(1, 'rgba(4, 7, 17, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function skillKeyToOrbitIndex(key: SkillCategoryKey): number {
  switch (key) {
    case 'languages':
      return 0;
    case 'aiml':
      return 1;
    case 'cloud':
      return 2;
    case 'tools':
      return 3;
    default:
      return -1;
  }
}

export function CosmicStage({
  activeScene,
  activeSkillCategory,
  holdProgress,
  holdCompleted,
}: CosmicStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Refs store live React state without tearing down WebGLRenderer
  const sceneRef = useRef<SceneKind>(activeScene);
  const skillRef = useRef<SkillCategoryKey>(activeSkillCategory);
  const holdRef = useRef<number>(holdProgress);
  const holdDoneRef = useRef<boolean>(holdCompleted);
  const triggerMorphRef = useRef<((next: SceneKind) => void) | null>(null);

  useEffect(() => {
    sceneRef.current = activeScene;
    triggerMorphRef.current?.(activeScene);
  }, [activeScene]);

  useEffect(() => {
    skillRef.current = activeSkillCategory;
  }, [activeSkillCategory]);

  useEffect(() => {
    holdRef.current = holdProgress;
    holdDoneRef.current = holdCompleted;
  }, [holdProgress, holdCompleted]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const isSoftwareGl = detectSoftwareWebGL();
    const dpr = isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: false,
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x040711, 1);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('data-testid', 'cosmic-canvas');
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFailed(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040711);
    scene.fog = new THREE.FogExp2(0x040711, 0.010);

    const fovDeg = 46;
    const tanHalfFov = Math.tan((fovDeg * Math.PI) / 360);
    const computeCameraPose = (w: number, h: number) => {
      const asp = w / Math.max(1, h);
      const minZForWidth = 5.15 / Math.max(0.16, tanHalfFov * asp);
      const z = Math.min(28, Math.max(10.6, minZForWidth));
      const y = asp < 0.85 ? -1.45 : 0.42;
      return { asp, z, y };
    };

    const initialPose = computeCameraPose(width, height);
    const camera = new THREE.PerspectiveCamera(fovDeg, initialPose.asp, 0.1, 120);
    camera.position.set(0, initialPose.y, initialPose.z);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // 1. Precompute all 10 deterministic morph targets
    const targets: Record<SceneKind, MorphTarget> = buildAllSceneTargets(HERO_PARTICLE_COUNT);
    const initialTarget = targets[sceneRef.current];

    // 2. Hero Morphing Particle Cloud
    const morphGeo = new THREE.BufferGeometry();
    const fromPositions = new Float32Array(initialTarget.positions);
    const toPositions = new Float32Array(initialTarget.positions);
    const fromColors = new Float32Array(initialTarget.colors);
    const toColors = new Float32Array(initialTarget.colors);
    const fromSizes = new Float32Array(initialTarget.sizes);
    const toSizes = new Float32Array(initialTarget.sizes);
    const groups = new Float32Array(initialTarget.groups);
    const seeds = new Float32Array(HERO_PARTICLE_COUNT);
    const seedRand = createSeededRandom(4242);
    for (let i = 0; i < HERO_PARTICLE_COUNT; i++) {
      seeds[i] = seedRand();
    }

    morphGeo.setAttribute('position', new THREE.BufferAttribute(fromPositions, 3));
    morphGeo.setAttribute('aTarget', new THREE.BufferAttribute(toPositions, 3));
    morphGeo.setAttribute('aColorFrom', new THREE.BufferAttribute(fromColors, 3));
    morphGeo.setAttribute('aColorTo', new THREE.BufferAttribute(toColors, 3));
    morphGeo.setAttribute('aSizeFrom', new THREE.BufferAttribute(fromSizes, 1));
    morphGeo.setAttribute('aSizeTo', new THREE.BufferAttribute(toSizes, 1));
    morphGeo.setAttribute('aGroup', new THREE.BufferAttribute(groups, 1));
    morphGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const morphMaterial = new THREE.ShaderMaterial({
      vertexShader: MORPH_VERTEX_SHADER,
      fragmentShader: MORPH_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uMorph: { value: 1.0 },
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
        uSceneMode: { value: 0 },
        uActiveGroup: { value: -1 },
        uHoldProgress: { value: 0 },
        uPointerWorld: { value: new THREE.Vector2(99, 99) },
        uScatterStrength: { value: 0 },
      },
    });

    const morphPoints = new THREE.Points(morphGeo, morphMaterial);
    morphPoints.frustumCulled = false;
    stageGroup.add(morphPoints);

    // 3. Synced Constellation Lines connecting neighboring particles of the active shape
    const maxLineSegments = 280;
    const linePositions = new Float32Array(maxLineSegments * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x8bbef5,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const constellationLines = new THREE.LineSegments(lineGeo, lineMat);
    constellationLines.frustumCulled = false;
    stageGroup.add(constellationLines);

    let activeEdges = initialTarget.edges;
    const syncConstellationLines = (morphProgress: number) => {
      const posAttr = morphGeo.getAttribute('position') as THREE.BufferAttribute;
      const targetAttr = morphGeo.getAttribute('aTarget') as THREE.BufferAttribute;
      const lineAttr = lineGeo.getAttribute('position') as THREE.BufferAttribute;
      const pArr = posAttr.array as Float32Array;
      const tArr = targetAttr.array as Float32Array;
      const lArr = lineAttr.array as Float32Array;
      const pairCount = Math.min(maxLineSegments, Math.floor(activeEdges.length / 2));
      const ease = morphProgress * morphProgress * (3 - 2 * morphProgress);

      for (let i = 0; i < pairCount; i++) {
        const a = activeEdges[i * 2] * 3;
        const b = activeEdges[i * 2 + 1] * 3;
        const out = i * 6;
        lArr[out] = pArr[a] + (tArr[a] - pArr[a]) * ease;
        lArr[out + 1] = pArr[a + 1] + (tArr[a + 1] - pArr[a + 1]) * ease;
        lArr[out + 2] = pArr[a + 2] + (tArr[a + 2] - pArr[a + 2]) * ease;
        lArr[out + 3] = pArr[b] + (tArr[b] - pArr[b]) * ease;
        lArr[out + 4] = pArr[b + 1] + (tArr[b + 1] - pArr[b + 1]) * ease;
        lArr[out + 5] = pArr[b + 2] + (tArr[b + 2] - pArr[b + 2]) * ease;
      }
      // Zero out unused trailing segments
      for (let i = pairCount * 6; i < lArr.length; i++) {
        lArr[i] = 0;
      }
      lineGeo.setDrawRange(0, pairCount * 2);
      lineAttr.needsUpdate = true;
    };
    syncConstellationLines(1.0);

    // 4. Multi-Layer Twinkling Night Sky + Milky Way Band
    const starCount = 1050;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starPhases = new Float32Array(starCount);
    const starRand = createSeededRandom(9991);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const inBand = i < 240; // Milky Way diagonal band
      if (inBand) {
        const along = (starRand() - 0.5) * 34;
        const cross = (starRand() - 0.5) * 6.5 * (0.4 + starRand() * 0.6);
        starPos[i3] = along;
        starPos[i3 + 1] = along * 0.28 + cross + 2.0;
        starPos[i3 + 2] = -14 - starRand() * 14;
        const tint = starRand();
        starCol[i3] = tint > 0.6 ? 0.94 : 0.72;
        starCol[i3 + 1] = tint > 0.6 ? 0.86 : 0.82;
        starCol[i3 + 2] = tint > 0.6 ? 0.68 : 1.0;
        starSizes[i] = 0.65 + starRand() * 1.15;
      } else {
        const radius = 12 + starRand() * 26;
        const theta = starRand() * Math.PI * 2;
        const phi = Math.acos(2 * starRand() - 1);
        starPos[i3] = radius * Math.sin(phi) * Math.cos(theta);
        starPos[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.75 + 1.0;
        starPos[i3 + 2] = -Math.abs(radius * Math.cos(phi)) - 4.0;
        const warm = starRand() > 0.75;
        starCol[i3] = warm ? 1.0 : 0.78;
        starCol[i3 + 1] = warm ? 0.88 : 0.87;
        starCol[i3 + 2] = warm ? 0.68 : 1.0;
        starSizes[i] = 0.45 + starRand() * 1.45;
      }
      starPhases[i] = starRand() * 10;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('aColor', new THREE.BufferAttribute(starCol, 3));
    starGeo.setAttribute('aSize', new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute('aPhase', new THREE.BufferAttribute(starPhases, 1));

    const starMat = new THREE.ShaderMaterial({
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
    });
    const skyStars = new THREE.Points(starGeo, starMat);
    scene.add(skyStars);

    // 5. Soft Nebula Cloud Sprites (procedural canvas textures)
    const blueNebulaTex = createSoftGlowTexture('rgba(108, 180, 238, 0.28)', 'rgba(54, 98, 182, 0.14)');
    const goldNebulaTex = createSoftGlowTexture('rgba(232, 193, 112, 0.24)', 'rgba(155, 112, 46, 0.10)');

    const nebulaSprites: THREE.Sprite[] = [];
    const nebulaSpecs = [
      { tex: blueNebulaTex, pos: [-5.5, 3.2, -14], scale: [18, 12, 1], opacity: 0.54 },
      { tex: goldNebulaTex, pos: [4.8, 2.2, -15], scale: [16, 10, 1], opacity: 0.44 },
      { tex: blueNebulaTex, pos: [0.5, 0.8, -16], scale: [20, 11, 1], opacity: 0.36 },
    ];
    nebulaSpecs.forEach((spec) => {
      const mat = new THREE.SpriteMaterial({
        map: spec.tex,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
      sprite.scale.set(spec.scale[0], spec.scale[1], spec.scale[2]);
      scene.add(sprite);
      nebulaSprites.push(sprite);
    });

    // 6. Signature Hero Gold & Hero Blue Orbiting Sprites
    const heroGoldTex = createSoftGlowTexture('rgba(255, 245, 210, 1.0)', 'rgba(232, 193, 112, 0.65)');
    const heroBlueTex = createSoftGlowTexture('rgba(220, 242, 255, 1.0)', 'rgba(108, 180, 238, 0.65)');

    const heroGold = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: heroGoldTex,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    heroGold.scale.set(1.15, 1.15, 1);
    stageGroup.add(heroGold);

    const heroBlue = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: heroBlueTex,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    heroBlue.scale.set(1.0, 1.0, 1);
    stageGroup.add(heroBlue);

    // 7. Shooting Star Streak
    const shootGeo = new THREE.BufferGeometry();
    const shootArr = new Float32Array(6);
    shootGeo.setAttribute('position', new THREE.BufferAttribute(shootArr, 3));
    const shootMat = new THREE.LineBasicMaterial({
      color: 0xffe9b5,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const shootingStar = new THREE.Line(shootGeo, shootMat);
    scene.add(shootingStar);

    let shootCooldown = 3.5;
    let shootLife = 0;
    const shootOrigin = new THREE.Vector3();
    const shootDir = new THREE.Vector3(-1, -0.35, 0).normalize();

    // Morph state machine
    let morphProgress = 1.0;
    let isMorphing = false;
    let currentSceneKind: SceneKind = sceneRef.current;

    const sceneModeCode = (k: SceneKind): number => {
      if (k === 'attendance') return 1;
      if (k === 'skills') return 2;
      if (k === 'connect') return 3;
      return 0;
    };

    const startMorphTo = (nextKind: SceneKind) => {
      if (nextKind === currentSceneKind) return;
      const next = targets[nextKind];
      const posAttr = morphGeo.getAttribute('position') as THREE.BufferAttribute;
      const targetAttr = morphGeo.getAttribute('aTarget') as THREE.BufferAttribute;
      const colFromAttr = morphGeo.getAttribute('aColorFrom') as THREE.BufferAttribute;
      const colToAttr = morphGeo.getAttribute('aColorTo') as THREE.BufferAttribute;
      const sizeFromAttr = morphGeo.getAttribute('aSizeFrom') as THREE.BufferAttribute;
      const sizeToAttr = morphGeo.getAttribute('aSizeTo') as THREE.BufferAttribute;
      const groupAttr = morphGeo.getAttribute('aGroup') as THREE.BufferAttribute;

      const curEase = morphProgress * morphProgress * (3 - 2 * morphProgress);
      const pFrom = posAttr.array as Float32Array;
      const pTo = targetAttr.array as Float32Array;
      const cFrom = colFromAttr.array as Float32Array;
      const cTo = colToAttr.array as Float32Array;
      const sFrom = sizeFromAttr.array as Float32Array;
      const sTo = sizeToAttr.array as Float32Array;

      // Bake current interpolated positions/colors/sizes as the new "from" buffers
      for (let i = 0; i < pFrom.length; i++) {
        pFrom[i] = pFrom[i] + (pTo[i] - pFrom[i]) * curEase;
        cFrom[i] = cFrom[i] + (cTo[i] - cFrom[i]) * curEase;
      }
      for (let i = 0; i < sFrom.length; i++) {
        sFrom[i] = sFrom[i] + (sTo[i] - sFrom[i]) * curEase;
      }

      pTo.set(next.positions);
      cTo.set(next.colors);
      sTo.set(next.sizes);
      (groupAttr.array as Float32Array).set(next.groups);

      posAttr.needsUpdate = true;
      targetAttr.needsUpdate = true;
      colFromAttr.needsUpdate = true;
      colToAttr.needsUpdate = true;
      sizeFromAttr.needsUpdate = true;
      sizeToAttr.needsUpdate = true;
      groupAttr.needsUpdate = true;

      activeEdges = next.edges;
      currentSceneKind = nextKind;
      morphProgress = prefersReducedMotion ? 1.0 : 0.0;
      isMorphing = !prefersReducedMotion;
      morphMaterial.uniforms.uMorph.value = morphProgress;
      morphMaterial.uniforms.uSceneMode.value = sceneModeCode(nextKind);
      lineMat.color.setHex(nextKind === 'connect' || nextKind === 'experience' ? 0xe8c170 : 0x8bbef5);
      if (prefersReducedMotion) syncConstellationLines(1.0);
    };

    triggerMorphRef.current = startMorphTo;
    morphMaterial.uniforms.uSceneMode.value = sceneModeCode(sceneRef.current);

    // Interactive pointer parallax & drag orbit
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const pointerWorldTarget = new THREE.Vector2(99, 99);
    const pointerWorldCur = new THREE.Vector2(99, 99);
    let scatterStrength = 0;

    const handlePointerDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement)?.closest('button, a, [role="dialog"]')) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
      const ny = -((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1;

      pointerWorldTarget.set(nx * 5.2, ny * 3.4 + 0.5);
      scatterStrength = sceneRef.current === 'astro' ? 1.0 : 0.25;

      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        targetRotY = THREE.MathUtils.clamp(targetRotY + dx * 0.0055, -0.58, 0.58);
        targetRotX = THREE.MathUtils.clamp(targetRotX + dy * 0.004, -0.35, 0.35);
      } else {
        targetRotY = THREE.MathUtils.lerp(targetRotY, nx * 0.14, 0.08);
        targetRotX = THREE.MathUtils.lerp(targetRotX, -ny * 0.08, 0.08);
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    const handlePointerLeave = () => {
      isDragging = false;
      pointerWorldTarget.set(99, 99);
      scatterStrength = 0;
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointerleave', handlePointerLeave);

    // Resize listener
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const pose = computeCameraPose(w, h);
      camera.aspect = pose.asp;
      camera.position.set(0, pose.y, pose.z);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Render loop with software-WebGL afterDraw pacing
    let disposed = false;
    let frameId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.08, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      // Advance morph transition
      if (isMorphing) {
        morphProgress = Math.min(1.0, morphProgress + dt * 0.92);
        morphMaterial.uniforms.uMorph.value = morphProgress;
        syncConstellationLines(morphProgress);
        if (morphProgress >= 1.0) isMorphing = false;
      }

      // Uniforms
      morphMaterial.uniforms.uTime.value = elapsed;
      starMat.uniforms.uTime.value = elapsed;
      morphMaterial.uniforms.uActiveGroup.value = skillKeyToOrbitIndex(skillRef.current);
      const targetHold = holdDoneRef.current ? 1.0 : holdRef.current;
      morphMaterial.uniforms.uHoldProgress.value = THREE.MathUtils.damp(
        morphMaterial.uniforms.uHoldProgress.value,
        targetHold,
        5.0,
        dt
      );
      pointerWorldCur.lerp(pointerWorldTarget, Math.min(1, dt * 8));
      morphMaterial.uniforms.uPointerWorld.value.copy(pointerWorldCur);
      morphMaterial.uniforms.uScatterStrength.value = THREE.MathUtils.damp(
        morphMaterial.uniforms.uScatterStrength.value,
        scatterStrength,
        4.0,
        dt
      );
      scatterStrength = THREE.MathUtils.damp(scatterStrength, 0, 1.5, dt);

      // Gentle stage rotation & parallax damping
      const ambientYaw = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.22) * 0.1;
      currentRotY = THREE.MathUtils.damp(currentRotY, targetRotY + ambientYaw, 3.8, dt);
      currentRotX = THREE.MathUtils.damp(currentRotX, targetRotX, 3.8, dt);
      stageGroup.rotation.y = currentRotY;
      stageGroup.rotation.x = currentRotX;
      skyStars.rotation.y = currentRotY * 0.14;

      // Orbit signature Hero Gold & Blue sprites around the constellation
      const orbitR = currentSceneKind === 'connect' ? 2.55 * (1 - targetHold * 0.72) : 3.9;
      heroGold.position.set(
        Math.cos(elapsed * 0.45) * orbitR,
        0.95 + Math.sin(elapsed * 0.72) * 1.15,
        Math.sin(elapsed * 0.45) * 1.3
      );
      heroBlue.position.set(
        Math.cos(elapsed * 0.45 + Math.PI) * orbitR,
        0.95 + Math.sin(elapsed * 0.65 + Math.PI) * 1.15,
        Math.sin(elapsed * 0.45 + Math.PI) * 1.3
      );
      const pulse = 1.0 + Math.sin(elapsed * 2.1) * 0.12 + targetHold * 0.45;
      heroGold.scale.set(1.15 * pulse, 1.15 * pulse, 1);
      heroBlue.scale.set(0.95 * (1 - targetHold * 0.55), 0.95 * (1 - targetHold * 0.55), 1);

      // Fade constellation lines subtly while morphing, sharper once settled
      lineMat.opacity = isMorphing ? 0.1 : 0.22 + (currentSceneKind === 'flowshare' ? 0.12 : 0);

      // Shooting star animation
      if (!prefersReducedMotion) {
        if (shootLife > 0) {
          shootLife -= dt;
          const p = 1.0 - shootLife / 0.85;
          const headX = shootOrigin.x + shootDir.x * p * 11;
          const headY = shootOrigin.y + shootDir.y * p * 11;
          const posA = shootGeo.getAttribute('position') as THREE.BufferAttribute;
          const arr = posA.array as Float32Array;
          arr[0] = headX;
          arr[1] = headY;
          arr[2] = shootOrigin.z;
          arr[3] = headX - shootDir.x * 2.1;
          arr[4] = headY - shootDir.y * 2.1;
          arr[5] = shootOrigin.z;
          posA.needsUpdate = true;
          shootMat.opacity = Math.sin(p * Math.PI) * 0.78;
        } else {
          shootMat.opacity = 0;
          shootCooldown -= dt;
          if (shootCooldown <= 0) {
            shootCooldown = 5.5 + Math.random() * 5.0;
            shootLife = 0.85;
            shootOrigin.set(3 + Math.random() * 5, 3.2 + Math.random() * 2.5, -6);
          }
        }
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      morphGeo.dispose();
      morphMaterial.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      shootGeo.dispose();
      shootMat.dispose();
      blueNebulaTex.dispose();
      goldNebulaTex.dispose();
      heroGoldTex.dispose();
      heroBlueTex.dispose();
      nebulaSprites.forEach((s) => (s.material as THREE.SpriteMaterial).dispose());
      (heroGold.material as THREE.SpriteMaterial).dispose();
      (heroBlue.material as THREE.SpriteMaterial).dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        className="fixed inset-0 z-0 bg-[#040711]"
        data-testid="cosmic-fallback"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 45% at 50% 34%, rgba(108, 180, 238, 0.22), transparent 70%), radial-gradient(circle at 30% 25%, rgba(232, 193, 112, 0.2), transparent 52%), radial-gradient(circle at 72% 28%, rgba(108, 180, 238, 0.16), transparent 55%)',
        }}
      />
    );
  }

  return (
    <>
      <div ref={mountRef} className="fixed inset-0 z-0" aria-hidden="true" />
      <div className="pointer-events-none fixed inset-0 z-[1] stage-vignette" aria-hidden="true" />
    </>
  );
}
