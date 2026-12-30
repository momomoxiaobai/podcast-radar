#!/usr/bin/env node
// Zero-dependency static builder for Podcast Radar (Open Artifacts 4-Tab GitHub Pages Reader).
// Compiles episodes/<slug>/{meta.json, digest.md, transcript.md, verbatim.md, glossary.md, assets/*} -> dist/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const EPISODES_DIR = path.join(ROOT, 'episodes');
const WEB_DIR = path.join(ROOT, 'web');
const DIST_DIR = path.join(ROOT, 'dist');

function escHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slugifyHeading(text, level, idx, h2Idx, used) {
  // Check explicit {#custom-id} suffix if provided
  const m = text.match(/\{#([a-zA-Z0-9_-]+)\}\s*$/);
  if (m) {
    used.add(m[1]);
    return { id: m[1], clean: text.replace(/\{#([a-zA-Z0-9_-]+)\}\s*$/, '').trim() };
  }
  const clean = text.replace(/<a\s+id=["']([^"']+)["'][^>]*>\s*<\/a>/gi, '').trim();
  const inlineAnchor = text.match(/<a\s+id=["']([^"']+)["'][^>]*>/i);
  if (inlineAnchor) {
    used.add(inlineAnchor[1]);
    return { id: inlineAnchor[1], clean };
  }
  let base = level === 2 ? `ch-${h2Idx}` : `sec-${idx}`;
  const cnMap = { '一': 1, '二': 2, '三': 3, '四': 4, '五': 5, '六': 6, '七': 7, '八': 8, '九': 9, '十': 10 };
  if (level === 2) {
    const ch = clean.match(/^第([一二三四五六七八九十\d]+)章/) || clean.match(/^([一二三四五六七八九十\d]+)[、.．\s]/);
    if (ch) base = `ch-${cnMap[ch[1]] || ch[1]}`;
  }
  let id = base;
  let k = 2;
  while (used.has(id)) {
    id = `${base}-${k++}`;
  }
  used.add(id);
  return { id, clean };
}

function rewriteAssetUrl(url, epId, assetErrors) {
  if (/^(https?:|data:|#|mailto:)/i.test(url)) return url;
  const normalized = url.replace(/^\.\//, '');
  const diskPath = path.join(EPISODES_DIR, epId, normalized);
  if (!fs.existsSync(diskPath)) {
    assetErrors.push(`Missing asset in ${epId}: ${url}`);
  }
  return `./episodes/${epId}/${normalized}`;
}

function renderInline(raw, ctx) {
  let s = raw;
  const codeSpans = [];
  s = s.replace(/`([^`\n]+)`/g, (_, code) => {
    const tok = `\u0000CODE${codeSpans.length}\u0000`;
    codeSpans.push(`<code>${escHtml(code)}</code>`);
    return tok;
  });

  // Escape HTML first (except preserved placeholders)
  s = escHtml(s);
  // Allow explicit <br> / <br/> line breaks inside Markdown tables & prose (code spans are already shielded)
  s = s.replace(/&lt;br\s*\/?&gt;/gi, '<br>');

  // Open Artifacts cross-tab mention pills: [[tab:transcript|精编文稿]]
  s = s.replace(/\[\[tab:([a-z]+)\|([^\]]+)\]\]/g, (_, tabId, label) => {
    const icon = tabId === 'digest' ? '✨' : tabId === 'glossary' ? '📋' : tabId === 'verbatim' ? '📜' : '📄';
    return `<button type="button" class="tab-mention" data-tab="${tabId}">${icon} ${label}</button>`;
  });

  // Inline images ![alt](src)
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) => {
    const fixed = rewriteAssetUrl(src, ctx.epId, ctx.assetErrors);
    return `<img src="${fixed}" alt="${alt}" loading="lazy">`;
  });

  // Links [label](url) — detect YouTube timestamp links &t=123s
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const unescHref = href.replace(/&amp;/g, '&');
    const ytMatch = unescHref.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11}).*?[?&]t=(\d+)s?/);
    if (ytMatch) {
      return `<a class="ts-link" href="${href}" data-yt-id="${ytMatch[1]}" data-yt-sec="${ytMatch[2]}" target="_blank" rel="noopener">${label}</a>`;
    }
    if (unescHref.startsWith('#')) {
      return `<a href="${href}">${label}</a>`;
    }
    return `<a href="${href}" target="_blank" rel="noopener">${label}</a>`;
  });

  // Footnote references [^id]
  s = s.replace(/\[\^([a-zA-Z0-9_-]+)\]/g, (_, fnId) => {
    if (!ctx.fnOrder.includes(fnId)) ctx.fnOrder.push(fnId);
    const num = ctx.fnOrder.indexOf(fnId) + 1;
    return `<sup class="fn-ref" id="fnref-${ctx.tabId}-${fnId}"><a href="#fn-${ctx.tabId}-${fnId}">[${num}]</a></sup>`;
  });

  // Bold & Italic
  s = s.replace(/\*\*([^*\n]+?)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');

  // Restore inline code spans
  s = s.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codeSpans[Number(i)]);
  return s;
}

function parseMarkdown(md, epId, tabId, assetErrors) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const fnDefs = new Map();
  const bodyLines = [];

  // Extract footnote definitions [^id]: text
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^\[\^([a-zA-Z0-9_-]+)\]:\s*(.+)$/);
    if (m) {
      let text = m[2];
      while (i + 1 < lines.length && /^\s{2,}\S/.test(lines[i + 1])) {
        i++;
        text += ' ' + lines[i].trim();
      }
      fnDefs.set(m[1], text.trim());
    } else {
      bodyLines.push(lines[i]);
    }
  }

  const ctx = { epId, tabId, assetErrors, fnOrder: [] };
  const outline = [];
  const usedIds = new Set();
  const out = [];
  let hCounter = 0;
  let h2Counter = 0;
  let i = 0;
  let firstBlockquote = true;

  function isBlockStart(line) {
    if (!line.trim()) return true;
    if (/^(#{1,4})\s+/.test(line)) return true;
    if (/^```/.test(line.trim())) return true;
    if (/^<figure\b/i.test(line.trim())) return true;
    if (/^>\s?/.test(line)) return true;
    if (/^[-*_]{3,}\s*$/.test(line.trim())) return true;
    if (/^\s*[-*+]\s+/.test(line)) return true;
    if (/^\s*\d+\.\s+/.test(line)) return true;
    if (/^\|.*\|/.test(line.trim())) return true;
    if (/^!\[[^\]]*\]\([^)]+\)\s*$/.test(line.trim())) return true;
    return false;
  }

  while (i < bodyLines.length) {
    const line = bodyLines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Fenced code block (skip ```toc blocks gracefully since sidebar renders live TOC)
    if (trimmed.startsWith('```')) {
      const lang = trimmed.slice(3).trim().toLowerCase();
      i++;
      const codeLines = [];
      while (i < bodyLines.length && !bodyLines[i].trim().startsWith('```')) {
        codeLines.push(bodyLines[i]);
        i++;
      }
      i++; // skip closing ```
      if (lang === 'toc') continue;
      out.push(`<pre><code class="lang-${escHtml(lang)}">${escHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }

    // <figure> ... </figure>
    if (/^<figure\b/i.test(trimmed)) {
      const figLines = [];
      while (i < bodyLines.length) {
        figLines.push(bodyLines[i]);
        if (/<\/figure>/i.test(bodyLines[i])) {
          i++;
          break;
        }
        i++;
      }
      const block = figLines.join('\n');
      const imgMd = block.match(/!\[([^\]]*)\]\(([^)\s]+)\)/);
      const imgHtml = block.match(/<img[^>]+src=["']([^"']+)["'][^>]*>/i);
      const capMatch = block.match(/<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i);
      let imgTag = '';
      if (imgMd) {
        const fixed = rewriteAssetUrl(imgMd[2], epId, assetErrors);
        imgTag = `<img src="${fixed}" alt="${escHtml(imgMd[1])}" loading="lazy">`;
      } else if (imgHtml) {
        const fixed = rewriteAssetUrl(imgHtml[1], epId, assetErrors);
        const altM = imgHtml[0].match(/alt=["']([^"']*)["']/i);
        imgTag = `<img src="${fixed}" alt="${escHtml(altM ? altM[1] : '')}" loading="lazy">`;
      }
      const rawCap = capMatch
        ? capMatch[1]
            .trim()
            .replace(/<\/?strong>/gi, '**')
            .replace(/<\/?em>/gi, '*')
        : '';
      const capHtml = rawCap ? `<figcaption>${renderInline(rawCap, ctx)}</figcaption>` : '';
      out.push(`<figure>${imgTag}${capHtml}</figure>`);
      continue;
    }

    // Standalone image line ![alt](src)
    const soloImg = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
    if (soloImg) {
      const src = soloImg[2];
      // Skip YouTube bare embeds in markdown (handled by interactive top player)
      if (/youtube\.com\/watch\?v=|youtu\.be\//i.test(src)) {
        i++;
        continue;
      }
      const fixed = rewriteAssetUrl(src, epId, assetErrors);
      out.push(`<figure><img src="${fixed}" alt="${escHtml(soloImg[1])}" loading="lazy"></figure>`);
      i++;
      continue;
    }

    // Skip bare <a id="..."></a> anchor lines (apply id to next heading or emit span)
    const bareAnchor = trimmed.match(/^<a\s+(?:id|name)=["']([^"']+)["'][^>]*>\s*<\/a>$/i);
    if (bareAnchor) {
      out.push(`<span id="${escHtml(bareAnchor[1])}"></span>`);
      i++;
      continue;
    }

    // Headings # .. ####
    const hMatch = line.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      hCounter++;
      if (level === 2) h2Counter++;
      const { id, clean } = slugifyHeading(hMatch[2], level, hCounter, h2Counter, usedIds);
      if (level <= 3) {
        outline.push({ level, id, text: clean.replace(/\*\*/g, '').replace(/`/g, '') });
      }
      out.push(`<h${level} id="${id}">${renderInline(clean, ctx)}</h${level}>`);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}\s*$/.test(trimmed)) {
      out.push('<hr>');
      i++;
      continue;
    }

    // Blockquote >
    if (/^>\s?/.test(line)) {
      const qLines = [];
      while (i < bodyLines.length && /^>\s?/.test(bodyLines[i])) {
        qLines.push(bodyLines[i].replace(/^>\s?/, ''));
        i++;
      }
      // Bilingual translation pairing in verbatim.md: `> **译**：...` immediately after an English <p>
      const joinedRaw = qLines.map((x) => x.trim()).filter(Boolean).join(' ');
      const biMatch = tabId === 'verbatim' && joinedRaw.match(/^(?:\*\*译\*\*|译)[：:]\s*([\s\S]+)$/);
      if (biMatch && out.length && out[out.length - 1].startsWith('<p>') && out[out.length - 1].endsWith('</p>')) {
        const prevP = out.pop();
        let enInner = prevP.slice(3, -4);
        let metaHtml = '';
        const prefixRe = /^((?:<strong>[^<]+<\/strong>\s*)?(?:<a class="ts-link"[^>]*>[^<]+<\/a>(?:\s*[：:])?\s*))/;
        const pm = enInner.match(prefixRe);
        if (pm && pm[1].trim()) {
          metaHtml = `<div class="bi-meta">${pm[1].trim()}</div>`;
          enInner = enInner.slice(pm[1].length).trim();
        }
        const zhHtml = renderInline(biMatch[1].trim(), ctx);
        out.push(`<div class="bi-pair">${metaHtml}<p class="bi-en">${enInner}</p><p class="bi-zh">${zhHtml}</p></div>`);
        continue;
      }
      const paras = [];
      let cur = [];
      for (const ql of qLines) {
        if (!ql.trim()) {
          if (cur.length) {
            paras.push(cur.join(' '));
            cur = [];
          }
        } else {
          // Split metadata lines starting with bold field labels onto their own paragraph
          if (firstBlockquote && /^\*\*(原视频|原文|节目|来源|嘉宾|演讲嘉宾|作者|对话|阅读说明|导读说明|章节直达|发布|时长)/.test(ql.trim()) && cur.length) {
            paras.push(cur.join(' '));
            cur = [ql.trim()];
          } else {
            cur.push(ql.trim());
          }
        }
      }
      if (cur.length) paras.push(cur.join(' '));
      const joined = paras.join('\n');
      const isMeta = firstBlockquote && /\*\*(原视频|原文|节目|来源|嘉宾|演讲嘉宾|作者|对话|阅读说明|导读说明|章节直达)/.test(joined);
      firstBlockquote = false;
      const cls = isMeta ? ' class="meta-card"' : '';
      out.push(`<blockquote${cls}>${paras.map((p) => `<p>${renderInline(p, ctx)}</p>`).join('')}</blockquote>`);
      continue;
    }

    // Pipe table
    if (/^\|.*\|/.test(trimmed) && i + 1 < bodyLines.length && /^\|[\s:|-]+\|/.test(bodyLines[i + 1].trim())) {
      const splitRow = (r) =>
        r
          .trim()
          .replace(/^\|/, '')
          .replace(/\|$/, '')
          .split('|')
          .map((c) => c.trim());
      const headers = splitRow(bodyLines[i]);
      i += 2; // skip header & separator
      const rows = [];
      while (i < bodyLines.length && /^\|.*\|/.test(bodyLines[i].trim())) {
        rows.push(splitRow(bodyLines[i]));
        i++;
      }
      const thead = `<thead><tr>${headers.map((h) => `<th>${renderInline(h, ctx)}</th>`).join('')}</tr></thead>`;
      const tbody = `<tbody>${rows
        .map((r) => `<tr>${headers.map((_, ci) => `<td>${renderInline(r[ci] || '', ctx)}</td>`).join('')}</tr>`)
        .join('')}</tbody>`;
      out.push(`<div class="table-wrap"><table>${thead}${tbody}</table></div>`);
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < bodyLines.length && /^\s*[-*+]\s+/.test(bodyLines[i])) {
        let itemText = bodyLines[i].replace(/^\s*[-*+]\s+/, '').trim();
        i++;
        while (i < bodyLines.length && /^\s{2,}\S/.test(bodyLines[i]) && !/^\s*[-*+]\s+/.test(bodyLines[i])) {
          itemText += ' ' + bodyLines[i].trim();
          i++;
        }
        items.push(`<li>${renderInline(itemText, ctx)}</li>`);
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < bodyLines.length && /^\s*\d+\.\s+/.test(bodyLines[i])) {
        let itemText = bodyLines[i].replace(/^\s*\d+\.\s+/, '').trim();
        i++;
        while (i < bodyLines.length && /^\s{2,}\S/.test(bodyLines[i]) && !/^\s*\d+\.\s+/.test(bodyLines[i])) {
          itemText += ' ' + bodyLines[i].trim();
          i++;
        }
        items.push(`<li>${renderInline(itemText, ctx)}</li>`);
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const pLines = [trimmed];
    i++;
    while (i < bodyLines.length && !isBlockStart(bodyLines[i])) {
      pLines.push(bodyLines[i].trim());
      i++;
    }
    out.push(`<p>${renderInline(pLines.join(' '), ctx)}</p>`);
  }

  // Render footnotes section if any definitions exist
  const orderedIds = [...ctx.fnOrder];
  for (const k of fnDefs.keys()) {
    if (!orderedIds.includes(k)) orderedIds.push(k);
  }
  const renderedFns = orderedIds
    .filter((id) => fnDefs.has(id))
    .map((id) => {
      const def = fnDefs.get(id);
      return `<li id="fn-${tabId}-${id}">${renderInline(def, ctx)} <a class="fn-back" href="#fnref-${tabId}-${id}" title="返回正文">↩</a></li>`;
    });
  if (renderedFns.length) {
    out.push(`<section class="footnotes"><ol>${renderedFns.join('')}</ol></section>`);
  }

  return { html: out.join('\n'), outline };
}

