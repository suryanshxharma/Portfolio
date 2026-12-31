const base = 'http://127.0.0.1:' + Number(process.env.PORT || 3000)
const assert=require('assert/strict')
async function smoke(p){
p.setDefaultTimeout(6000)
await p.emulateMedia({colorScheme:'light'})
await p.addInitScript(() => localStorage.setItem('theme','light'))
async function assertDark() {
  assert.equal(await p.locator('#theme-toggle').count(),0)
  assert.equal(await p.getAttribute('html','data-theme'),'dark')
  assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).colorScheme),'dark')
}
await p.addInitScript(() => localStorage.setItem('portfolio-mode','arcade'))
await p.goto(base+'/')
assert.equal(await p.getAttribute('html','data-mode'),'pro')
assert(!await p.locator('#gta-loading-screen').isVisible())
assert(await p.evaluate(()=>['radio-player','arcade-intro'].every(id=>document.getElementById(id).paused)))
await assertDark()
const click=s=>p.locator(s).first().click(), visible=s=>p.locator(s).first().isVisible(), esc=()=>p.keyboard.press('Escape')
await p.emulateMedia({reducedMotion:'reduce'})
for (const width of [1440, 320]) {
  await p.setViewportSize({width,height:850})
  const colors = new Set()
  for (const accent of ['indigo','emerald','cyan','amber']) {
    const dot = p.locator('.accent-dot[data-accent="'+accent+'"]')
    await dot.click()
    assert.equal(await dot.getAttribute('aria-pressed'),'true')
    assert.equal(await p.locator('.accent-dot[aria-pressed=true]').count(),1)
    await p.waitForFunction(previous => {
      const style = selector => getComputedStyle(document.querySelector(selector))
      const color = style('.hero-role .pro-copy').color
      return !previous.includes(color) && style('.hero-actions .btn-primary').backgroundColor === color &&
        style('.logo-accent').color === color && style('#project-filters .active').backgroundColor === color
    }, [...colors])
    colors.add(await p.locator('.hero-role .pro-copy').evaluate(el=>getComputedStyle(el).color))
  }
  assert.equal(colors.size,4)
  await p.reload()
  assert.equal(await p.getAttribute('html','data-pro-accent'),'amber')
}
console.log('accent picker passed')
await click('#mobile-menu-toggle');await click('#nav-menu [href="#projects"]')
await click('[data-filter="featured"]')
assert.equal(await p.locator('.project-card:visible').count(),3)
await p.selectOption('#tech-filter','PyTorch')
assert.equal(await p.locator('.project-card:visible').count(),1)
await click('#proj-card-crop [data-route]')

