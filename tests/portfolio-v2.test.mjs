import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(import.meta.dirname, '..');

test('1. All JS files parse without syntax errors', () => {
  for (const rel of ['src/data/portfolio-data.js', 'src/core/router.js', 'src/core/rose.js', 'src/data/evidence.js', 'src/data/pages.js', 'script.js']) {
    const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
    assert.doesNotThrow(() => new vm.Script(code, { filename: rel }));
  }
});

test('2. PORTFOLIO_DATA contains all 9 projects, 3 featured, and complete case studies', () => {
  const code = fs.readFileSync(path.join(ROOT, 'src/data/portfolio-data.js'), 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox);
  const data = sandbox.window.PORTFOLIO_DATA;

  assert.ok(data, 'PORTFOLIO_DATA should attach to window');
  assert.equal(data.projects.length, 9, 'Expected 9 projects');

  const featured = data.projects.filter((p) => p.featured);
  assert.equal(featured.length, 3, 'Expected 3 featured projects');
  assert.deepEqual(
    Array.from(featured.map((p) => p.slug)),
    ['lunar-lander-rl', 'gameqa-ai', 'crop-disease-detection']
  );

  for (const proj of data.projects) {
    assert.ok(proj.slug && proj.title && proj.status && proj.executionType, `Missing metadata on ${proj.slug}`);
    assert.ok(proj.caseStudy?.overview && proj.caseStudy?.architecture && proj.caseStudy?.evaluation, `Incomplete caseStudy on ${proj.slug}`);
  }

  assert.ok(data.research.studies.length >= 3, 'Expected at least 3 research studies');
  assert.ok(data.articles.length >= 4, 'Expected at least 4 technical writing notes');
  assert.ok(data.skills.length >= 5, 'Expected evidence-based skill categories');
});

test('3. index.html preserves all 9 cards/dialogs, A11y landmarks, and removes dead Three.js & residential address', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  assert.ok(html.includes('href="#main-content" class="skip-link"'), 'Skip-to-content link missing');
  assert.ok(html.includes('id="main-content"'), 'main landmark id missing');
  assert.ok(!html.includes('three.min.js'), 'Unused three.min.js CDN should be removed');
  assert.ok(!html.includes('DD colony Maranda'), 'Precise residential address must not be exposed');

  const expectedIds = [
    'proj-card-crop', 'proj-card-stock', 'proj-card-agent',
    'proj-card-billflow', 'proj-card-zen', 'proj-card-exambro',
    'proj-card-lunar', 'proj-card-gameqa', 'proj-card-gamepad',
    'dialog-crop', 'dialog-stock', 'dialog-agent',
    'dialog-billflow', 'dialog-zen', 'dialog-exambro',
    'dialog-lunar', 'dialog-gameqa', 'dialog-gamepad',
    'project-filters', 'homepage-research-grid', 'homepage-writing-grid',
    'pro-evidence-skills', 'v2-page-view', 'btn-enter-gta', 'contact-honeypot',
    'gta-loading-screen', 'sa-pause-menu', 'gta-rapsheet-modal', 'gta-radio-wheel-modal'
  ];

  for (const id of expectedIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing required element id="${id}"`);
  }
});

test('4. vercel.json rewrites & Resume PDF asset exist', () => {
  const vercelCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'vercel.json'), 'utf8'));
  const sources = vercelCfg.rewrites.map((r) => r.source);
  for (const route of ['/projects/:slug', '/research', '/blog', '/arcade']) {
    assert.ok(sources.includes(route), `Missing Vercel rewrite for ${route}`);
  }
  assert.ok(fs.existsSync(path.join(ROOT, 'Suryansh_Sharma_Resume.pdf')), 'Resume PDF missing');
});

test('Every detail page is listed, routable and connected to the right project', () => {
  const context = {window:{}};
  vm.runInNewContext(fs.readFileSync(path.join(ROOT,'src/data/portfolio-data.js'),'utf8'),context);
  const {projects,research,articles} = context.window.PORTFOLIO_DATA;
  const sitemap = fs.readFileSync(path.join(ROOT,'sitemap.xml'),'utf8');
  const html = fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  const routes = JSON.parse(fs.readFileSync(path.join(ROOT,'vercel.json'))).rewrites;
  for (const [group,entries] of Object.entries({projects,research:research.studies,blog:articles})) {
    assert.ok(routes.some(r => r.source === '/' + group + '/:slug' && r.destination === '/pages/'+group+'/:slug.html'));
    assert.equal(new Set(entries.map(e=>e.slug)).size,entries.length);
    for (const entry of entries) {
      assert.ok(sitemap.includes('/'+group+'/'+entry.slug+'</loc>'));
      if (group === 'projects') {
        for (const id of [entry.cardId,entry.dialogId]) assert.equal(html.split('id="'+id+'"').length,2);
        assert.ok(html.includes('data-dialog="'+entry.dialogId+'"'));
      } else assert.ok(projects.some(p=>p.slug === (entry.projectSlug || entry.relatedProject)));
    }
  }
});

test('Arcade artwork has local WebP derivatives and no eager image tags', () => {
  const html = fs.readFileSync(path.join(ROOT,'index.html'),'utf8');
  assert.doesNotMatch(html,/<img\s+src="\/?pics\//);
  const css = fs.readFileSync(path.join(ROOT,'style.css'),'utf8');
  const assets = new Set(css.match(/pics\/gta_slide_\d+\.webp/g));
  assert.equal(assets.size,11);
  for (const asset of assets) assert.equal(fs.readFileSync(path.join(ROOT,asset)).toString('ascii',8,12),'WEBP');
});
