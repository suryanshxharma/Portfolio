// Server-only Vercel function. Visitors cannot choose the sender or recipient.
const contactEmail = require('../lib/contact-email.js');
const inbox = 'suryanshxharma@gmail.com';
const attempts = new Map();

function limited(ip) {
  const now = Date.now();
  let entry = attempts.get(ip);
  if (!entry || entry.until <= now) {
    if (attempts.size >= 5000) {
      for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
      if (attempts.size >= 5000) return true;
    }
    entry = { count: 0, until: now + 60000 };
    attempts.set(ip, entry);
  }
  return ++entry.count > 4;
}

module.exports = async function contact(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const fail = status => res.status(status).json({ok:false});
  const key = process.env.RESEND_API_KEY;
  if (req.method === 'GET') return res.status(200).json({available: Boolean(key)});
  if (req.method !== 'POST') {
    res.setHeader('Allow','GET, POST');
    return fail(405);
  }
  if (req.headers['sec-fetch-site'] === 'cross-site') return fail(403);
  if (!/^application\/json(?:;|$)/i.test(req.headers['content-type'] || '')) return fail(415);
  if (Number(req.headers['content-length']) > 32768) return fail(413);
  let data;
  try { data = req.body; } catch { return fail(400); }
  if (!data || data.website_url || !['name','email','message'].every(k=>typeof data[k]==='string')) return fail(400);
  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();
  if (!name || name.length > 100 || /[\x00-\x1f\x7f]/.test(name) ||
      !message || message.length > 4000 || email.length > 254 ||
      !/^[A-Za-z0-9._%+'-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(email)) return fail(400);
  if (!key) return fail(503);
  const ip = req.headers['x-vercel-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  if (limited(ip)) return fail(429);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method:'POST',
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      signal: AbortSignal.timeout(8000),
      body:JSON.stringify({
        from: process.env.RESEND_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [inbox], reply_to: email,
        subject: 'Portfolio inquiry from ' + name,
        html: contactEmail({name, email, message}),
        text: name + ' <' + email + '>\n\n' + message
      })
    });
    if (!response.ok || !(await response.json()).id) return fail(502);
    return res.status(200).json({ok:true});
  } catch { return fail(502); }
};
