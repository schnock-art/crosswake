import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { resolve, join } from 'node:path';
import MarkdownIt from 'markdown-it';

export const SITE = 'https://schnock.org';
export const DESCRIPTION = 'A written podcast exploring intelligence, science, philosophy and possible futures of civilisation.';
export const root = process.cwd();
export const markdown = new MarkdownIt({ html: true, linkify: false });
const read = p => readFileSync(p, 'utf8');
export function articles() {
  const list = [];
  for (const dir of readdirSync(join(root, 'articles'), { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const folder = join(root, 'articles', dir.name);
    if (!existsSync(join(folder, 'metadata.json'))) continue;
    const meta = JSON.parse(read(join(folder, 'metadata.json')));
    if (meta.status !== 'published') continue;
    if (!meta.provenance?.final_editorial_approval || !/^\d{4}-\d{2}-\d{2}$/.test(meta.published) || Number.isNaN(Date.parse(meta.published))) throw Error('Published article missing approval/date: ' + dir.name);
    if (meta.id !== dir.name || !/^[a-z0-9-]+$/.test(meta.id)) throw Error('Invalid article ID: ' + dir.name);
    const source = read(join(folder, 'article.md'));
    const dialogue = read(join(folder, 'dialogue.md'));
    const hero = meta.media?.find(x => x.type === 'hero');
    for (const media of meta.media ?? []) {
      if (!/^media\/[a-zA-Z0-9_.-]+$/.test(media.path) || !existsSync(join(folder, media.path)) || !media.alt) throw Error('Invalid media in ' + meta.id);
    }
    const [title, ...subtitle] = meta.title.split(': ');
    const body = source.replace(/^# [^\n]+\n+/, '').replace(/^\*Crosswake ·[^\n]+\*\n+/, '').replace(/^\*Developed from an anonymous human–AI dialogue\.\*\n+/, '');
    const summary = meta.summary || meta.propositions?.[0]?.text || DESCRIPTION;
    list.push({ meta, id: meta.id, title, subtitle: subtitle.join(': '), folder, source, dialogue, body, summary, hero, url: SITE + '/articles/' + meta.id + '/' });
  }
  return list.sort((a,b) => b.meta.published.localeCompare(a.meta.published) || b.id.localeCompare(a.id));
}
export function renderArticle(a) {
  // Reviewed repository Markdown may contain HTML figure markup. Preserve it,
  // including the original display widths and click-through image links.
  const html = markdown.render(a.body.replace(/\[Selected dialogue\]\(dialogue\.md\)/g, '[Selected dialogue](dialogue/)'));
  return html
    .replace(/<a href="\.\.\/([a-z0-9-]+)\/article\.md"/g, '<a href="../$1/"')
    .replace(/<p align="center">\s*(<a href="media\/[^"]+"><img [^>]+><\/a>)\s*<\/p>\s*<p><em>([\s\S]*?)<\/em><\/p>/g,
    (_, image, caption) => '<figure class="article-figure">' + image + '<figcaption>' + caption + '</figcaption></figure>');
}
export function publishedGraph(list) {
  const graph = JSON.parse(read(join(root, 'concepts.json')));
  const ids = new Set(list.map(a => a.id));
  const concepts = new Set(list.flatMap(a => a.meta.concepts ?? []));
  return { ...graph, nodes: graph.nodes.filter(n => concepts.has(n.id)), edges: graph.edges.filter(e => concepts.has(e.source) && concepts.has(e.target)), article_index: graph.article_index.filter(a => ids.has(a.id)) };
}
export const dateLabel = date => new Intl.DateTimeFormat('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z'));
