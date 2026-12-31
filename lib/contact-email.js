// Resend sends this HTML alongside the plain-text version in api/contact.js.
const entities = { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' };
const escape = value => value.replace(/[&<>"']/g, c => entities[c]);

function render({name, email, message, receipt = false}) {
  const sender = escape(name);
  const address = escape(email);
  const link = receipt ? 'https://suryanshxharma.vercel.app/projects' : 'mailto:' + address;
  const body = escape(message).replace(/\r\n?|\n/g, '<br>');
  const date = new Intl.DateTimeFormat('en-IN', {
    timeZone:'Asia/Kolkata', day:'numeric', month:'short', year:'numeric',
    hour:'numeric', minute:'2-digit', hour12:true
  }).format(new Date());
  const mono = "font-family:Consolas,'Courier New',monospace;font-size:12px;line-height:18px";
  const wrap = 'overflow-wrap:anywhere;word-break:break-word;word-wrap:break-word';
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark">
<title>${receipt ? 'Thanks for reaching out' : 'Portfolio inquiry from ' + sender}</title>
<style>
@media only screen and (max-width:480px) {
  .outer {padding:14px 8px!important}
  .panel {padding:22px 18px!important}
  .name {font-size:25px!important;line-height:32px!important}
}
</style>
</head>
<body bgcolor="#05080e" style="margin:0;padding:0;background:#05080e;color:#eef4fc;font-family:Arial,Helvetica,sans-serif">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">${escape(message.replace(/\s+/g,' ').slice(0,140))}</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#05080e" style="table-layout:fixed">
<tr><td class="outer" align="center" style="padding:36px 16px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#0b111b" style="max-width:580px;table-layout:fixed;border:1px solid #273347;border-radius:16px;border-collapse:separate">
<tr><td class="panel" style="padding:22px 32px;border-bottom:1px solid #273347">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>
<td style="font:bold 19px Arial,sans-serif;letter-spacing:-0.7px;color:#f6f9ff"><span style="color:#78ebc3">&lt;</span>Suryansh<span style="color:#78ebc3"> /&gt;</span></td>
<td align="right" style="${mono};letter-spacing:2px;color:#78ebc3"><span style="color:#a5a7ff">●</span> ● <span style="color:#ff85aa">●</span></td>
</tr></table>
</td></tr>
<tr><td class="panel" style="padding:30px 32px 32px;${wrap}">
<div style="${mono};font-weight:bold;letter-spacing:1.6px;color:#78ebc3">${receipt ? 'MESSAGE RECEIVED' : 'NEW INQUIRY'}</div>
<h1 class="name" dir="auto" style="margin:9px 0 4px;font:bold 30px/37px Arial,sans-serif;letter-spacing:-.8px;color:#f6f9ff;${wrap}">${sender}</h1>
${receipt ? '' : `<a href="mailto:${address}" style="font:15px/23px Arial,sans-serif;color:#aec2da;text-decoration:underline;${wrap}">${address}</a>`}
<div dir="auto" style="margin:26px 0;padding:4px 0 4px 18px;border-left:3px solid #78ebc3;font:16px/26px Arial,sans-serif;color:#e2eaf6;${wrap}">${body}</div>
<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>
<td bgcolor="#78ebc3" style="border-radius:8px;mso-padding-alt:13px 22px"><a href="${link}" style="display:inline-block;padding:13px 22px;font:bold 15px/20px Arial,sans-serif;color:#061e1a;text-decoration:none">${receipt ? 'Explore my projects' : 'Reply to sender'} &nbsp;↗</a></td>
</tr></table>
</td></tr>
<tr><td class="panel" style="padding:17px 32px;border-top:1px solid #273347;${mono};color:#a8b8ce">
<a href="https://suryanshxharma.vercel.app/contact" style="color:#a8b8ce;text-decoration:none">Portfolio contact form</a> ${receipt ? '' : `<span style="display:inline-block;white-space:nowrap">· ${date} IST</span>`}
</td></tr>
</table>
</td></tr></table>
</body></html>`;
}

exports.inquiry = ({name, email, message}) => render({name, email, message});

// Fixed copy keeps unverified form input out of mail to a third party.
exports.thankYou = function thankYou() {
  const name = 'Thanks for reaching out!';
  const message = [
    'I’ve received your message through my portfolio. I’ll read it and get back to you as soon as I can.',
    'If you’d like to add anything, just reply to this email.',
    'Best,\nSuryansh Sharma'
  ].join('\n\n');
  return {
    subject: 'Thanks for reaching out to Suryansh Sharma',
    html: render({name, email:'', message, receipt:true}),
    text: name + '\n\n' + message + '\n\nhttps://suryanshxharma.vercel.app/projects'
  };
};
