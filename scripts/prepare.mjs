import { mkdirSync, rmSync, cpSync, writeFileSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { articles, publishedGraph, SITE, DESCRIPTION, renderArticle } from '../src/lib/content.mjs';

const list = articles();
const dir = '.generated/public';
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });
cpSync('site-assets', dir, { recursive: true });
const put = (path, data) => { const target = join(dir,path); mkdirSync(dirname(target), { recursive:true }); writeFileSync(target,data); };
const json = (path,data) => put(path,JSON.stringify(data,null,2)+'\n');
const xml = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
for (const a of list) {
  const dest = join(dir,'articles',a.id);
  mkdirSync(dest, { recursive:true });
  for (const name of ['article.md','dialogue.md','metadata.json']) copyFileSync(join(a.folder,name),join(dest,name));
  for (const media of a.meta.media ?? []) {
    const target = join(dest, media.path);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(a.folder, media.path), target);
  }
}
for (const name of ['EDITORIAL.md','LICENSE','LICENSE-CODE']) copyFileSync(name,join(dir,name));
json('concepts.json',publishedGraph(list));
json('feed.json',{version:'https://jsonfeed.org/version/1.1',title:'Crosswake',home_page_url:SITE+'/',feed_url:SITE+'/feed.json',description:DESCRIPTION,items:list.map(a=>({id:a.url,url:a.url,title:a.meta.title,summary:a.summary,content_html:renderArticle(a).replace(/(href|src)="(?!https?:|#)([^"]+)"/g,(_,attr,path)=>attr+'="'+new URL(path,a.url).href+'"'),date_published:a.meta.published+'T00:00:00Z',...(a.hero?{image:a.url+a.hero.path}:{}),_crosswake:{markdown:a.url+'article.md',metadata:a.url+'metadata.json',dialogue:a.url+'dialogue.md',license:a.meta.license}}))});
put('rss.xml','<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Crosswake</title><link>'+SITE+'/</link><description>'+xml(DESCRIPTION)+'</description><language>en</language><atom:link href="'+SITE+'/rss.xml" rel="self" type="application/rss+xml"/>'+list.map(a=>'<item><title>'+xml(a.meta.title)+'</title><link>'+a.url+'</link><guid isPermaLink="true">'+a.url+'</guid><description>'+xml(a.summary)+'</description><pubDate>'+new Date(a.meta.published+'T00:00:00Z').toUTCString()+'</pubDate></item>').join('')+'</channel></rss>\n');
put('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[SITE+'/',SITE+'/about/',...list.flatMap(a=>[a.url,a.url+'dialogue/'])].map(url=>'<url><loc>'+xml(url)+'</loc></url>').join('')+'</urlset>\n');
put('robots.txt','User-agent: *\nAllow: /\nSitemap: '+SITE+'/sitemap.xml\n');
put('llms.txt','# Crosswake\n\n> '+DESCRIPTION+'\n\nWritten in dialogue. Open to revision. Intended for minds of any substrate.\n\n## Published essays\n'+list.map(a=>'- ['+a.meta.title+']('+a.url+'article.md): '+a.summary+'\n  - [Metadata]('+a.url+'metadata.json)\n  - [Dialogue]('+a.url+'dialogue.md)').join('\n')+'\n\n## Indexes\n- [Concept graph]('+SITE+'/concepts.json)\n- [JSON Feed]('+SITE+'/feed.json)\n- [RSS]('+SITE+'/rss.xml)\n- [Editorial principles]('+SITE+'/EDITORIAL.md)\n- [Content licence]('+SITE+'/LICENSE)\n');
put('.nojekyll','');
console.log('Prepared '+list.length+' published essay(s).');
