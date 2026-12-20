import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { articles, SITE } from '../src/lib/content.mjs';
const dist=resolve('dist');
const files=folder=>readdirSync(folder,{withFileTypes:true}).flatMap(e=>e.isDirectory()?files(join(folder,e.name)):[join(folder,e.name)]);
const list=articles();
const expected=['index.html','about/index.html','site.css','mark.svg','rss.xml','feed.json','sitemap.xml','robots.txt','llms.txt','concepts.json','LICENSE','LICENSE-CODE',...list.flatMap(a=>['index.html','dialogue/index.html','article.md','dialogue.md','metadata.json',...a.meta.media.map(m=>m.path)].map(x=>'articles/'+a.id+'/'+x))];
for(const p of expected) if(!existsSync(join(dist,p))) throw Error('Missing build file: '+p);
for (const page of [{url: SITE+'/'}, ...list]) {
  const html = readFileSync(join(dist, new URL(page.url).pathname, 'index.html'), 'utf8');
  const data = JSON.parse(html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)?.[1] || 'null');
  if (page.id) {
    if (data?.['@type'] !== 'BlogPosting' || data.mainEntityOfPage !== page.url ||
        data.headline !== page.meta.title || data.datePublished !== page.meta.published ||
        data.description !== page.summary) throw Error('Invalid essay metadata in '+page.url);
    if (/href="\.\.\/[a-z0-9-]+\/article\.md"/.test(html)) throw Error('Raw cross-essay link in '+page.url);
  } else if (data?.['@type'] !== 'WebSite' || data.url !== page.url) {
    throw Error('Invalid homepage metadata');
  }
}
let links=0;
for(const file of files(dist).filter(f=>f.endsWith('.html'))){
  const html=readFileSync(file,'utf8');
  if(!html.includes('lang="en"')||!html.includes('rel="canonical"'))throw Error('Missing page metadata: '+file);
  for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
    const url=match[1].replace(/&amp;/g,'&');
    if(/^(https?:|mailto:|tel:|data:|#|\/\/)/i.test(url))continue;
    const p=decodeURIComponent(url.split(/[?#]/)[0]);
    let target=p.startsWith('/')?join(dist,p):resolve(dirname(file),p);
    if(existsSync(target)&&statSync(target).isDirectory())target=join(target,'index.html');
    if(!existsSync(target))throw Error('Broken local link '+url+' in '+file);
    links++;
  }
}
const feed=JSON.parse(readFileSync(join(dist,'feed.json'),'utf8'));
if(feed.items.length!==list.length||feed.items.some(x=>!x.url.startsWith(SITE+'/')))throw Error('Feed mismatch');
console.log('Checked '+expected.length+' expected outputs and '+links+' local links.');
