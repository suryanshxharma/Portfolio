const assert = require('node:assert/strict');
const {chromium} = require('playwright-core');
const base = 'http://127.0.0.1:' + Number(process.env.PORT || 3000);

async function main() {
  const browser = await chromium.launch({channel:'chrome'});
  const errors = [];
  try {
    for (const width of [1440,390]) {
      const p = await browser.newPage({viewport:{width,height:900}});
      p.on('pageerror',e=>errors.push(e.message));
      p.setDefaultTimeout(12000);
      await p.goto(base,{waitUntil:'domcontentloaded'});
      const hud=p.locator('#pro-glyph-hud');
      await p.locator('#pro-3d-canvas').scrollIntoViewIfNeeded();
      for(const stage of ['stem','leaves','bud','opening','bloom']){
        await p.waitForSelector('#pro-glyph-hud[data-stage="'+stage+'"]');
        console.log(width,stage);
      }
      await p.waitForFunction(()=>document.querySelector('#pro-glyph-counter').textContent==='100%');
      assert.match(await hud.innerText(),/glyphs/);
      assert.equal(await p.getAttribute('#pro-glyph-sound','aria-pressed'),'false');
      assert.equal(await p.evaluate(()=>document.body.scrollWidth-innerWidth),0);
      if (process.env.ROSE_SHOTS) await p.screenshot({path:process.env.ROSE_SHOTS+'/hero'+width+'.png'});
      await p.waitForSelector('#pro-glyph-hud[data-stage="scatter"]');
      await p.waitForFunction(()=>parseInt(document.querySelector('#pro-glyph-counter').textContent)<60);
      await p.waitForSelector('#pro-glyph-hud[data-stage="stem"]');
      console.log(width,'automatic restart');
      await p.waitForSelector('#pro-glyph-hud[data-stage="leaves"]');
      await p.click('#pro-glyph-replay');
      await p.waitForSelector('#pro-glyph-hud[data-stage="stem"]');
      await p.emulateMedia({reducedMotion:'reduce'});
      await p.waitForSelector('#pro-glyph-hud[data-stage="bloom"]');
      assert(await p.locator('#pro-glyph-replay').isHidden());
      await p.evaluate(()=>window.scrollTo({top:document.body.scrollHeight,behavior:'instant'}));
      await p.waitForFunction(()=>!pro3DState.active);
      await p.close();
    }
    const p=await browser.newPage();
    await p.addInitScript(()=>{
      const get=HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext=function(type,...args){
        return type==='webgl'?null:get.call(this,type,...args);
      };
    });
    await p.goto(base);
    await p.waitForSelector('#pro-3d-canvas.rose-still');
    assert((await p.request.get(base+'/media/rose.webp')).ok());
    assert.deepEqual(errors,[]);
    console.log('Rose checks passed');
  } finally { await browser.close(); }
}
main().catch(e=>{console.error(e);process.exitCode=1});
