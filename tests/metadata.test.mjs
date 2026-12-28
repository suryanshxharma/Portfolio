import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {runInNewContext} from 'node:vm'

const window = {}
for (const module of ['portfolio-data','evidence','pages']) {
  runInNewContext(readFileSync('src/data/'+module+'.js','utf8'), {window})
}
const {PORTFOLIO_DATA:data,PORTFOLIO_PAGES:pages,PORTFOLIO_EVIDENCE:evidence} = window

test('all case studies have evidence and matching demo targets', () => {
  const html = readFileSync('index.html','utf8')
  for (const project of data.projects) {
    const proof = evidence.projects[project.slug]
    assert(proof?.tradeoff && proof.evidence && proof.reproduce,project.slug)
    for (const id of [project.cardId,project.dialogId]) assert(html.includes('id="'+id+'"'),id)
  }
})
test('each page has a preview image and sitemap entry', () => {
  const sitemap = readFileSync('sitemap.xml','utf8')
  for (const [path,page] of Object.entries(pages)) {
    assert(page.title && page.description,path)
    assert(existsSync('media/'+page.image+'.jpg'),path)
    assert(sitemap.includes('vercel.app'+path+'</loc>'),path)
  }
  assert.equal(Object.keys(pages).length,11+data.projects.length+data.research.studies.length+data.articles.length)
})
