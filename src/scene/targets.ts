import type { SceneKind } from '../data/portfolio';

export const HERO_PARTICLE_COUNT = 2400;
export const CONSTELLATION_EDGE_COUNT = 280;

export interface MorphTarget {
  positions: Float32Array; // length = count * 3
  colors: Float32Array; // length = count * 3 (linear RGB approx 0..1)
  sizes: Float32Array; // length = count
  groups: Float32Array; // length = count (used for skill cluster highlighting / ripple)
  edges: Uint16Array; // length = edgeCount * 2 (vertex index pairs)
}

// Deterministic PRNG (Mulberry32) so shapes and tests are reproducible
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Linear-friendly cosmic palette colors (warm gold, ice blue, starlight white, deep indigo)
const GOLD: [number, number, number] = [0.96, 0.77, 0.36];
const GOLD_BRIGHT: [number, number, number] = [1.0, 0.9, 0.65];
const BLUE: [number, number, number] = [0.38, 0.71, 0.96];
const BLUE_SOFT: [number, number, number] = [0.68, 0.85, 1.0];
const WHITE: [number, number, number] = [0.93, 0.95, 1.0];
const INDIGO: [number, number, number] = [0.34, 0.42, 0.86];

function mixColor(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const k = Math.max(0, Math.min(1, t));
  return [
    a[0] + (b[0] - a[0]) * k,
    a[1] + (b[1] - a[1]) * k,
    a[2] + (b[2] - a[2]) * k,
  ];
}

function setPoint(
  positions: Float32Array,
  colors: Float32Array,
  sizes: Float32Array,
  groups: Float32Array,
  i: number,
  x: number,
  y: number,
  z: number,
  col: [number, number, number],
  size: number,
  group = 0
): void {
  const i3 = i * 3;
  positions[i3] = x;
  positions[i3 + 1] = y;
  positions[i3 + 2] = z;
  colors[i3] = col[0];
  colors[i3 + 1] = col[1];
  colors[i3 + 2] = col[2];
  sizes[i] = size;
  groups[i] = group;
}

/**
 * Computes nearest-neighbor constellation edges once per target shape using a fast
 * strided hub sampling strategy so line density feels poetic and geometric without O(N^2).
 */
export function buildConstellationEdges(
  positions: Float32Array,
  particleCount: number,
  maxEdges: number = CONSTELLATION_EDGE_COUNT,
  maxDist = 1.65,
  seed = 1337
): Uint16Array {
  const rand = createSeededRandom(seed);
  const edges = new Uint16Array(maxEdges * 2);
  let written = 0;
  const maxDistSq = maxDist * maxDist;

  // Pick evenly distributed anchor points and connect to close neighbors
  const hubCount = Math.min(particleCount, Math.max(120, Math.floor(maxEdges * 0.9)));
  const stride = Math.max(1, Math.floor(particleCount / hubCount));

  for (let h = 0; h < particleCount && written < maxEdges; h += stride) {
    const idxA = Math.min(particleCount - 1, h + Math.floor(rand() * Math.max(1, stride - 1)));
    const ax = positions[idxA * 3];
    const ay = positions[idxA * 3 + 1];
    const az = positions[idxA * 3 + 2];

    let bestIdx = -1;
    let bestDistSq = maxDistSq;
    let secondIdx = -1;
    let secondDistSq = maxDistSq;

    // Sample a bounded window of candidates for O(maxEdges) speed
    const probeCount = 48;
    for (let p = 0; p < probeCount; p++) {
      const idxB = Math.floor(rand() * particleCount);
      if (idxB === idxA) continue;
      const dx = positions[idxB * 3] - ax;
      const dy = positions[idxB * 3 + 1] - ay;
      const dz = positions[idxB * 3 + 2] - az;
      const dSq = dx * dx + dy * dy + dz * dz;
      if (dSq > 0.04 && dSq < bestDistSq) {
        secondIdx = bestIdx;
        secondDistSq = bestDistSq;
        bestIdx = idxB;
        bestDistSq = dSq;
      } else if (dSq > 0.04 && dSq < secondDistSq) {
        secondIdx = idxB;
        secondDistSq = dSq;
      }
    }

    if (bestIdx !== -1 && written < maxEdges) {
      edges[written * 2] = idxA;
      edges[written * 2 + 1] = bestIdx;
      written++;
    }
    if (secondIdx !== -1 && written < maxEdges && rand() > 0.52) {
      edges[written * 2] = idxA;
      edges[written * 2 + 1] = secondIdx;
      written++;
    }
  }

  return edges.slice(0, written * 2);
}

