(() => {
  const INDEX = JSON.parse(document.getElementById('boot-index').textContent || '[]');
  const cache = new Map();
  const verbatimCache = new Map();

  const AI_CATEGORIES = [
    { id: 'all', label: '全部 AI 赛道' },
    { id: 'foundation', label: '🏗️ 基座模型与 Scaling' },
    { id: 'rl-reasoning', label: '🧠 RL 后训练与推理' },
    { id: 'agents-harness', label: '🤖 Agent 与 Harness' },
    { id: 'infra-systems', label: '⚡ Infra 与算力系统' },
    { id: 'world-models', label: '🌍 世界模型与具身' },
    { id: 'safety-ai4s', label: '🛡️ 安全对齐与 AI4S' },
  ];
  const CATEGORIES = [
    ...AI_CATEGORIES,
    { id: 'human-future', label: '💡 认知与未来启发' },
  ];
  const CAT_LABEL = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));

  const SECTION_META = {
    ai: {
      eyebrow: 'OPEN ARTIFACTS 4-TAB · AI & FRONTIER TECH RADAR (2026)',
      title: 'Podcast Radar · AI 与前沿科技精编库',
      desc: '聚焦 Anthropic、OpenAI、Google DeepMind / Gemini、Thinking Machines、NVIDIA、AMI Labs、DeepSeek、智谱 GLM、Kimi、Qwen、MiniMax、ByteDance Seed 与 Cursor 等一线前沿动态，按发布日期从新到旧排列。每篇提供 <strong>四 Tab 结构（精华摘要 · 精编文稿/全文 · 完整逐字稿/原文 · 人物与术语）</strong>、实景截图 / 原版 Slides 与原创结构化 SVG 信息图。',
      searchPlaceholder: '搜索 AI 标题、嘉宾、机构、模型、术语...',
    },
    life: {
      eyebrow: 'LIFE · WISDOM · INSPIRATION · 非纯科技思考板块',
      title: '生活·人生·启发 · 跨周期认知与思考库',
      desc: '跳出纯技术参数，聚焦普通人的长期成长、职业演进、心理福祉、亲密关系、商业史观与做出伟大工作的方法论。每篇同样配备 <strong>四 Tab 结构（精华摘要 · 精编全文 · 100% 完整逐字稿/原文 · 人物与术语）</strong> 与原创结构化信息图。',
      searchPlaceholder: '搜索人生、职场、心理、作者、关键词...',
    },
  };

  function getEpSection(ep) {
    return ep.section || (ep.category === 'human-future' ? 'life' : 'ai');
  }

  const state = {
    section: 'ai',
    filter: 'all',
    category: 'all',
    sortBy: 'date',
    query: '',
    epId: null,
    tab: 'digest',
    scale: Number(localStorage.getItem('pr_scale') || '1'),
    biMode: localStorage.getItem('pr_bi_mode') || 'both',
    theme: localStorage.getItem('pr_theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  };

  const els = {
    libraryView: document.getElementById('libraryView'),
    aboutView: document.getElementById('aboutView'),
    readerView: document.getElementById('readerView'),
    topSectionNav: document.getElementById('topSectionNav'),
    navCountAi: document.getElementById('navCountAi'),
    navCountLife: document.getElementById('navCountLife'),
    heroSectionSwitch: document.getElementById('heroSectionSwitch'),
    heroCountAi: document.getElementById('heroCountAi'),
    heroCountLife: document.getElementById('heroCountLife'),
    heroCard: document.getElementById('heroCard'),
    heroEyebrow: document.getElementById('heroEyebrow'),
    heroTitle: document.getElementById('heroTitle'),
    heroDesc: document.getElementById('heroDesc'),
    heroStats: document.getElementById('heroStats'),
    filterPills: document.getElementById('filterPills'),
    categoryPills: document.getElementById('categoryPills'),
    sortSelect: document.getElementById('sortSelect'),
    searchInput: document.getElementById('searchInput'),
    cardsGrid: document.getElementById('cardsGrid'),
    libraryBtn: document.getElementById('libraryBtn'),
    mobileSidebarBtn: document.getElementById('mobileSidebarBtn'),
    sidebar: document.getElementById('sidebar'),
    sidebarBadge: document.getElementById('sidebarBadge'),
    topSep: document.getElementById('topSep'),
    topDocTitle: document.getElementById('topDocTitle'),
    scaleDownBtn: document.getElementById('scaleDownBtn'),
    scaleLabel: document.getElementById('scaleLabel'),
    scaleUpBtn: document.getElementById('scaleUpBtn'),
    rawMdLink: document.getElementById('rawMdLink'),
    themeToggle: document.getElementById('themeToggle'),
    tabsNav: document.getElementById('tabsNav'),
    videoMount: document.getElementById('videoMount'),
    docContent: document.getElementById('docContent'),
    docStage: document.getElementById('docStage'),
    prevEpBtn: document.getElementById('prevEpBtn'),
    nextEpBtn: document.getElementById('nextEpBtn'),
    lightbox: document.getElementById('lightbox'),
    lightboxImg: document.getElementById('lightboxImg'),
    lightboxCap: document.getElementById('lightboxCap'),
    verbatimTools: document.getElementById('verbatimTools'),
    verbatimMeta: document.getElementById('verbatimMeta'),
    bilingualToggle: document.getElementById('bilingualToggle'),
    verbatimSearchInput: document.getElementById('verbatimSearchInput'),
    verbatimMatchCount: document.getElementById('verbatimMatchCount'),
    verbatimNextBtn: document.getElementById('verbatimNextBtn'),
  };

  let scrollObserver = null;
  let verbatimOriginalHtml = '';
  let verbatimHits = [];
  let verbatimHitIdx = -1;

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    localStorage.setItem('pr_theme', state.theme);
  }

  function applyScale() {
    state.scale = Math.max(0.85, Math.min(1.25, +state.scale.toFixed(2)));
    document.documentElement.style.setProperty('--reader-scale', String(state.scale));
    els.scaleLabel.textContent = Math.round(state.scale * 100) + '%';
    localStorage.setItem('pr_scale', String(state.scale));
  }

  function applyBiMode() {
    const mode = ['both', 'zh', 'en'].includes(state.biMode) ? state.biMode : 'both';
    state.biMode = mode;
    localStorage.setItem('pr_bi_mode', mode);
    els.docContent.setAttribute('data-bi-mode', mode);
    if (els.bilingualToggle) {
      els.bilingualToggle.querySelectorAll('.bi-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.bi === mode);
      });
    }
  }

  function formatChars(n) {
    if (!n) return '';
    return n >= 10000 ? (n / 10000).toFixed(1) + ' 万字' : n.toLocaleString('zh-CN') + ' 字';
  }

  function updateSectionNavUI(activeSection) {
    const aiCount = INDEX.filter((e) => getEpSection(e) === 'ai').length;
    const lifeCount = INDEX.filter((e) => getEpSection(e) === 'life').length;
    if (els.navCountAi) els.navCountAi.textContent = String(aiCount);
    if (els.navCountLife) els.navCountLife.textContent = String(lifeCount);
    if (els.heroCountAi) els.heroCountAi.textContent = `(${aiCount})`;
    if (els.heroCountLife) els.heroCountLife.textContent = `(${lifeCount})`;
    const aboutTag = document.getElementById('aboutTotalTag');
    if (aboutTag) aboutTag.textContent = `本站 · ${INDEX.length} 篇`;
    document.querySelectorAll('.top-nav-btn[data-section], .hero-switch-btn[data-section]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.section === activeSection);
    });
  }

  function getSectionEpisodes(sec = state.section) {
    return INDEX.filter((e) => getEpSection(e) === sec);
  }

  function renderHeroStats() {
    const sec = state.section === 'life' ? 'life' : 'ai';
    const meta = SECTION_META[sec];
    const pool = getSectionEpisodes(sec);
    if (els.heroCard) els.heroCard.classList.toggle('is-life', sec === 'life');
    if (els.heroEyebrow) els.heroEyebrow.textContent = meta.eyebrow;
    if (els.heroTitle) els.heroTitle.textContent = meta.title;
    if (els.heroDesc) els.heroDesc.innerHTML = meta.desc;
    if (els.searchInput) els.searchInput.placeholder = meta.searchPlaceholder;

    const podcasts = pool.filter((e) => e.kind === 'podcast').length;
    const blogs = pool.filter((e) => e.kind === 'blog').length;
    const totalChars = pool.reduce(
      (s, e) => s + (e.stats?.digestChars || 0) + (e.stats?.transcriptChars || 0) + (e.stats?.glossaryChars || 0),
      0
    );
    const totalSvgs = pool.reduce((s, e) => s + (e.stats?.svgCount || 0), 0);
    const verbatimCount = pool.filter((e) => e.stats?.hasVerbatim).length;
    const secUnit = sec === 'life' ? '篇生活与启发精编' : '篇 AI 前沿精编';
    els.heroStats.innerHTML = `
      <span class="stat-chip"><strong>${pool.length}</strong> ${secUnit}（全库共 ${INDEX.length} 篇）</span>
      <span class="stat-chip">🎙️ <strong>${podcasts}</strong> 篇播客访谈 · 📝 <strong>${blogs}</strong> 篇博客长文</span>
      <span class="stat-chip">📜 <strong>${verbatimCount}</strong> 篇含完整逐字稿/原文</span>
      <span class="stat-chip">🎨 <strong>${totalSvgs}</strong> 张原创 SVG 信息图</span>
      <span class="stat-chip">📖 精编内容约 <strong>${(totalChars / 10000).toFixed(1)} 万字</strong></span>
    `;
  }

  function renderCategoryPills() {
    if (state.section === 'life') {
      els.categoryPills.style.display = 'none';
      els.categoryPills.innerHTML = '';
      return;
    }
    els.categoryPills.style.display = '';
    const pool = getSectionEpisodes('ai');
    const counts = { all: pool.length };
    for (const e of pool) {
      const c = e.category || 'foundation';
      counts[c] = (counts[c] || 0) + 1;
    }
    els.categoryPills.innerHTML = AI_CATEGORIES.map((c) => {
      const n = counts[c.id] || 0;
      const active = state.category === c.id ? 'active' : '';
      return `<button class="cat-pill ${active}" data-cat="${c.id}">${esc(c.label)} <span style="opacity:.65">(${n})</span></button>`;
    }).join('');
  }

  function renderLibrary() {
    const sec = state.section === 'life' ? 'life' : 'ai';
    const q = state.query.trim().toLowerCase();
    const list = getSectionEpisodes(sec).filter((ep) => {
      if (state.filter === 'podcast' && ep.kind !== 'podcast') return false;
      if (state.filter === 'blog' && ep.kind !== 'blog') return false;
      if (state.filter === 'international' && ep.region !== 'international') return false;
      if (state.filter === 'domestic' && ep.region !== 'domestic') return false;
      if (sec === 'ai' && state.category !== 'all' && (ep.category || 'foundation') !== state.category) return false;
      if (!q) return true;
      const hay = [
        ep.title,
        ep.originalTitle,
        ep.subtitle,
        ep.show,
        CAT_LABEL[ep.category] || '',
        ...(ep.speakers || []),
        ...(ep.tags || []),
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    list.sort((a, b) => {
      if (state.sortBy === 'updatedAt') {
        return (b.updatedAt || b.date || '').localeCompare(a.updatedAt || a.date || '')
          || (Number(b.number) || 0) - (Number(a.number) || 0);
      }
      return (b.date || '').localeCompare(a.date || '')
        || (Number(b.number) || 0) - (Number(a.number) || 0);
    });

    if (!list.length) {
      els.cardsGrid.innerHTML = `<div class="empty-state">没有匹配的条目，换个关键词或筛选条件试试。</div>`;
      return;
    }

    els.cardsGrid.innerHTML = list.map((ep) => {
      const kindBadge = ep.kind === 'podcast'
        ? `<span class="badge badge-podcast">🎙️ 播客 / 演讲</span>`
        : `<span class="badge badge-blog">📝 技术博客</span>`;
      const regionBadge = ep.region === 'domestic'
        ? `<span class="badge badge-region">🌏 国内</span>`
        : `<span class="badge badge-region">🌍 海外</span>`;
      const catLabel = (CAT_LABEL[ep.category] || '').replace(/^[^\s]+\s+/, '');
      const catBadge = catLabel ? `<span class="badge badge-cat">${esc(catLabel)}</span>` : '';
      const transcriptLabel = ep.kind === 'podcast' ? '精编文稿' : '精编全文';
      const verbatimLabel = ep.kind === 'podcast' ? '逐字稿' : '原文';
      const coverSrc = `./episodes/${ep.id}/${ep.cover}`;
      const isSvg = coverSrc.endsWith('.svg');
      const totalC = (ep.stats?.digestChars || 0) + (ep.stats?.transcriptChars || 0);
      return `
        <article class="ep-card" data-ep="${esc(ep.id)}">
          <div class="ep-card-cover">
            <img src="${esc(coverSrc)}" alt="${esc(ep.title)}" loading="lazy" class="${isSvg ? 'is-svg' : ''}">
            <span class="ep-card-num">#${esc(ep.number)}</span>
          </div>
          <div class="ep-card-body">
            <div class="ep-card-badges">
              ${kindBadge}
              ${regionBadge}
              ${catBadge}
            </div>
            <h2 class="ep-card-title">${esc(ep.title)}</h2>
            <div class="ep-card-show">${esc(ep.show)} · ${esc((ep.speakers || []).slice(0, 2).join(' / '))}</div>
            <div class="ep-card-dates">
              <span>原发布 ${esc(ep.date)}</span>
              <span class="dot-sep">·</span>
              <span class="date-updated">更新 ${esc(ep.updatedAt || ep.date)}</span>
            </div>
            <p class="ep-card-sub">${esc(ep.subtitle)}</p>
            <div class="ep-card-footer">
              <span>${formatChars(totalC)} · ${ep.stats?.svgCount || 3} 图</span>
              <div class="ep-card-actions">
                <button class="mini-tab-btn" data-open-ep="${esc(ep.id)}" data-open-tab="digest">精华</button>
                <button class="mini-tab-btn" data-open-ep="${esc(ep.id)}" data-open-tab="transcript">${transcriptLabel}</button>
                ${ep.stats?.hasVerbatim ? `<button class="mini-tab-btn" data-open-ep="${esc(ep.id)}" data-open-tab="verbatim">${verbatimLabel}</button>` : ''}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  async function loadEpisode(id) {
    if (cache.has(id)) return cache.get(id);
    const res = await fetch(`./data/${id}.json`);
    if (!res.ok) throw new Error('Failed to load episode ' + id);
    const data = await res.json();
    cache.set(id, data);
    return data;
  }

  async function loadVerbatim(id) {
    if (verbatimCache.has(id)) return verbatimCache.get(id);
    const res = await fetch(`./data/${id}-verbatim.json`);
    if (!res.ok) throw new Error('Verbatim transcript unavailable for ' + id);
    const data = await res.json();
    verbatimCache.set(id, data);
    return data;
  }

  function renderVideoMount(ep, startSec = null) {
    if (!ep.youtubeId) {
      els.videoMount.innerHTML = '';
      return;
    }
    const ytBase = `https://www.youtube.com/watch?v=${ep.youtubeId}`;
    const biliLink = ep.bilibiliUrl
      ? `<a href="${esc(ep.bilibiliUrl)}" target="_blank" rel="noopener">B站原片 ↗</a>`
      : '';
    const coverSrc = `./episodes/${ep.id}/${ep.cover}`;

    if (startSec !== null) {
      els.videoMount.innerHTML = `
        <div class="video-box">
          <div class="video-frame-wrap">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${esc(ep.youtubeId)}?start=${Math.max(0, Math.floor(startSec))}&autoplay=1&rel=0"
              title="${esc(ep.originalTitle)}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen></iframe>
          </div>
          <div class="video-bar">
            <span>▶ 正在定位至 <strong>${formatSec(startSec)}</strong> · 点击正文任意时间戳均可直接跳转</span>
            <div class="video-bar-links">
              <a href="${ytBase}&t=${Math.max(0, Math.floor(startSec))}s" target="_blank" rel="noopener">YouTube 原片 ↗</a>
              ${biliLink}
            </div>
          </div>
        </div>
      `;
      return;
    }

    els.videoMount.innerHTML = `
      <div class="video-box">
        <div class="video-frame-wrap">
          <div class="video-poster" id="ytPosterBtn" title="点击加载嵌入式 YouTube 播放器">
            <img src="${esc(coverSrc)}" alt="${esc(ep.originalTitle)}">
            <span class="play-pill">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>
              播放原视频（${esc(ep.durationOrReadTime)}）
            </span>
          </div>
        </div>
        <div class="video-bar">
          <span>原视频嵌入式播放器 · 点击文中任意时间戳可定位播放</span>
          <div class="video-bar-links">
            <a href="${ytBase}" target="_blank" rel="noopener">YouTube 打开 ↗</a>
            ${biliLink}
          </div>
        </div>
      </div>
    `;
    const poster = document.getElementById('ytPosterBtn');
    if (poster) {
      poster.addEventListener('click', () => renderVideoMount(ep, 0));
    }
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = (x) => String(x).padStart(2, '0');
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
  }

  function renderSidebar(epData, verbatimOutline = []) {
    const ep = epData.meta;
    const transcriptLabel = ep.kind === 'podcast' ? '精编文稿' : '精编全文';
    const verbatimLabel = ep.kind === 'podcast' ? '完整逐字稿' : '原文全文';
    const tabs = [
      { id: 'digest', label: '精华摘要', outline: epData.tabs.digest.outline },
      { id: 'transcript', label: transcriptLabel, outline: epData.tabs.transcript.outline },
    ];
    if (ep.stats?.hasVerbatim) {
      tabs.push({ id: 'verbatim', label: verbatimLabel, outline: verbatimOutline || epData.verbatimOutline || [] });
    }
    tabs.push({ id: 'glossary', label: '人物与术语', outline: epData.tabs.glossary.outline });

    els.sidebarBadge.textContent = ep.kind === 'podcast' ? '🎙️ 播客' : '📝 博客';
    els.tabsNav.innerHTML = tabs.map((t) => {
      const isActive = t.id === state.tab;
      const items = (t.outline || []).map((h) => `
        <li class="outline-item level-${h.level}">
          <a href="#/${esc(ep.id)}/${esc(t.id)}/${esc(h.id)}" data-jump-id="${esc(h.id)}" title="${esc(h.text)}">${esc(h.text)}</a>
        </li>
      `).join('');
      return `
        <div class="tab-group ${isActive ? 'active' : ''}">
          <button class="tab-item ${isActive ? 'active' : ''}" data-switch-tab="${esc(t.id)}">
            <svg class="tab-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="9 6 15 12 9 18"/></svg>
            <span>${esc(t.label)}</span>
          </button>
          <ul class="outline-list">${items}</ul>
        </div>
      `;
    }).join('');

    const secList = getSectionEpisodes(getEpSection(ep));
    const idx = secList.findIndex((x) => x.id === ep.id);
    els.prevEpBtn.disabled = idx <= 0;
    els.nextEpBtn.disabled = idx < 0 || idx >= secList.length - 1;
    els.prevEpBtn.onclick = () => idx > 0 && navigate(secList[idx - 1].id, 'digest');
    els.nextEpBtn.onclick = () => idx >= 0 && idx < secList.length - 1 && navigate(secList[idx + 1].id, 'digest');
  }

  function setupScrollSpy() {
    if (scrollObserver) scrollObserver.disconnect();
    const headings = Array.from(els.docContent.querySelectorAll('h1[id], h2[id], h3[id]'));
    if (!headings.length) return;
    const links = new Map();
    els.tabsNav.querySelectorAll('.tab-group.active a[data-jump-id]').forEach((a) => {
      links.set(a.dataset.jumpId, a);
    });

    scrollObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;
      const id = visible[0].target.id;
      links.forEach((a) => a.classList.remove('active'));
      const active = links.get(id);
      if (active) active.classList.add('active');
    }, { rootMargin: '-60px 0px -70% 0px', threshold: 0.05 });

    headings.forEach((h) => scrollObserver.observe(h));
  }

  function runVerbatimSearch(query) {
    if (state.tab !== 'verbatim' || !verbatimOriginalHtml) return;
    const q = query.trim();
    els.docContent.innerHTML = verbatimOriginalHtml;
    verbatimHits = [];
    verbatimHitIdx = -1;
    if (!q || q.length < 2) {
      els.verbatimMatchCount.textContent = '';
      wireContentLinks(cache.get(state.epId)?.meta);
      return;
    }
    const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    const walker = document.createTreeWalker(els.docContent, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.offsetParent === null) continue;
      if (node.nodeValue && re.test(node.nodeValue)) {
        re.lastIndex = 0;
        nodes.push(node);
      }
    }
    for (const tn of nodes) {
      const frag = document.createDocumentFragment();
      let last = 0;
      const text = tn.nodeValue;
      re.lastIndex = 0;
      let m;
      while ((m = re.exec(text)) !== null) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const mark = document.createElement('mark');
        mark.className = 'v-hit';
        mark.textContent = m[0];
        frag.appendChild(mark);
        verbatimHits.push(mark);
        last = m.index + m[0].length;
        if (verbatimHits.length >= 400) break;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      tn.parentNode.replaceChild(frag, tn);
      if (verbatimHits.length >= 400) break;
    }
    wireContentLinks(cache.get(state.epId)?.meta);
    if (verbatimHits.length) {
      jumpVerbatimHit(0);
    } else {
      els.verbatimMatchCount.textContent = '0 处匹配';
    }
  }

  function jumpVerbatimHit(idx) {
    if (!verbatimHits.length) return;
    verbatimHits.forEach((m) => m.classList.remove('v-current'));
    verbatimHitIdx = ((idx % verbatimHits.length) + verbatimHits.length) % verbatimHits.length;
    const cur = verbatimHits[verbatimHitIdx];
    cur.classList.add('v-current');
    cur.scrollIntoView({ behavior: 'smooth', block: 'center' });
    els.verbatimMatchCount.textContent = `${verbatimHitIdx + 1} / ${verbatimHits.length}`;
  }

  function wireContentLinks(ep) {
    if (!ep) return;
    els.docContent.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', (ev) => {
        ev.preventDefault();
        navigate(ep.id, btn.dataset.tab);
      });
    });

    els.docContent.querySelectorAll('a.ts-link[data-yt-sec]').forEach((a) => {
      a.addEventListener('click', (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
        if (ep.youtubeId && a.dataset.ytId === ep.youtubeId) {
          ev.preventDefault();
          const sec = Number(a.dataset.ytSec || '0');
          renderVideoMount(ep, sec);
          els.videoMount.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    els.docContent.querySelectorAll('a[href^="#"]').forEach((a) => {
      const href = a.getAttribute('href');
      if (href.startsWith('#/')) return;
      a.addEventListener('click', (ev) => {
        const targetId = href.slice(1);
        const target = document.getElementById(targetId);
        if (target) {
          ev.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    els.docContent.querySelectorAll('figure img').forEach((img) => {
      img.addEventListener('click', () => {
        const fig = img.closest('figure');
        const cap = fig?.querySelector('figcaption')?.textContent || img.alt || '';
        els.lightboxImg.src = img.src;
        els.lightboxImg.alt = img.alt || '';
        els.lightboxCap.textContent = cap;
        els.lightbox.classList.add('open');
      });
    });
  }

  async function renderReader(epId, tabId, anchorId = null) {
    state.epId = epId;
    state.tab = ['digest', 'transcript', 'verbatim', 'glossary'].includes(tabId) ? tabId : 'digest';

    els.libraryView.style.display = 'none';
    if (els.aboutView) els.aboutView.style.display = 'none';
    els.readerView.style.display = 'flex';
    els.topSep.style.display = '';
    els.topDocTitle.style.display = '';
    els.scaleDownBtn.style.display = '';
    els.scaleLabel.style.display = '';
    els.scaleUpBtn.style.display = '';
    els.rawMdLink.style.display = '';
    els.mobileSidebarBtn.style.display = '';
    els.verbatimTools.style.display = 'none';
    els.verbatimSearchInput.value = '';
    els.verbatimMatchCount.textContent = '';

    els.docContent.innerHTML = `<p style="color:var(--ink-muted)">正在载入精编文档...</p>`;

    try {
      const epData = await loadEpisode(epId);
      const ep = epData.meta;
      const epSec = getEpSection(ep);
      state.section = epSec;
      updateSectionNavUI(epSec);
      if (state.tab === 'verbatim' && !ep.stats?.hasVerbatim) {
        state.tab = 'transcript';
      }
      document.title = `${ep.title} · Podcast Radar`;
      els.topDocTitle.textContent = ep.title;
      els.rawMdLink.href = `https://github.com/momomoxiaobai/podcast-radar/blob/main/episodes/${ep.id}/${state.tab}.md`;

      let tabPayload;
      if (state.tab === 'verbatim') {
        tabPayload = await loadVerbatim(epId);
        renderSidebar(epData, tabPayload.outline);
        els.verbatimTools.style.display = 'flex';
        const vChars = ep.stats?.verbatimChars || 0;
        const vTag = ep.kind === 'blog' ? '100% 完整原文' : '100% 完整原始实录';
        els.verbatimMeta.innerHTML = `📜 <strong>${vTag}</strong> · 约 <strong>${vChars.toLocaleString('zh-CN')}</strong> 字/词`;
        verbatimOriginalHtml = tabPayload.html;
      } else {
        tabPayload = epData.tabs[state.tab];
        renderSidebar(epData);
        verbatimOriginalHtml = '';
      }

      els.docContent.innerHTML = tabPayload.html;

      if (state.tab === 'verbatim') {
        const hasBi = Boolean(els.docContent.querySelector('.bi-pair'));
        if (els.bilingualToggle) els.bilingualToggle.style.display = hasBi ? 'inline-flex' : 'none';
        if (hasBi) {
          const vChars = ep.stats?.verbatimChars || 0;
          const vTag = ep.kind === 'blog' ? '100% 完整原文 · 中英对照' : '100% 完整逐字稿 · 中英对照';
          els.verbatimMeta.innerHTML = `📜 <strong>${vTag}</strong> · 原文约 <strong>${vChars.toLocaleString('zh-CN')}</strong> 词`;
          applyBiMode();
        } else {
          els.docContent.removeAttribute('data-bi-mode');
        }
      } else {
        if (els.bilingualToggle) els.bilingualToggle.style.display = 'none';
        els.docContent.removeAttribute('data-bi-mode');
      }

      // Insert editorial dateline (原发布时间 + 收录更新时间 + 赛道) right below H1
      const h1 = els.docContent.querySelector('h1');
      let anchorAfterH1 = h1;
      if (h1) {
        const catFull = CAT_LABEL[ep.category] || '';
        const regionTxt = ep.region === 'domestic' ? '🌏 国内' : '🌍 海外';
        const dateline = document.createElement('div');
        dateline.className = 'article-dateline';
        dateline.innerHTML = `
          <span><strong>原发布</strong> ${esc(ep.date)}</span>
          <span class="dot-sep">·</span>
          <span><strong>更新时间</strong> ${esc(ep.updatedAt || ep.date)}</span>
          ${catFull ? `<span class="dot-sep">·</span><span>${esc(catFull)}</span>` : ''}
          <span class="dot-sep">·</span>
          <span>${regionTxt}</span>
        `;
        h1.insertAdjacentElement('afterend', dateline);
        anchorAfterH1 = dateline;
      }

      // Place YouTube player right below the dateline (matching Open Artifacts Docs layout)
      els.videoMount.innerHTML = '';
      if ((state.tab === 'digest' || state.tab === 'transcript') && ep.youtubeId) {
        if (anchorAfterH1) {
          anchorAfterH1.insertAdjacentElement('afterend', els.videoMount);
        }
        renderVideoMount(ep, null);
        // Hide redundant cover figure if it repeats the exact same cover image already shown in the YouTube poster
        if (ep.cover) {
          const coverSuffix = `/${ep.cover.replace(/^\.\//, '')}`;
          els.docContent.querySelectorAll('figure').forEach((fig) => {
            const img = fig.querySelector('img');
            if (img && (img.getAttribute('src') || '').endsWith(coverSuffix)) {
              fig.remove();
            }
          });
        }
      } else {
        els.docContent.parentElement.insertBefore(els.videoMount, els.docContent);
      }

      wireContentLinks(ep);
      setupScrollSpy();

      if (anchorId) {
        const el = document.getElementById(anchorId);
        if (el) {
          requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }));
        }
      } else {
        window.scrollTo({ top: 0 });
      }
    } catch (err) {
      els.docContent.innerHTML = `<div class="empty-state">加载失败：${esc(err.message)}</div>`;
    }
  }

  function showLibrary(sec = null) {
    if (sec === 'ai' || sec === 'life') {
      if (state.section !== sec) {
        state.category = 'all';
      }
      state.section = sec;
    } else if (state.section === 'about') {
      state.section = 'ai';
    }
    state.epId = null;
    document.title = state.section === 'life'
      ? '生活·人生·启发 · Podcast Radar'
      : 'Podcast Radar · AI 与前沿科技精编库';
    els.libraryView.style.display = '';
    if (els.aboutView) els.aboutView.style.display = 'none';
    els.readerView.style.display = 'none';
    els.topSep.style.display = 'none';
    els.topDocTitle.style.display = 'none';
    els.scaleDownBtn.style.display = 'none';
    els.scaleLabel.style.display = 'none';
    els.scaleUpBtn.style.display = 'none';
    els.rawMdLink.style.display = 'none';
    els.mobileSidebarBtn.style.display = 'none';
    els.sidebar.classList.remove('open');
    updateSectionNavUI(state.section);
    renderHeroStats();
    renderCategoryPills();
    renderLibrary();
    window.scrollTo({ top: 0 });
  }

  function showAbout() {
    state.epId = null;
    state.section = 'about';
    document.title = 'About Me · LiangYJ (@momomoxiaobai) · Podcast Radar';
    els.libraryView.style.display = 'none';
    if (els.aboutView) els.aboutView.style.display = '';
    els.readerView.style.display = 'none';
    els.topSep.style.display = 'none';
    els.topDocTitle.style.display = 'none';
    els.scaleDownBtn.style.display = 'none';
    els.scaleLabel.style.display = 'none';
    els.scaleUpBtn.style.display = 'none';
    els.rawMdLink.style.display = 'none';
    els.mobileSidebarBtn.style.display = 'none';
    els.sidebar.classList.remove('open');
    updateSectionNavUI('about');
    window.scrollTo({ top: 0 });
  }

  function navigateSection(sec) {
    const hash = sec === 'life' ? '#/life' : sec === 'about' ? '#/about' : '#/ai';
    if (location.hash !== hash) {
      location.hash = hash;
    } else {
      handleRoute();
    }
  }

  function navigate(epId, tab = 'digest', anchor = null) {
    const hash = epId ? `#/${epId}/${tab}${anchor ? '/' + anchor : ''}` : (state.section === 'life' ? '#/life' : '#/ai');
    if (location.hash !== hash) {
      location.hash = hash;
    } else {
      handleRoute();
    }
  }

  function handleRoute() {
    const raw = (location.hash || '').replace(/^#\/?/, '');
    if (!raw || raw === 'ai') {
      showLibrary('ai');
      return;
    }
    if (raw === 'life') {
      showLibrary('life');
      return;
    }
    if (raw === 'about') {
      showAbout();
      return;
    }
    const parts = raw.split('/').filter(Boolean);
    const epId = parts[0];
    const tab = parts[1] || 'digest';
    const anchor = parts[2] || null;
    const exists = INDEX.some((e) => e.id === epId);
    if (!exists) {
      showLibrary('ai');
      return;
    }
    renderReader(epId, tab, anchor);
  }

  // Event bindings
  els.libraryBtn.addEventListener('click', () => navigateSection(state.section === 'life' ? 'life' : 'ai'));
  document.addEventListener('click', (ev) => {
    const secBtn = ev.target.closest('[data-section]');
    if (secBtn) {
      navigateSection(secBtn.dataset.section);
    }
  });
  els.themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
  });
  els.scaleDownBtn.addEventListener('click', () => { state.scale -= 0.05; applyScale(); });
  els.scaleUpBtn.addEventListener('click', () => { state.scale += 0.05; applyScale(); });
  els.mobileSidebarBtn.addEventListener('click', () => els.sidebar.classList.toggle('open'));

  els.filterPills.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.filter-pill');
    if (!btn) return;
    state.filter = btn.dataset.filter;
    els.filterPills.querySelectorAll('.filter-pill').forEach((p) => p.classList.toggle('active', p === btn));
    renderLibrary();
  });

  els.categoryPills.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.cat-pill');
    if (!btn) return;
    state.category = btn.dataset.cat;
    els.categoryPills.querySelectorAll('.cat-pill').forEach((p) => p.classList.toggle('active', p === btn));
    renderLibrary();
  });

  els.searchInput.addEventListener('input', (ev) => {
    state.query = ev.target.value;
    renderLibrary();
  });

  if (els.sortSelect) {
    els.sortSelect.addEventListener('change', (ev) => {
      state.sortBy = ev.target.value;
      renderLibrary();
    });
  }

  els.verbatimSearchInput.addEventListener('input', (ev) => runVerbatimSearch(ev.target.value));
  els.verbatimSearchInput.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter') {
      ev.preventDefault();
      jumpVerbatimHit(verbatimHitIdx + (ev.shiftKey ? -1 : 1));
    }
  });
  if (els.bilingualToggle) {
    els.bilingualToggle.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.bi-btn[data-bi]');
      if (!btn) return;
      state.biMode = btn.dataset.bi;
      applyBiMode();
      if (state.tab === 'verbatim' && els.verbatimSearchInput && els.verbatimSearchInput.value.trim().length >= 2) {
        runVerbatimSearch(els.verbatimSearchInput.value);
      }
    });
  }
  els.verbatimNextBtn.addEventListener('click', () => jumpVerbatimHit(verbatimHitIdx + 1));

  els.cardsGrid.addEventListener('click', (ev) => {
    const tabBtn = ev.target.closest('[data-open-ep]');
    if (tabBtn) {
      ev.stopPropagation();
      navigate(tabBtn.dataset.openEp, tabBtn.dataset.openTab);
      return;
    }
    const card = ev.target.closest('.ep-card');
    if (card) navigate(card.dataset.ep, 'digest');
  });

  els.tabsNav.addEventListener('click', (ev) => {
    const tabBtn = ev.target.closest('[data-switch-tab]');
    if (tabBtn) {
      els.sidebar.classList.remove('open');
      navigate(state.epId, tabBtn.dataset.switchTab);
      return;
    }
    const jump = ev.target.closest('a[data-jump-id]');
    if (jump) {
      ev.preventDefault();
      els.sidebar.classList.remove('open');
      const target = document.getElementById(jump.dataset.jumpId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  els.lightbox.addEventListener('click', () => els.lightbox.classList.remove('open'));
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') els.lightbox.classList.remove('open');
  });

  window.addEventListener('hashchange', handleRoute);

  applyTheme();
  applyScale();
  updateSectionNavUI(state.section);
  handleRoute();
})();
