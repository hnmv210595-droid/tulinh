// Thêm lazy loading, kích thước ảnh (chống CLS) và chú thích cho ảnh trong bài Markdown.
import { existsSync } from 'node:fs';

function walk(node, parent, fn) {
  fn(node, parent);
  if (node.children) for (const c of [...node.children]) walk(c, node, fn);
}

export default function rehypeImages() {
  return (tree) => {
    walk(tree, null, (node, parent) => {
      if (node.type !== 'element') return;
      if (node.tagName === 'img') {
        const p = node.properties || {};
        p.loading = 'lazy';
        p.decoding = 'async';
        const src = String(p.src || '');
        if (src.startsWith('/images/') && !src.includes('/uploads/')) {
          p.width = p.width || 1200;
          p.height = p.height || 675;
          const small = src.replace(/\.webp$/, '-640.webp');
          if (small !== src && existsSync(new URL('../../public' + small, import.meta.url))) {
            p.srcSet = `${small} 640w, ${src} 1200w`;
            p.sizes = '(max-width: 760px) 100vw, 760px';
          }
        }
        node.properties = p;
      }
      // Ảnh nằm riêng một đoạn -> chuyển thành <figure> có chú thích
      if (node.tagName === 'p' && node.children?.length === 1 && node.children[0].tagName === 'img') {
        const img = node.children[0];
        node.tagName = 'figure';
        const alt = img.properties?.alt || '';
        const title = img.properties?.title;
        node.children = [img, { type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: title || alt }] }];
        if (img.properties) delete img.properties.title;
      }
      // Liên kết ngoài mở tab mới, an toàn
      if (node.tagName === 'a') {
        const href = String(node.properties?.href || '');
        if (/^https?:\/\//.test(href)) { node.properties.target = '_blank'; node.properties.rel = 'noopener nofollow'; }
      }
    });
  };
}