/**
 * Generates normalized 2D strokes for "ANIKET" wordmark purely in math so it works
 * identically in browsers, SSR, and headless Node unit tests without font race issues.
 */
function samplePreludeWordmark(
  positions: Float32Array,
  colors: Float32Array,
  sizes: Float32Array,
  groups: Float32Array,
  count: number,
  rand: () => number
): void {
  // Simple uppercase geometric glyph segments in local letter coords [0..1] x [0..1]
  const glyphs: Record<string, Array<[number, number, number, number]>> = {
    A: [
      [0.08, 0.0, 0.5, 1.0],
      [0.5, 1.0, 0.92, 0.0],
      [0.24, 0.36, 0.76, 0.36],
    ],
    N: [
      [0.12, 0.0, 0.12, 1.0],
      [0.12, 1.0, 0.88, 0.0],
      [0.88, 0.0, 0.88, 1.0],
    ],
    I: [
      [0.5, 0.0, 0.5, 1.0],
      [0.28, 1.0, 0.72, 1.0],
      [0.28, 0.0, 0.72, 0.0],
    ],
    K: [
      [0.15, 0.0, 0.15, 1.0],
      [0.85, 1.0, 0.18, 0.48],
      [0.25, 0.53, 0.88, 0.0],
    ],
    E: [
      [0.15, 0.0, 0.15, 1.0],
      [0.15, 1.0, 0.85, 1.0],
      [0.15, 0.52, 0.72, 0.52],
      [0.15, 0.0, 0.85, 0.0],
    ],
    T: [
      [0.5, 0.0, 0.5, 1.0],
      [0.08, 1.0, 0.92, 1.0],
    ],
  };

  const letters = 'ANIKET'.split('');
  const segments: Array<[number, number, number, number, number]> = [];
  const letterWidth = 1.05;
  const letterHeight = 1.65;
  const gap = 0.32;
  const totalWidth = letters.length * letterWidth + (letters.length - 1) * gap;
  const startX = -totalWidth * 0.5;
  const yOffset = 0.85; // Elevated into upper 2/3 stage!

  letters.forEach((ch, lIdx) => {
    const segs = glyphs[ch] ?? [];
    const ox = startX + lIdx * (letterWidth + gap);
    segs.forEach(([x0, y0, x1, y1]) => {
      segments.push([
        ox + x0 * letterWidth,
        yOffset + (y0 - 0.5) * letterHeight,
        ox + x1 * letterWidth,
        yOffset + (y1 - 0.5) * letterHeight,
        lIdx,
      ]);
    });
  });

  // 70% of dots form the crisp luminous wordmark, 30% form an orbital cosmic halo around it
  const wordCount = Math.floor(count * 0.68);
  for (let i = 0; i < wordCount; i++) {
    const seg = segments[Math.floor(rand() * segments.length)];
    const t = rand();
    const x = seg[0] + (seg[2] - seg[0]) * t + (rand() - 0.5) * 0.09;
    const y = seg[1] + (seg[3] - seg[1]) * t + (rand() - 0.5) * 0.09;
    const z = (rand() - 0.5) * 0.45;
    const blend = (x - startX) / totalWidth;
    const col = mixColor(GOLD_BRIGHT, BLUE_SOFT, blend * 0.55 + (rand() - 0.5) * 0.15);
    setPoint(positions, colors, sizes, groups, i, x, y, z, col, 1.15 + rand() * 0.9, 0);
  }

  for (let i = wordCount; i < count; i++) {
    const angle = rand() * Math.PI * 2;
    const ring = i % 3 === 0 ? 4.45 + (rand() - 0.5) * 0.35 : 3.2 + rand() * 2.7;
    const tilt = 0.28;
    const rx = Math.cos(angle) * ring;
    const ry = Math.sin(angle) * ring * 0.42;
    const x = rx;
    const y = yOffset + ry * Math.cos(tilt) + (rand() - 0.5) * 0.22;
    const z = Math.sin(angle) * ring * 0.55 + (rand() - 0.5) * 0.6;
    const col = rand() > 0.45 ? mixColor(BLUE, WHITE, rand() * 0.4) : mixColor(GOLD, GOLD_BRIGHT, rand() * 0.5);
    setPoint(positions, colors, sizes, groups, i, x, y, z, col, 0.7 + rand() * 0.85, 1);
  }
}

