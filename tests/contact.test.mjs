import test from 'node:test'
import assert from 'node:assert/strict'
import contact from '../api/contact.js'

delete process.env.RESEND_FROM
const body = {name:'Visitor',email:'visitor@example.com',message:'Hello'}
async function call(data=body,method='POST',ip='test'){
  const res = { setHeader(){},status(code){this.code=code;return this},json(data){this.data=data} }
  await contact({body:data,method,headers:{'content-type':'application/json','x-vercel-forwarded-for':ip}},res)
  return res
}
test('contact rejects invalid submissions, missing credentials and spam',async t=>{
  delete process.env.RESEND_API_KEY
  t.mock.method(globalThis,'fetch',()=>assert.fail('Unexpected send'))
  assert.equal((await call()).code,503)
  assert.equal((await call(body,'GET')).data.available,false)
  assert.equal((await call(body,'PUT')).code,405)
  process.env.RESEND_API_KEY='fake'
  for(const invalid of [{name:'x\nBcc: other'},{message:' '},{email:'abc'},{website_url:'spam'},{message:'x'.repeat(4001)}]){
    assert.equal((await call({...body,...invalid})).code,400)
  }
  assert.equal(fetch.mock.callCount(),0)
})
test('contact sends only to owner and requires provider confirmation',async t=>{
  process.env.RESEND_API_KEY='fake'
  const mock=t.mock.method(globalThis,'fetch',async()=>Response.json({id:'mock-id'}))
  assert.equal((await call({...body,to:'other@example.com'})).data.ok,true)
  const sent=JSON.parse(mock.mock.calls[0].arguments[1].body)
  assert.deepEqual(sent.to,['suryanshxharma@gmail.com'])
  assert.equal(sent.reply_to,body.email)
  mock.mock.mockImplementation(async()=>Response.json({error:true},{status:403}))
  assert.equal((await call()).code,502)
  mock.mock.mockImplementation(async()=>Response.json({}))
  assert.equal((await call()).code,502)
  mock.mock.mockImplementation(async()=>{throw Error()})
  assert.equal((await call()).code,502)
  assert.equal((await call()).code,429)
  assert.equal(mock.mock.callCount(),4)
})

test('inquiry HTML escapes the sender and message and preserves plain text and replies', async t => {
  process.env.RESEND_API_KEY='fake'
  const send = t.mock.method(globalThis,'fetch',async()=>Response.json({id:'sample'}))
  const data = {name:'A & B <Team>',email:'visitor+test@example.com',message:'One\r\nTwo\n<img src=x> & "three"'}
  assert.equal((await call(data,'POST','template')).code,200)
  const sent=JSON.parse(send.mock.calls[0].arguments[1].body)
  assert.equal(sent.reply_to,data.email)
  assert.equal(sent.text,data.name+' <'+data.email+'>\n\n'+data.message)
  assert.ok(sent.html.includes('href="mailto:'+data.email+'"'))
  assert.ok(sent.html.includes('A &amp; B &lt;Team&gt;'))
  assert.ok(sent.html.includes('One<br>Two<br>&lt;img src=x&gt; &amp; &quot;three&quot;'))
  assert.doesNotMatch(sent.html, /<img|<Team>/i)
})

test('verified sender confirms only accepted inquiries with fixed branded copy', async t => {
  process.env.RESEND_API_KEY='fake'
  process.env.RESEND_FROM='Suryansh <hello@example.com>'
  t.after(()=>{delete process.env.RESEND_FROM})
  const send=t.mock.method(globalThis,'fetch',async()=>Response.json({id:'accepted'}))
  const submission={...body,name:'Untrusted Name',message:'Untrusted message'}
  assert.equal((await call(submission,'POST','verified')).code,200)
  assert.equal(send.mock.callCount(),2)
  const {headers,body:payload}=send.mock.calls[1].arguments[1]
  const receipt=JSON.parse(payload)
  assert.deepEqual(receipt.to,[body.email])
  assert.equal(receipt.reply_to,'suryanshxharma@gmail.com')
  assert.match(receipt.html,/MESSAGE RECEIVED/)
  assert.match(receipt.text,/Thanks for reaching out/)
  assert.doesNotMatch(payload,/Untrusted/)
  assert.ok(headers['Idempotency-Key'].startsWith('contact-thanks/'))
  send.mock.mockImplementation(async()=>Response.json({}, {status:403}))
  assert.equal((await call(body,'POST','verified')).code,502)
  assert.equal(send.mock.callCount(),3)
  send.mock.mockImplementationOnce(async()=>Response.json({id:'accepted'}))
  t.mock.method(console,'warn',()=>{})
  assert.equal((await call(body,'POST','verified')).code,200)
  assert.equal(send.mock.callCount(),5)
  assert.equal(console.warn.mock.callCount(),1)
})
