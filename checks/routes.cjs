const assert = require('node:assert/strict')
const fs = require('node:fs')
const base = 'http://127.0.0.1:' + Number(process.env.PORT || 3000)
async function main() {
  const browser = await require('playwright-core').chromium.launch({channel:'chrome'})
  try {
    const p = await browser.newPage({reducedMotion:'reduce'})
    p.setDefaultTimeout(6000)
    const errors = [], links = new Set()
    p.on('pageerror', e => errors.push(e.message))
    const sitemap = await (await fetch(base+'/sitemap.xml')).text()
    const urls = Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g), m => new URL(m[1]))
    assert(urls.length)
    for (const url of urls) {
      if (url.pathname.endsWith('.pdf')) continue
      const response = await p.goto(base+url.pathname)
      assert.equal(response.status(),200,url.pathname)
      const html = await response.text()
      assert(html.includes('rel="canonical" href="'+url.href+'"'),url.href)
      const image = html.match(/property="og:image" content="([^"]+)"/)[1]
      links.add(new URL(image).pathname)
      const anchors = await p.evaluate(()=>Array.from(document.links)
        .filter(a=>a.origin===location.origin).map(a=>[a.pathname,a.hash,!!document.getElementById(a.hash.slice(1))]))
      for (const [path,hash,found] of anchors) {
        if (hash && !found) errors.push([url.pathname,path,hash])
        links.add(path)
      }
    }
    for (const path of links) assert.equal((await fetch(base+path)).status,200,path)
    await p.goto(base+'/')
    await p.keyboard.press('Tab')
    assert(await p.locator('.skip-link:focus').count())
    await p.keyboard.press('Enter')
    await p.waitForURL('**/#main-content')
    const [download] = await Promise.all([p.waitForEvent('download'),p.click('#btn-download-resume')])
    assert.deepEqual(fs.readFileSync(await download.path()),fs.readFileSync('Suryansh_Sharma_Resume.pdf'))
    assert.deepEqual(errors,[])
    console.log(urls.length,'sitemap entries,',links.size,'internal destinations, skip link and PDF passed')
  } finally { await browser.close() }
}
main().catch(e=>{ console.error(e); process.exitCode=1 })