await click('[data-open-dialog]');assert(await visible('dialog[open]'));await esc()
await p.goBack();assert(!await visible('#v2-page-view'));await p.goForward();assert(await visible('#v2-page-view'))
await p.setViewportSize({width:1440,height:900})
const paths=await p.evaluate(()=>[...PORTFOLIO_DATA.projects.map(x=>'/projects/'+x.slug),...PORTFOLIO_DATA.research.studies.map(x=>'/research/'+x.slug),...PORTFOLIO_DATA.articles.map(x=>'/blog/'+x.slug)])
for(let path of paths){
await p.goto(base+path)
assert(await visible('#v2-page-view h1'),path)
if(path.includes('/projects/')){
await click('[data-open-dialog]');assert(await visible('dialog[open]'))
if(path.includes('crop'))await p.press('#mc-dropout-slider','ArrowRight')
if(path.includes('stock'))await p.selectOption('#model-selector','gru')
if(path.includes('gamepad')){await click('.gamepad-op-cb');assert.notEqual(await p.textContent('#gamepad-demo-frames'),'1,136')}
if(path.includes('typewise'))await click('#btn-trigger-agent-simulation')
if(path.includes('zen')){await click('#btn-zen-timer-toggle');await click('#btn-zen-timer-toggle')}
if(path.includes('exambro'))await click('[data-correct=true]')
if(path.includes('billflow')){await p.fill('#bill-amount','123');await click('#btn-generate-upi');assert(await visible('#billflow-receipt-output'))}
if(path.includes('lunar'))await click('#btn-lunar-launch')
if(path.includes('gameqa'))await click('#btn-run-gameqa-audit')
await esc();assert(!await visible('dialog[open]'))
}}
console.log('details passed')
await p.goto(base+'/research');
await p.goto(base+'/arcade');
await esc();assert(await visible('#sa-pause-menu'));await esc()
await click('#mode-toggle-btn');assert.equal(await p.getAttribute('html','data-mode'),'pro')
await p.reload();assert.equal(await p.getAttribute('html','data-mode'),'pro')
await p.fill('#terminal-input','whoami');await p.press('#terminal-input','Enter');await p.press('#terminal-input','ArrowUp');assert.equal(await p.inputValue('#terminal-input'),'whoami')
await click('.btn-submit');assert.equal(await p.getAttribute('#contact-name','aria-invalid'),'true')
await p.fill('#terminal-input','who');await p.press('#terminal-input','Tab');assert.equal(await p.inputValue('#terminal-input'),'whoami')
await p.press('#terminal-input','Tab');assert(!(await p.evaluate(()=>document.activeElement.id==='terminal-input')))
const missing=await p.goto(base+'/projects/unknown');if(missing.status()!==404)assert.equal(await p.textContent('#v2-page-view h1'),'Page unavailable')
await p.goto(base+'/');await click('#choose-mode');await click('#btn-choose-pro');await click('#btn-dismiss-welcome')
assert.doesNotMatch(await p.innerText('#hero'), /JUIT/)
const playing = id => p.waitForFunction(id => {
  const player = document.getElementById(id)
  return !player.paused && !player.muted && player.currentTime > .1
},id)
const player = p.locator('#radio-player')
for (const launcher of ['#btn-enter-gta', '#mode-toggle-btn']) {
  if (launcher === '#mode-toggle-btn') {
    await click('#mode-toggle-btn')
    assert.equal(await p.getAttribute('html','data-mode'),'pro')
    assert(!await visible('#gta-loading-screen'))
  }
  await click(launcher)
  await assertDark()
  assert(await visible('#gta-loading-screen'))
  assert.equal(await p.getAttribute('#arcade-audio','aria-pressed'),'true')
  await playing('arcade-intro')
  await click('#intro-audio')
  assert.equal(await p.getAttribute('#arcade-audio','aria-pressed'),'false')
  if (launcher === '#btn-enter-gta') {
    await click('#intro-audio')
    await playing('arcade-intro')
    await p.waitForFunction(()=>document.getElementById('gta-loading-pct').textContent === '100%',null,{timeout:12000})
    await playing('radio-player')
    assert(await player.evaluate(el => el.currentTime > 4))
    assert.equal(await player.getAttribute('src'), '/audio/flash.mp3')
    assert.equal(await player.evaluate(el => el.volume), .22)
  }
  await click('#gta-enter-btn')
  if (launcher === '#btn-enter-gta') { assert(await visible('#sa-pause-menu')); await esc() }
  assert(await p.locator('#arcade-intro').evaluate(el => el.paused))
}
assert(await player.evaluate(el => el.paused && el.muted))
await click('#arcade-audio')
await click('#replay-intro');await click('#gta-enter-btn')
await playing('radio-player')
await p.waitForFunction(()=>document.querySelector('#radio-player').volume === .22)
assert.equal(await player.getAttribute('src'), '/audio/flash.mp3')
assert.equal(await player.evaluate(el => el.volume), .22)
await p.keyboard.type('aezakmi');assert.equal(await p.locator('.gta-star.active').count(),6)
await p.keyboard.type('leavemealone');assert.equal(await p.locator('.gta-star.active').count(),0)
await click('#gta-radio-toggle')
for (const [i,file] of ['flash','wave','rock','coast'].entries()) {
  await click('[data-station="'+i+'"]')
  if (i > 0) await playing('radio-tuning')
  await playing('radio-player')
  await p.waitForFunction(()=>document.querySelector('#radio-player').volume === .22)
  assert.equal(await player.getAttribute('src'), '/audio/'+file+'.mp3')
  await player.evaluate(el => {el.currentTime = el.duration - .25})
  await p.waitForFunction(() => document.getElementById('radio-player').currentTime < 1)
  await playing('radio-player')
}
await p.evaluate(() => [1, 2, 0].forEach(i => document.querySelectorAll('.station-card')[i].click()))
await playing('radio-player')
assert.equal(await player.getAttribute('src'), '/audio/flash.mp3')
await p.locator('#radio-volume').press('ArrowRight')
assert.equal(await player.evaluate(el => el.volume),.23)
await click('#radio-play')
assert(await player.evaluate(el => el.paused))
await click('#radio-play')
await playing('radio-player')
await click('#radio-mute-btn')
assert(await player.evaluate(el => el.muted))
await click('#radio-mute-btn')
await click('#radio-close-btn')
await playing('radio-player')
await p.setViewportSize({width:320,height:780})
await click('#gta-radio-toggle')
await esc()
await click('#mode-toggle-btn')
assert(await player.evaluate(el => el.paused))
await p.setViewportSize({width:1440,height:900});await p.goto(base+'/projects');await p.waitForTimeout(400);
console.log('smoke passed')
}