/**
 * Pure deterministic target generator for every scene in the portfolio.
 * Centered slightly upward (+Y = 0.85..1.15) so the lower third remains calm for copy.
 */
export function buildSceneTarget(kind: SceneKind, count: number = HERO_PARTICLE_COUNT): MorphTarget {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const groups = new Float32Array(count);

  const seedMap: Record<SceneKind, number> = {
    prelude: 101,
    summary: 202,
    experience: 303,
    astro: 404,
    truthguard: 505,
    attendance: 606,
    flowshare: 707,
    skills: 808,
    education: 909,
    connect: 1010,
  };
  const rand = createSeededRandom(seedMap[kind]);
  const centerY = 0.95;

  switch (kind) {
    case 'prelude': {
      samplePreludeWordmark(positions, colors, sizes, groups, count, rand);
      break;
    }

    case 'summary': {
      // Interconnected Fibonacci Neural Sphere with core nucleus & tilted meridian ring
      const sphereCount = Math.floor(count * 0.72);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const radius = 2.6;
      for (let i = 0; i < sphereCount; i++) {
        const yNorm = 1 - (i / Math.max(1, sphereCount - 1)) * 2;
        const r = Math.sqrt(Math.max(0, 1 - yNorm * yNorm));
        const theta = goldenAngle * i;
        const jitter = 0.93 + rand() * 0.14;
        const x = Math.cos(theta) * r * radius * jitter;
        const y = centerY + yNorm * radius * jitter;
        const z = Math.sin(theta) * r * radius * jitter;
        const col = mixColor(BLUE, GOLD_BRIGHT, (yNorm + 1) * 0.35 + (rand() > 0.85 ? 0.4 : 0));
        setPoint(positions, colors, sizes, groups, i, x, y, z, col, 0.8 + rand() * 0.95, 0);
      }
      for (let i = sphereCount; i < count; i++) {
        const a = rand() * Math.PI * 2;
        const ringR = 3.45 + (rand() - 0.5) * 0.28;
        const x = Math.cos(a) * ringR;
        const y = centerY + Math.sin(a) * 0.72 + (rand() - 0.5) * 0.12;
        const z = Math.sin(a) * ringR * 0.72;
        const col = rand() > 0.35 ? GOLD_BRIGHT : BLUE_SOFT;
        setPoint(positions, colors, sizes, groups, i, x, y, z, col, 0.85 + rand() * 0.8, 1);
      }
      break;
    }

    case 'experience': {
      // HCLTech Dynamic Hotel Revenue Management:
      // Cyclical (sin/cos) demand wave + 3 K-Means cluster halos
      const waveCount = Math.floor(count * 0.62);
      for (let i = 0; i < waveCount; i++) {
        const u = (i / waveCount) * 2 - 1; // -1..1
        const x = u * 4.4;
        const layer = (i % 5) / 4;
        const freq = 2.6;
        const yWave =
          Math.sin(u * Math.PI * freq) * 1.15 +
          Math.cos(u * Math.PI * 1.2 + layer * 1.8) * 0.48 +
          (layer - 0.5) * 0.5;
        const z = Math.cos(u * Math.PI * freq) * 0.85 + (rand() - 0.5) * 0.45;
        const intensity = Math.max(0, Math.min(1, (yWave + 1.5) / 3.0));
        const col = mixColor(BLUE, GOLD_BRIGHT, intensity);
        setPoint(positions, colors, sizes, groups, i, x, centerY + yWave * 0.85, z, col, 0.85 + intensity * 0.9, 0);
      }
      const centers: Array<[number, number, number, [number, number, number]]> = [
        [-2.4, centerY + 1.35, -0.5, BLUE_SOFT],
        [0.15, centerY + 0.15, 0.65, GOLD_BRIGHT],
        [2.55, centerY + 1.15, -0.25, GOLD],
      ];
      for (let i = waveCount; i < count; i++) {
        const c = centers[i % centers.length];
        const r = Math.pow(rand(), 0.55) * 0.85;
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const x = c[0] + r * Math.sin(phi) * Math.cos(theta);
        const y = c[1] + r * Math.sin(phi) * Math.sin(theta);
        const z = c[2] + r * Math.cos(phi);
        setPoint(positions, colors, sizes, groups, i, x, y, z, mixColor(c[3], WHITE, rand() * 0.35), 0.75 + rand() * 0.85, (i % 3) + 1);
      }
      break;
    }

    case 'astro': {
      // Astro100MB: Quantized crystalline lattice cube (FP16/INT8 compression) inside micro-RAG orbital shells
      const cubeCount = Math.floor(count * 0.58);
      const grid = 8; // 8x8x8 quantized grid nodes
      for (let i = 0; i < cubeCount; i++) {
        const ix = Math.floor(rand() * grid);
        const iy = Math.floor(rand() * grid);
        const iz = Math.floor(rand() * grid);
        const span = 2.6;
        // Rotate 35 deg on Y & 22 deg on X for sculptural diamond-cube feel
        const lx = (ix / (grid - 1) - 0.5) * span + (rand() - 0.5) * 0.06;
        const ly = (iy / (grid - 1) - 0.5) * span + (rand() - 0.5) * 0.06;
        const lz = (iz / (grid - 1) - 0.5) * span + (rand() - 0.5) * 0.06;
        const cy = Math.cos(0.62);
        const sy = Math.sin(0.62);
        const cx = Math.cos(0.42);
        const sx = Math.sin(0.42);
        const x1 = lx * cy - lz * sy;
        const z1 = lx * sy + lz * cy;
        const y2 = ly * cx - z1 * sx;
        const z2 = ly * sx + z1 * cx;
        const dist = Math.hypot(lx, ly, lz) / 2.25;
        const col = dist < 0.5 ? GOLD_BRIGHT : mixColor(BLUE, BLUE_SOFT, dist * 0.7);
        setPoint(positions, colors, sizes, groups, i, x1, centerY + y2, z2, col, dist < 0.5 ? 1.35 : 0.9 + rand() * 0.45, 0);
      }
      for (let i = cubeCount; i < count; i++) {
        const shell = i % 2 === 0 ? 3.15 : 3.95;
        const angle = rand() * Math.PI * 2;
        const tilt = i % 2 === 0 ? 0.55 : -0.45;
        const x = Math.cos(angle) * shell;
        const y0 = Math.sin(angle) * shell * 0.25;
        const z0 = Math.sin(angle) * shell;
        const y = centerY + y0 * Math.cos(tilt) - z0 * Math.sin(tilt) * 0.35;
        const z = z0 * 0.65;
        const col = i % 2 === 0 ? GOLD : BLUE_SOFT;
        setPoint(positions, colors, sizes, groups, i, x, y, z, col, 0.7 + rand() * 0.75, 1);
      }
      break;
    }

    case 'truthguard': {
      // Optical Vision Iris & Shielded Verification Aperture
      const irisCount = Math.floor(count * 0.7);
      for (let i = 0; i < irisCount; i++) {
        const ringIdx = i % 5;
        const a = rand() * Math.PI * 2;
        const r =
          ringIdx === 0
            ? 0.35 + rand() * 0.45
            : ringIdx === 1
            ? 1.15 + (rand() - 0.5) * 0.22
            : ringIdx === 2
            ? 1.9 + (rand() - 0.5) * 0.28
            : ringIdx === 3
            ? 2.65 + (rand() - 0.5) * 0.14
            : 3.3 + (rand() - 0.5) * 0.08;
        const z = Math.cos(a * 6) * (ringIdx === 2 ? 0.24 : 0.08) + (rand() - 0.5) * 0.25;
        const x = Math.cos(a) * r * (ringIdx >= 3 ? 1.18 : 1.0);
        const y = centerY + Math.sin(a) * r * (ringIdx >= 3 ? 0.72 : 0.88);
        const col =
          ringIdx === 0
            ? GOLD_BRIGHT
            : ringIdx <= 2
            ? mixColor(GOLD, BLUE, ringIdx * 0.32)
            : BLUE_SOFT;
        setPoint(positions, colors, sizes, groups, i, x, y, z, col, ringIdx === 0 ? 1.35 : 0.8 + rand() * 0.8, ringIdx);
      }
      // Subtle scanning reticle wings
      for (let i = irisCount; i < count; i++) {
        const side = i % 2 === 0 ? 1 : -1;
        const t = rand();
        const x = side * (2.6 + t * 1.9);
        const y = centerY + (rand() - 0.5) * (0.45 * (1 - t * 0.6));
        const z = (rand() - 0.5) * 0.5;
        setPoint(positions, colors, sizes, groups, i, x, y, z, mixColor(BLUE, WHITE, 0.35), 0.7 + rand() * 0.65, 5);
      }
      break;
    }

    case 'attendance': {
      // 75% Orbital Threshold Arc + Morning Sweep Wave
      const arcCount = Math.floor(count * 0.62);
      const startAngle = Math.PI * 0.5;
      const sweep = Math.PI * 2 * 0.75; // Exact 75% arc!
      for (let i = 0; i < arcCount; i++) {
        const isGap = i > arcCount * 0.84;
        const radius = isGap ? 2.55 : 2.3 + (rand() - 0.5) * 0.36;
        const angle = isGap
          ? startAngle + sweep + rand() * (Math.PI * 2 - sweep)
          : startAngle + rand() * sweep;
        const x = Math.cos(angle) * radius;
        const y = centerY + Math.sin(angle) * radius;
        const z = (rand() - 0.5) * 0.35;
        const col = isGap ? mixColor(INDIGO, BLUE, 0.3) : mixColor(BLUE_SOFT, GOLD_BRIGHT, rand() * 0.45);
        setPoint(positions, colors, sizes, groups, i, x, y, z, col, isGap ? 0.65 : 0.95 + rand() * 0.75, isGap ? 1 : 0);
      }
      // Subtle horizon ripple below the arc (wind-ripple nod to S6)
      for (let i = arcCount; i < count; i++) {
        const u = rand() * 2 - 1;
        const x = u * 4.4;
        const y = centerY - 1.3 + Math.sin(u * Math.PI * 3) * 0.25 + (rand() - 0.5) * 0.25;
        const z = Math.cos(u * Math.PI * 2) * 0.75 + (rand() - 0.5) * 0.5;
        setPoint(positions, colors, sizes, groups, i, x, y, z, mixColor(BLUE, WHITE, 0.25), 0.7 + rand() * 0.6, 2);
      }
      break;
    }

    case 'flowshare': {
      // Distributed Full-Stack Mesh: central hub + 7 orbiting client/AWS nodes with flowing streams
      const nodes: Array<[number, number, number]> = [
        [0, centerY, 0],
        [-3.1, centerY + 1.15, 0.4],
        [3.1, centerY + 1.05, -0.3],
        [-2.4, centerY - 1.05, -0.5],
        [2.5, centerY - 0.95, 0.6],
        [0, centerY + 2.05, -0.4],
        [-1.35, centerY + 0.15, 1.3],
        [1.45, centerY + 0.2, -1.2],
      ];
      for (let i = 0; i < count; i++) {
        if (i < count * 0.48) {
          const n = nodes[i % nodes.length];
          const r = Math.pow(rand(), 0.6) * (i % nodes.length === 0 ? 0.78 : 0.46);
          const th = rand() * Math.PI * 2;
          const ph = Math.acos(2 * rand() - 1);
          const col = i % nodes.length === 0 ? GOLD_BRIGHT : BLUE_SOFT;
          setPoint(
            positions,
            colors,
            sizes,
            groups,
            i,
            n[0] + r * Math.sin(ph) * Math.cos(th),
            n[1] + r * Math.sin(ph) * Math.sin(th),
            n[2] + r * Math.cos(ph),
            mixColor(col, WHITE, rand() * 0.25),
            i % nodes.length === 0 ? 1.25 : 0.85 + rand() * 0.65,
            i % nodes.length
          );
        } else {
          // Stream edges between central hub and satellite nodes
          const a = nodes[i % nodes.length];
          const b = nodes[(i * 3 + 1) % nodes.length];
          const t = rand();
          const arch = Math.sin(t * Math.PI) * 0.35;
          const x = a[0] + (b[0] - a[0]) * t + (rand() - 0.5) * 0.08;
          const y = a[1] + (b[1] - a[1]) * t + arch + (rand() - 0.5) * 0.08;
          const z = a[2] + (b[2] - a[2]) * t + (rand() - 0.5) * 0.08;
          setPoint(positions, colors, sizes, groups, i, x, y, z, mixColor(GOLD, BLUE_SOFT, t), 0.75 + rand() * 0.6, 0);
        }
      }
      break;
    }

    case 'skills': {
      // Four Distinct Concentric Tilted Orbital Rings matching the 4 SkillGroups
      // group 0 = Languages, 1 = AI/ML, 2 = Databases & Cloud, 3 = Tools & Core CS
      const orbits = [
        { rx: 1.55, rz: 1.2, tiltX: 0.32, tiltZ: -0.22, col: GOLD_BRIGHT, share: 0.16 },
        { rx: 2.55, rz: 2.0, tiltX: -0.45, tiltZ: 0.28, col: BLUE_SOFT, share: 0.38 },
        { rx: 3.45, rz: 2.5, tiltX: 0.52, tiltZ: 0.18, col: GOLD, share: 0.22 },
        { rx: 4.25, rz: 3.0, tiltX: -0.25, tiltZ: -0.35, col: BLUE, share: 0.24 },
      ];
      let cursor = 0;
      orbits.forEach((orb, gIdx) => {
        const segCount = gIdx === 3 ? count - cursor : Math.floor(count * orb.share);
        for (let j = 0; j < segCount && cursor < count; j++, cursor++) {
          const a = (j / Math.max(1, segCount)) * Math.PI * 2 + rand() * 0.12;
          const spread = (rand() - 0.5) * 0.24;
          const lx = Math.cos(a) * (orb.rx + spread);
          const lz = Math.sin(a) * (orb.rz + spread);
          const ly = (rand() - 0.5) * 0.18;
          // Apply tilt
          const y1 = ly * Math.cos(orb.tiltX) - lz * Math.sin(orb.tiltX);
          const z1 = ly * Math.sin(orb.tiltX) + lz * Math.cos(orb.tiltX);
          const x2 = lx * Math.cos(orb.tiltZ) - y1 * Math.sin(orb.tiltZ);
          const y2 = lx * Math.sin(orb.tiltZ) + y1 * Math.cos(orb.tiltZ);
          setPoint(positions, colors, sizes, groups, cursor, x2, centerY + y2 * 0.65, z1 * 0.72, mixColor(orb.col, WHITE, rand() * 0.3), 0.85 + rand() * 0.85, gIdx);
        }
      });
      break;
    }

    case 'education': {
      // Ascending Chronology Double Helix / Star Bridge (2019 -> 2021 -> 2023-Present)
      const bridgeCount = Math.floor(count * 0.76);
      for (let i = 0; i < bridgeCount; i++) {
        const u = i / bridgeCount; // 0..1
        const x = (u - 0.5) * 7.2;
        const strand = i % 2 === 0 ? 1 : -1;
        const phase = u * Math.PI * 3.0;
        const y = centerY + (u - 0.5) * 1.9 + Math.sin(phase) * 0.42 * strand + (rand() - 0.5) * 0.14;
        const z = Math.cos(phase) * 0.65 * strand + (rand() - 0.5) * 0.2;
        const col = mixColor(BLUE, GOLD_BRIGHT, u);
        setPoint(positions, colors, sizes, groups, i, x, y, z, col, 0.85 + u * 0.65, 0);
      }
      // Three luminous milestone beacons along the bridge
      const milestones: Array<[number, number, number]> = [
        [-2.8, centerY - 0.75, 0],
        [-0.2, centerY + 0.05, 0.1],
        [2.6, centerY + 0.88, 0],
      ];
      for (let i = bridgeCount; i < count; i++) {
        const m = milestones[i % milestones.length];
        const r = Math.pow(rand(), 0.55) * 0.58;
        const th = rand() * Math.PI * 2;
        const ph = Math.acos(2 * rand() - 1);
        setPoint(
          positions,
          colors,
          sizes,
          groups,
          i,
          m[0] + r * Math.sin(ph) * Math.cos(th),
          m[1] + r * Math.sin(ph) * Math.sin(th),
          m[2] + r * Math.cos(ph),
          i % 3 === 2 ? GOLD_BRIGHT : WHITE,
          1.15 + rand() * 0.65,
          (i % 3) + 1
        );
      }
      break;
    }

    case 'connect': {
      // Radiant Golden Convergence Ring — Blue dots on outer ring ready to converge into Gold core
      const ringCount = Math.floor(count * 0.65);
      for (let i = 0; i < ringCount; i++) {
        const a = rand() * Math.PI * 2;
        const r = 2.35 + (rand() - 0.5) * 0.42;
        const x = Math.cos(a) * r;
        const y = centerY + Math.sin(a) * r;
        const z = (rand() - 0.5) * 0.55;
        const isGold = rand() > 0.45;
        const col = isGold ? mixColor(GOLD, GOLD_BRIGHT, rand() * 0.6) : mixColor(BLUE, BLUE_SOFT, rand() * 0.5);
        setPoint(positions, colors, sizes, groups, i, x, y, z, col, 0.9 + rand() * 0.95, isGold ? 0 : 1);
      }
      for (let i = ringCount; i < count; i++) {
        const r = 0.2 + Math.pow(rand(), 0.7) * 1.65;
        const a = rand() * Math.PI * 2;
        const x = Math.cos(a) * r;
        const y = centerY + Math.sin(a) * r;
        const z = (rand() - 0.5) * 0.85;
        setPoint(positions, colors, sizes, groups, i, x, y, z, mixColor(GOLD_BRIGHT, WHITE, rand() * 0.35), 0.75 + rand() * 0.9, 0);
      }
      break;
    }
  }

  const edges = buildConstellationEdges(positions, count, CONSTELLATION_EDGE_COUNT, 1.55, seedMap[kind] + 77);
  return { positions, colors, sizes, groups, edges };
}

export function buildAllSceneTargets(count: number = HERO_PARTICLE_COUNT): Record<SceneKind, MorphTarget> {
  return {
    prelude: buildSceneTarget('prelude', count),
    summary: buildSceneTarget('summary', count),
    experience: buildSceneTarget('experience', count),
    astro: buildSceneTarget('astro', count),
    truthguard: buildSceneTarget('truthguard', count),
    attendance: buildSceneTarget('attendance', count),
    flowshare: buildSceneTarget('flowshare', count),
    skills: buildSceneTarget('skills', count),
    education: buildSceneTarget('education', count),
    connect: buildSceneTarget('connect', count),
  };
}
