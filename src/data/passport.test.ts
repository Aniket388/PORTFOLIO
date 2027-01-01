import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BACKGROUND_AUDIO_URL,
  BOOK_SECTIONS,
  BRANDPIXLR,
  CERTIFICATE_LIST,
  clampSpreadPage,
  countAllSkills,
  filterSkillsByCategory,
  getSectionForPage,
  GITHUB_REPOS,
  parsePageQuery,
  PASSPORT_SPREADS,
  PASSPORT_STAMPS,
  PASSIONS,
  PORTRAIT_IMAGE_URL,
  PROJECTS,
  TOTAL_SPREADS,
} from './passport';

test('every book section has 3 sequential pages (24 spreads total) and clean titles', () => {
  assert.equal(TOTAL_SPREADS, 24);
  assert.equal(BOOK_SECTIONS.length, 8);

  let expectedStart = 0;
  for (const sec of BOOK_SECTIONS) {
    assert.ok(sec.pageCount >= 3, `Section ${sec.id} should have at least 3 pages`);
    assert.equal(sec.startPage, expectedStart);
    assert.equal(sec.endPage, sec.startPage + sec.pageCount - 1);
    expectedStart += sec.pageCount;
  }
  assert.equal(expectedStart, TOTAL_SPREADS);

  PASSPORT_SPREADS.forEach((sp, i) => {
    assert.equal(sp.page, i);
    assert.ok(sp.title.length > 0);
    assert.equal(/builder passport/i.test(sp.title), false);
    assert.equal(/ship it/i.test(sp.title), false);
    assert.equal(getSectionForPage(i).id, sp.sectionId);
  });
});

test('Work section order is CodSoft -> HCLTech -> BrandPixlr', () => {
  const workPages = PASSPORT_SPREADS.filter((sp) => sp.sectionId === 'work');
  assert.deepEqual(
    workPages.map((p) => p.id),
    ['work-codsoft', 'work-hcl', 'work-brandpixlr']
  );
  assert.equal(BRANDPIXLR.company, 'BrandPixlr');
  assert.equal(BRANDPIXLR.role, 'AI/ML Engineer Intern');
});

test('More from Aniket Created is 4 projects and every project has a GitHub repo link', () => {
  assert.deepEqual(
    GITHUB_REPOS.map((r) => r.title),
    ['KeyClack', 'Campus Circle', 'Dino AI Latency Benchmark', 'Shayaar Bot']
  );
  GITHUB_REPOS.forEach((r) => {
    assert.match(r.githubUrl, /^https:\/\/github\.com\/Aniket388\//);
  });
  PROJECTS.forEach((p) => {
    assert.ok(p.repoUrl, `Project ${p.title} missing repoUrl`);
    assert.match(p.repoUrl!, /^https:\/\/github\.com\/Aniket388\//);
  });
});

test('parsePageQuery and clampSpreadPage bound page indices safely across 24 pages', () => {
  assert.equal(parsePageQuery(''), 0);
  assert.equal(parsePageQuery('?page=0'), 0);
  assert.equal(parsePageQuery('?page=7'), 7);
  assert.equal(parsePageQuery('?page=23'), 23);
  assert.equal(parsePageQuery('?page=99'), 23);
  assert.equal(parsePageQuery('?page=-3'), 0);
  assert.equal(parsePageQuery('?page=nope'), 0);
  assert.equal(clampSpreadPage(99), 23);
  assert.equal(clampSpreadPage(-1), 0);
  assert.equal(clampSpreadPage(15.2), 15);
});

test('real user photo, audio asset, all 6 passions, and certificate list are configured', () => {
  assert.equal(PORTRAIT_IMAGE_URL, 'assets/portrait.jpg');
  assert.equal(BACKGROUND_AUDIO_URL, 'assets/soundtrack.mp3');

  assert.deepEqual(
    PASSIONS.map((p) => p.title),
    ['Photographer', 'Videographer', 'Cinematographer', 'Book Reader', 'YouTuber', 'Tech Enthusiast']
  );
  assert.equal(CERTIFICATE_LIST.length, 8);
  assert.ok(CERTIFICATE_LIST.some((c) => c.title === 'Deep Learning for Developers'));
  assert.ok(CERTIFICATE_LIST.some((c) => c.title === 'Introduction to Modern AI'));
});

test('passport stamps target valid interior spreads', () => {
  assert.equal(PASSPORT_STAMPS.length, 6);
  PASSPORT_STAMPS.forEach((st) => {
    assert.ok(st.page >= 1 && st.page < TOTAL_SPREADS - 1);
  });
});

test('skill groups cover languages and web', () => {
  const all = filterSkillsByCategory('all');
  assert.equal(all.length, countAllSkills());
  const aiml = filterSkillsByCategory('aiml');
  assert.ok(aiml.some((s) => s.item === 'PyTorch'));
  const langs = filterSkillsByCategory('languages');
  assert.deepEqual(
    langs.map((l) => l.item),
    ['Java', 'Python', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS']
  );
  assert.ok(filterSkillsByCategory('web').some((s) => s.item === 'FastAPI'));
});