function copyDirRecursive(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

function countContentChars(md) {
  const plain = md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[\[tab:[a-z]+\|([^\]]+)\]\]/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~|\-]/g, ' ');
  const cjk = (plain.match(/[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/g) || []).length;
  const words = (plain.match(/[A-Za-z0-9]+/g) || []).length;
  return cjk + words;
}

function main() {
  fs.rmSync(DIST_DIR, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST_DIR, 'data'), { recursive: true });

  const folders = fs
    .readdirSync(EPISODES_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(EPISODES_DIR, d.name, 'meta.json')))
    .map((d) => d.name)
    .sort();

  const index = [];
  const assetErrors = [];

  for (const folder of folders) {
    const epDir = path.join(EPISODES_DIR, folder);
    const meta = JSON.parse(fs.readFileSync(path.join(epDir, 'meta.json'), 'utf8'));
    const digestMd = fs.readFileSync(path.join(epDir, 'digest.md'), 'utf8');
    const transcriptMd = fs.readFileSync(path.join(epDir, 'transcript.md'), 'utf8');
    const glossaryMd = fs.readFileSync(path.join(epDir, 'glossary.md'), 'utf8');
    const verbatimPath = path.join(epDir, 'verbatim.md');
    const hasVerbatim = fs.existsSync(verbatimPath);
    const verbatimMd = hasVerbatim ? fs.readFileSync(verbatimPath, 'utf8') : '';

    // Ensure updatedAt (upload/record date) and top-level section ('ai' | 'life') are always populated
    if (!meta.updatedAt) {
      meta.updatedAt = '2026-12-29';
    }
    if (!meta.section) {
      meta.section = meta.category === 'human-future' ? 'life' : 'ai';
    }

    // Compute accurate char & asset counts
    const assetsDir = path.join(epDir, 'assets');
    const assetFiles = fs.existsSync(assetsDir) ? fs.readdirSync(assetsDir) : [];
    const svgCount = assetFiles.filter((f) => f.endsWith('.svg') && f.startsWith('fig-')).length;
    const verbatimOrigOnly = hasVerbatim
      ? verbatimMd.replace(/^>\s*(?:\*\*译\*\*|译)[：:].*$/gm, '')
      : '';
    const hasBilingual = hasVerbatim && /^>\s*(?:\*\*译\*\*|译)[：:]/m.test(verbatimMd);
    meta.stats = {
      digestChars: countContentChars(digestMd),
      transcriptChars: countContentChars(transcriptMd),
      glossaryChars: countContentChars(glossaryMd),
      verbatimChars: hasVerbatim ? countContentChars(verbatimOrigOnly) : 0,
      hasVerbatim,
      hasBilingual,
      svgCount: svgCount || assetFiles.filter((f) => f.endsWith('.svg')).length,
      figureCount: assetFiles.filter((f) => /\.(svg|png|jpe?g|webp)$/i.test(f)).length,
    };

    // Validate cover exists
    if (meta.cover && !fs.existsSync(path.join(epDir, meta.cover))) {
      assetErrors.push(`Missing cover in ${folder}: ${meta.cover}`);
    }

    const digest = parseMarkdown(digestMd, folder, 'digest', assetErrors);
    const transcript = parseMarkdown(transcriptMd, folder, 'transcript', assetErrors);
    const glossary = parseMarkdown(glossaryMd, folder, 'glossary', assetErrors);
    const verbatim = hasVerbatim ? parseMarkdown(verbatimMd, folder, 'verbatim', assetErrors) : null;

    // Validate internal #anchor links inside each tab
    for (const [tabName, tabObj] of [['digest', digest], ['transcript', transcript], ['glossary', glossary]]) {
      const ids = new Set([...tabObj.html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
      for (const m of tabObj.html.matchAll(/href="#([^"/][^"]*)"/g)) {
        if (!ids.has(m[1])) {
          assetErrors.push(`Broken internal anchor in ${folder}/${tabName}.md: #${m[1]}`);
        }
      }
    }

    // Copy episode assets into dist/episodes/<folder>/assets
    copyDirRecursive(assetsDir, path.join(DIST_DIR, 'episodes', folder, 'assets'));

    // Write episode JSON payload (lightweight) + separate lazy-loaded verbatim payload
    fs.writeFileSync(
      path.join(DIST_DIR, 'data', `${folder}.json`),
      JSON.stringify({
        meta,
        verbatimOutline: verbatim ? verbatim.outline : [],
        tabs: { digest, transcript, glossary },
      })
    );
    if (verbatim) {
      fs.writeFileSync(
        path.join(DIST_DIR, 'data', `${folder}-verbatim.json`),
        JSON.stringify(verbatim)
      );
    }

    index.push(meta);
    console.log(
      `[BUILD] #${meta.number} ${meta.date} ${folder.padEnd(36)} | d=${meta.stats.digestChars} | f=${meta.stats.transcriptChars} | v=${meta.stats.verbatimChars}`
    );
  }

  // Sort library index strictly reverse-chronological by publish date (newest first; numeric number tie-breaker for #100+)
  index.sort((a, b) => (b.date || '').localeCompare(a.date || '') || (Number(b.number) || 0) - (Number(a.number) || 0));

  // Write index.html, styles.css, app.js, .nojekyll
  const tpl = fs.readFileSync(path.join(WEB_DIR, 'template.html'), 'utf8');
  const safeJson = JSON.stringify(index).replace(/</g, '\\u003c');
  fs.writeFileSync(path.join(DIST_DIR, 'index.html'), tpl.replace('__EPISODES_INDEX__', safeJson));
  fs.copyFileSync(path.join(WEB_DIR, 'styles.css'), path.join(DIST_DIR, 'styles.css'));
  fs.copyFileSync(path.join(WEB_DIR, 'app.js'), path.join(DIST_DIR, 'app.js'));
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '');

  console.log(`\nBuilt ${index.length} episodes into ${DIST_DIR}`);
  if (assetErrors.length) {
    console.error('\nASSET VALIDATION ERRORS:\n  - ' + assetErrors.join('\n  - '));
    process.exit(1);
  }
}

main();
