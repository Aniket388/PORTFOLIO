import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  getSceneByIndex,
  getSceneIndexById,
  parseSceneQuery,
  PROFILE,
  PROJECTS,
  SCENES,
  SKILL_GROUPS,
} from './portfolio';

test('profile contains accurate resume contact and links', () => {
  assert.equal(PROFILE.name, 'Aniket Jain');
  assert.equal(PROFILE.email, 'jainaniket388@gmail.com');
  assert.equal(PROFILE.phone, '+916299106814');
  assert.equal(PROFILE.youtube, 'https://www.youtube.com/@Anitimetech');
  assert.match(PROFILE.linkedin, /aniket-jain-202a9527b/);
  assert.match(PROFILE.github, /github\.com\/Aniket388/);
  assert.match(PROFILE.flowshareUrl, /flowshare\.netlify\.app/);
  assert.equal(PROFILE.truthguardUrl, 'https://t.me/TruthGuard0bot');
});

test('all 10 scenes are sequentially indexed with unique ids', () => {
  assert.equal(SCENES.length, 10);
  const ids = new Set<string>();
  SCENES.forEach((scene, idx) => {
    assert.equal(scene.index, idx + 1);
    assert.equal(ids.has(scene.id), false, `Duplicate scene id: ${scene.id}`);
    ids.add(scene.id);
    assert.ok(scene.title.length > 0);
    assert.ok(scene.subtitle.length > 0);
  });
});

test('parseSceneQuery clamps invalid and out-of-range parameters', () => {
  assert.equal(parseSceneQuery(''), 1);
  assert.equal(parseSceneQuery('?scene=10'), 10);
  assert.equal(parseSceneQuery('?scene=4'), 4);
  assert.equal(parseSceneQuery('?scene=0'), 1);
  assert.equal(parseSceneQuery('?scene=-5'), 1);
  assert.equal(parseSceneQuery('?scene=999'), 10);
  assert.equal(parseSceneQuery('?scene=abc'), 1);
});

test('scene lookup helpers resolve correctly', () => {
  assert.equal(getSceneByIndex(1).id, 'prelude');
  assert.equal(getSceneByIndex(3).id, 'experience');
  assert.equal(getSceneByIndex(10).id, 'connect');
  assert.equal(getSceneIndexById('astro'), 4);
  assert.equal(getSceneIndexById('skills'), 8);
});

test('resume datasets include HCLTech metrics, all projects, skills, education, and certs', () => {
  assert.equal(EXPERIENCE.length, 1);
  assert.equal(EXPERIENCE[0].company, 'HCLTech');
  assert.ok(EXPERIENCE[0].bullets.some((b) => b.includes('119,390')));
  assert.ok(EXPERIENCE[0].bullets.some((b) => b.includes('0.68')));
  assert.ok(EXPERIENCE[0].bullets.some((b) => b.includes('16.12')));

  const projectTitles = PROJECTS.map((p) => p.title);
  assert.deepEqual(projectTitles, [
    'Astro100MB',
    'TruthGuard Bot',
    'NIET Attendance Bot',
    'FlowShare',
  ]);

  assert.equal(SKILL_GROUPS.length, 5);
  assert.ok(SKILL_GROUPS.flatMap((g) => g.items).includes('PyTorch'));
  assert.ok(SKILL_GROUPS.flatMap((g) => g.items).includes('PostgreSQL'));
  assert.ok(SKILL_GROUPS.flatMap((g) => g.items).includes('AWS (EC2)'));

  assert.equal(EDUCATION.length, 3);
  assert.ok(EDUCATION[0].score.includes('7.6'));
  assert.equal(CERTIFICATIONS.length, 8);
});
