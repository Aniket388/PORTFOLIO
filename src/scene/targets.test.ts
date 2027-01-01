import assert from 'node:assert/strict';
import test from 'node:test';
import { SCENES } from '../data/portfolio';
import {
  buildAllSceneTargets,
  buildConstellationEdges,
  buildSceneTarget,
  HERO_PARTICLE_COUNT,
} from './targets';

test('all 10 morph targets generate exact counts with finite coordinates and valid colors', () => {
  const all = buildAllSceneTargets(HERO_PARTICLE_COUNT);
  for (const scene of SCENES) {
    const target = all[scene.id];
    assert.ok(target, `Missing target for ${scene.id}`);
    assert.equal(target.positions.length, HERO_PARTICLE_COUNT * 3);
    assert.equal(target.colors.length, HERO_PARTICLE_COUNT * 3);
    assert.equal(target.sizes.length, HERO_PARTICLE_COUNT);
    assert.equal(target.groups.length, HERO_PARTICLE_COUNT);

    for (let i = 0; i < target.positions.length; i++) {
      assert.ok(Number.isFinite(target.positions[i]), `Non-finite position in ${scene.id} at ${i}`);
      assert.ok(Number.isFinite(target.colors[i]), `Non-finite color in ${scene.id} at ${i}`);
      assert.ok(target.colors[i] >= 0 && target.colors[i] <= 1.01, `Color out of range in ${scene.id}`);
    }

    assert.equal(target.edges.length % 2, 0);
    for (let i = 0; i < target.edges.length; i += 2) {
      const a = target.edges[i];
      const b = target.edges[i + 1];
      assert.ok(a < HERO_PARTICLE_COUNT && b < HERO_PARTICLE_COUNT);
      assert.notEqual(a, b);
    }
  }
});

test('target generation is deterministic across calls', () => {
  const first = buildSceneTarget('astro', 240);
  const second = buildSceneTarget('astro', 240);
  assert.deepEqual(Array.from(first.positions), Array.from(second.positions));
  assert.deepEqual(Array.from(first.edges), Array.from(second.edges));
});

test('skills target distributes particles across all 4 orbital groups', () => {
  const target = buildSceneTarget('skills', 400);
  const seen = new Set<number>();
  for (let i = 0; i < target.groups.length; i++) {
    seen.add(target.groups[i]);
  }
  assert.deepEqual(Array.from(seen).sort(), [0, 1, 2, 3]);
});

test('buildConstellationEdges never creates self-loops or invalid indices', () => {
  const positions = new Float32Array(30 * 3);
  for (let i = 0; i < 30; i++) {
    positions[i * 3] = (i % 6) * 0.4;
    positions[i * 3 + 1] = Math.floor(i / 6) * 0.4;
    positions[i * 3 + 2] = 0;
  }
  const edges = buildConstellationEdges(positions, 30, 20, 1.0, 99);
  assert.ok(edges.length > 0);
  for (let i = 0; i < edges.length; i += 2) {
    assert.notEqual(edges[i], edges[i + 1]);
    assert.ok(edges[i] < 30 && edges[i + 1] < 30);
  }
});
