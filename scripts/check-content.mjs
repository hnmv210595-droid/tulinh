// Kiểm tra sau khi build: liên kết nội bộ, ảnh, meta trùng lặp, số từ bài viết.
// Chạy: npm run build && npm run check:content
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const POSTS = new URL('../src/content/posts/', import.meta.url).pathname;
const htmlFiles = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && htmlFiles.push(p); } })(DIST);

let errors = 0;
const titles = new Map(), descs = new Map();
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const page = '/' + file.slice(DIST.length).replace(/index\.html$/, '');
  for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    const url = decodeURI(m[1]);
    const target = join(DIST, url);
    const ok = existsSync(target) && (statSync(target).isFile() || existsSync(join(target, 'index.html')));
    if (!ok) { console.error(`✗ ${page} → liên kết hỏng: ${url}`); errors++; }
  }
  if (page.includes('404') || page.startsWith('/admin')) continue;
  const t = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const d = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!html.includes('<link rel="canonical"')) { console.error(`✗ ${page} thiếu canonical`); errors++; }
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) { console.error(`✗ ${page} không có đúng 1 thẻ H1`); errors++; }
  if (t) titles.set(t, [...(titles.get(t) || []), page]);
  if (d) descs.set(d, [...(descs.get(d) || []), page]);
}
for (const [t, p] of titles) if (p.length > 1) { console.error(`✗ Title trùng: "${t}" ở ${p.join(', ')}`); errors++; }
for (const [d, p] of descs) if (p.length > 1) { console.error(`✗ Description trùng ở ${p.join(', ')}`); errors++; }

console.log('\nSố từ phần thân bài viết (chưa tính FAQ, CTA):');
for (const f of readdirSync(POSTS).filter((f) => f.endsWith('.md'))) {
  const body = readFileSync(join(POSTS, f), 'utf8').split(/^---$/m).slice(2).join('---');
  const words = body.replace(/[#*|>\-!\[\]()`]/g, ' ').split(/\s+/).filter(Boolean).length;
  const imgs = (body.match(/!\[/g) || []).length;
  console.log(`  ${words < 700 ? '⚠' : '✓'} ${f}: ${words} từ, ${imgs + 1} ảnh`);
}
console.log(`\n${htmlFiles.length} trang HTML, ${errors} lỗi.`);
process.exit(errors ? 1 : 0);
