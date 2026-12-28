// Local-only static preview with the same route patterns as vercel.json.
import { gzipSync } from 'node:zlib';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { extname } from 'node:path';
const root = new URL('./', import.meta.url);
const built = process.argv.includes('--built');
const config = JSON.parse(readFileSync(new URL('vercel.json',root)));
const routes = config.rewrites.map(({source}) => new RegExp('^' + source.replace(':slug','[^/]+') + '$'));
const types = {'.mp4':'video/mp4','.mp3':'audio/mpeg','.js':'text/javascript','.html':'text/html','.css':'text/css','.pdf':'application/pdf','.xml':'application/xml','.txt':'text/plain','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'};
const port = Number(process.argv[2] || 3000);
createServer((req,res) => {
  try {
    const path = new URL(req.url,'http://localhost').pathname.replace(/\/$/,'');
    const file = !path ? 'index.html' : routes.some(r=>r.test(path))
      ? (built ? 'pages'+path+'.html' : 'index.html') : path.slice(1);
    if (!/^[a-z0-9_/-]+\.[a-z0-9]+$/i.test(file) || !types[extname(file)]) throw Error();
    const bytes = readFileSync(new URL((built ? 'dist/' : '') + file,root));
    const headers = {'Content-Type':types[extname(file)], 'Accept-Ranges':'bytes', 'Cache-Control':'no-store'};
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    if (range) {
      const start = Number(range[1]);
      const end = Math.min(range[2] ? Number(range[2]) : bytes.length - 1, bytes.length - 1);
      if (end < start) return res.writeHead(416, {'Content-Range':'bytes */'+bytes.length}).end();
      headers['Content-Range'] = 'bytes '+start+'-'+end+'/'+bytes.length;
      headers['Content-Length'] = end - start + 1;
      return res.writeHead(206,headers).end(bytes.subarray(start, end+1));
    }
    if (headers['Content-Type'].startsWith('text/') && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
      return res.writeHead(200,{...headers,'Content-Encoding':'gzip','Vary':'Accept-Encoding'}).end(gzipSync(bytes));
    }
    res.writeHead(200,{...headers,'Content-Length':bytes.length}).end(bytes);
  } catch {
    res.writeHead(404).end('Page unavailable');
  }
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