async function main() {
  const browser = await require('playwright-core').chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({viewport:{width:320,height:850}});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => route.request().url().startsWith(base+'/') ? route.continue() : route.abort());
    // Stub every contact request. This suite must never send mail.
    let outcome = 502;
    await page.route('**/api/contact', route => route.request().method() === 'GET'
      ? route.fulfill({json:{available:true}})
      : route.fulfill({status:outcome,json:{ok:outcome===200}}));
    await smoke(page);
    await page.goto(base+'/contact');
    const draft = async () => new URL(await page.getAttribute('#open-contact-mail','href'));
    const initial = await draft();
    assert.equal(initial.protocol,'mailto:');
    assert.equal(initial.pathname,'suryanshxharma@gmail.com');
    assert.equal(initial.searchParams.get('subject'),'Connecting through your portfolio');
    assert.match(initial.searchParams.get('body'),/^Hi Suryansh,[\s\S]*Best,\r\n\[Your name\]$/);
    await page.fill('#contact-name','A & B');
    assert((await draft()).searchParams.get('body').endsWith('A & B'));
    await page.fill('#contact-message','Hello!\nAI & C++ #1? 🪴');
    assert.equal((await draft()).searchParams.get('body'),'Hello!\r\nAI & C++ #1? 🪴');
    await page.fill('#contact-name','Visitor');
    await page.fill('#contact-email','visitor@example.com');
    await page.fill('#contact-message','Sample message');
    await page.click('.btn-submit');
    await page.waitForSelector('#contact-status[data-state=error]');
    assert.equal(await page.inputValue('#contact-message'),'Sample message');
    outcome=200;
    await page.click('.btn-submit');
    await page.waitForSelector('#contact-status[data-state=success]');
    assert.equal(await page.inputValue('#contact-message'),'');
    assert.equal((await draft()).href,initial.href);
    await page.context().grantPermissions(['clipboard-read','clipboard-write']);
    await page.click('#copy-contact-email');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'suryanshxharma@gmail.com');
    await page.route('**/api/contact', route => route.fulfill({json:{available:false}}));
    await page.goto(base+'/contact');
    await page.locator('.btn-submit:has-text("Copy Message")').waitFor();
    assert(!await page.locator('#contact-name').isVisible());
    await page.fill('#contact-message','Offline draft');
    await page.click('.btn-submit');
    assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),'Offline draft');
    console.log('contact controls passed');
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
