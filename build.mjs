// Generate shareable HTML with route-specific metadata for clients that do not run JS.
import {readFileSync,writeFileSync,mkdirSync,cpSync} from 'node:fs';
import {dirname} from 'node:path';
import {runInNewContext} from 'node:vm';
const window = {};
for (const file of ['portfolio-data','pages']) {
  runInNewContext(readFileSync('src/data/'+file+'.js','utf8'),{window});
}
const base = 'https://suryanshxharma.vercel.app';
const template = readFileSync('index.html','utf8');
const escape = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const output = 'dist';
mkdirSync(output,{recursive:true});
for (const file of ['audio','pics','media','src','style.css','script.js','robots.txt','san-andreas-menu-demo-v2.html',
  'google7f7feeef86e51378.html','Suryansh_Sharma_Resume.pdf']) cpSync(file,output+'/'+file,{recursive:true});
for (const [path, page] of Object.entries(window.PORTFOLIO_PAGES)) {
  const url = base+path;
  const image = base+'/media/'+page.image+'.jpg';
  const schema = {'@context':'https://schema.org','@type':page.type,url,headline:page.title,
    description:page.description,image,author:{'@id':base+'/#person'}};
  if (page.repo) schema.about = {'@type':'SoftwareSourceCode',codeRepository:page.repo};
  const meta = {title:page.title, description:page.description, url, image};
  let html = template.replace(/<title>.*?<\/title>/,'<title>'+escape(page.title)+'</title>')
    .replace(/<link rel="canonical"[^>]*>/,'<link rel="canonical" href="'+url+'">')
    .replace(/(<meta (?:name|property)="(?:(?:og|twitter):)?(title|description|image|url)"\s+content=")[^"]*/g,
      (_,prefix,key)=>prefix+escape(meta[key]))
    .replace('property="og:type" content="profile"', 'property="og:type" content="'+(page.type==='TechArticle'?'article':'website')+'"')
    .replace('</head>', '<script id="page-schema" type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>\n</head>');
  const target=output+(path==='/'?'/index.html':'/pages'+path+'.html');
  mkdirSync(dirname(target),{recursive:true});
  writeFileSync(target,html);
}
const paths=[...Object.keys(window.PORTFOLIO_PAGES),window.PORTFOLIO_DATA.owner.resumeUrl];
const sitemap='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
  paths.map(path=>'  <url><loc>'+base+path+'</loc></url>').join('\n')+'\n</urlset>\n';
writeFileSync(output+'/sitemap.xml',sitemap);
console.log('Built '+(paths.length-1)+' HTML routes and the sitemap.');
