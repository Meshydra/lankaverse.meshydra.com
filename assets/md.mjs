// Small Markdown renderer, used by the server for posts and by the write page for the live preview.
// Covers what a devlog needs: headings, paragraphs, bold/italic/code, links, images (a picture on its own
// line becomes a figure, its title becomes the caption), lists, quotes, code blocks, rules and YouTube links.
// Raw HTML is never passed through.

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function safeUrl(u) {
  u = String(u || '').trim();
  if (/^(https?:\/\/|\/|#|mailto:)/i.test(u)) return u;
  return '#';
}

function inline(text) {
  const codes = [];
  let s = String(text).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = esc(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g,
    (_, alt, src) => `<img src="${esc(safeUrl(src.replace(/&amp;/g, '&')))}" alt="${alt}" loading="lazy">`);
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const url = safeUrl(href.replace(/&amp;/g, '&'));
    const ext = /^https?:/i.test(url) ? ' rel="noopener" target="_blank"' : '';
    return `<a href="${esc(url)}"${ext}>${label}</a>`;
  });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/(^|[^_\w])_([^_\n]+)_(?!\w)/g, '$1<em>$2</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  return s;
}

function youtubeId(line) {
  const m = line.match(/^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})\S*$/);
  return m ? m[1] : null;
}

// A picture is a button that opens the pop-up viewer (web/site.js); there is no plain link to the file.
function zoom(full, shown, alt, cap) {
  return `<button type="button" class="zoom" data-full="${esc(full)}" data-cap="${esc(cap || alt || '')}" aria-label="Open picture${alt ? ': ' + esc(alt) : ''}"><img src="${esc(shown)}" alt="${esc(alt)}" loading="lazy" draggable="false"></button>`;
}

const FIG = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/;

export function render(md) {
  const lines = String(md || '').replace(/\r\n?/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (!t) { i++; continue; }
    if (t.startsWith('```')) {
      const buf = []; i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) buf.push(lines[i++]);
      i++;
      out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    const h = t.match(/^(#{1,4})\s+(.*)$/);
    if (h) { const n = Math.min(h[1].length + 1, 4); out.push(`<h${n}>${inline(h[2])}</h${n}>`); i++; continue; }
    if (/^(-{3,}|\*{3,})$/.test(t)) { out.push('<hr>'); i++; continue; }
    if (FIG.test(t)) {
      // One picture = a wide figure. Pictures on lines straight after each other = a grid of small
      // ones (the "-t" thumbnail; the server falls back to the full picture when there is none).
      const figs = [];
      while (i < lines.length && FIG.test(lines[i].trim())) figs.push(lines[i++].trim().match(FIG));
      if (figs.length === 1) {
        const [, alt, src, cap = ''] = figs[0];
        out.push(`<figure>${zoom(safeUrl(src), safeUrl(src), alt || cap, cap)}${cap ? `<figcaption>${inline(cap)}</figcaption>` : ''}</figure>`);
      } else {
        out.push(`<div class="shots">${figs.map(([, alt, src, cap = '']) => {
          const full = safeUrl(src);
          const thumb = /^\/media\/[^/]+\.webp$/.test(full) && !/-t\.webp$/.test(full) ? full.replace(/\.webp$/, '-t.webp') : full;
          return `<figure>${zoom(full, thumb, alt || cap, cap)}${cap ? `<figcaption>${inline(cap)}</figcaption>` : ''}</figure>`;
        }).join('')}</div>`);
      }
      continue;
    }
    const yt = youtubeId(t);
    if (yt) {
      out.push(`<div class="video"><a href="https://www.youtube.com/watch?v=${esc(yt)}" rel="noopener" target="_blank"><img src="https://i.ytimg.com/vi/${esc(yt)}/hqdefault.jpg" alt="Video on YouTube" loading="lazy"><span>Watch on YouTube</span></a></div>`);
      i++; continue;
    }
    if (t.startsWith('>')) {
      const buf = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) buf.push(lines[i++].trim().replace(/^>\s?/, ''));
      out.push(`<blockquote>${render(buf.join('\n'))}</blockquote>`);
      continue;
    }
    if (/^([-*]|\d+\.)\s+/.test(t)) {
      const ordered = /^\d+\./.test(t);
      const items = [];
      while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) {
        let item = lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, '');
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*([-*]|\d+\.)\s+/.test(lines[i])) item += ' ' + lines[i++].trim();
        items.push(`<li>${inline(item)}</li>`);
      }
      out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`);
      continue;
    }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|([-*]|\d+\.)\s+|!\[[^\]]*\]\([^)]*\)$)/.test(lines[i].trim())) buf.push(lines[i++].trim());
    if (!buf.length) { buf.push(lines[i++].trim()); }
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

// First picture in a post (used when no cover is set) and every picture (for the gallery).
export function images(md) {
  const list = [];
  const re = /!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)/g;
  let m;
  while ((m = re.exec(String(md || '')))) list.push({ alt: m[1], src: m[2], caption: m[3] || m[1] || '' });
  return list;
}

export function plain(md, max = 200) {
  const s = String(md || '').replace(/```[\s\S]*?```/g, '').replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[#>*_`-]/g, '').replace(/\s+/g, ' ').trim();
  return s.length > max ? s.slice(0, max).replace(/\s+\S*$/, '') + '…' : s;
}
