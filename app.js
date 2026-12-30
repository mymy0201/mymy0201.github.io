(() => {
  'use strict';
  const projects = window.HAKO_PROJECTS || [];
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const safeUrl = value => {
    try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; } catch { return null; }
  };
  const hasPatch = project => project.downloads.some(item => item.kind !== 'guide' && safeUrl(item.url));
  const comingSoon = () => el('span', 'project-coming-soon', 'Coming soon');
  const projectDateFormat = new Intl.DateTimeFormat('vi-VN', {
    dateStyle: 'short',
    timeStyle: 'short',
    timeZone: 'Asia/Bangkok'
  });
  // Optional local banner images; no remote dependencies required.
  const safeImage = value => typeof value === 'string' && /^img\/[a-zA-Z0-9_./-]+$/.test(value) && !value.includes('..') ? value : null;

  /* ── Motion preference check (safe for non-browser/VM environments) ── */
  const prefersMotion = (typeof window !== 'undefined' && typeof window.matchMedia === 'function')
    ? window.matchMedia('(prefers-reduced-motion: no-preference)')
    : { matches: true, addEventListener: () => {} };

  /* ── Catalog vocabulary: keys are used in projects.js and in shareable URLs ── */
  const GENRES = { tactics: 'Chiến thuật', rpg: 'Nhập vai', wuxia: 'Kiếm hiệp', vn: 'Visual novel', action: 'Hành động' };
  const PLATFORMS = { windows: 'Windows', android: 'Android', steamdeck: 'Steam Deck' };
  const TYPES = { ready: 'Chơi ngay', patch: 'Cần game gốc' };
  const SORTS = { updated: 'Mới cập nhật', newest: 'Ngày đăng: Mới nhất', oldest: 'Ngày đăng: Cũ nhất', title: 'Tên A–Z' };
  const BADGE_DAYS = 14;
  const PAGE_SIZE = 20;
  const typeOf = project => project.needsOriginal ? 'patch' : 'ready';
  const lastChange = project => Date.parse(project.updatedAt || project.publishedAt);
  // Ignore case, Vietnamese accents and full-width variants when searching.
  const searchable = text => text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
  const statusBadge = project => {
    if (Date.now() - lastChange(project) > BADGE_DAYS * 864e5) return null;
    if (!project.updatedAt) return el('span', 'banner-status is-new', 'Mới');
    const numbered = /^\d+(\.\d+)+$/.test(project.version || '') && project.version !== '1.0';
    return el('span', 'banner-status', numbered ? `Cập nhật v${project.version}` : 'Cập nhật');
  };

  const shortDate = value => new Intl.DateTimeFormat('vi-VN', { dateStyle: 'short', timeZone: 'Asia/Bangkok' }).format(new Date(value));
  const timeElement = value => {
    const node = el('time', '', shortDate(value));
    node.dateTime = value;
    return node;
  };
  const thumbnail = src => {
    const img = el('img');
    img.loading = 'lazy';
    img.decoding = 'async';
    img.alt = '';
    img.src = src;
    return img;
  };
  const newestChanges = [...projects].sort((a, b) => lastChange(b) - lastChange(a));

  const gallery = document.querySelector('#banners');
  if (gallery) {
    renderLatestUpdates();
    renderUpcoming();
    const cards = projects.map(project => {
      const banner = el('a', `project-banner banner-${project.id} theme-${project.theme}`);
      banner.href = project.page;

      // Banner mode artwork
      const image = safeImage(project.banner);
      if (image) {
        const img = el('img', 'banner-image');
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = project.bannerAlt || project.title;
        img.src = image;
        banner.append(img);
      }

      // Vertical poster for grid mode
      const gridImage = safeImage(project.gridImage);
      if (gridImage) {
        const gridImg = el('img', 'grid-poster-image');
        gridImg.loading = 'lazy';
        gridImg.decoding = 'async';
        gridImg.alt = '';
        gridImg.src = gridImage;
        banner.append(gridImg);
      }

      const content = el('div', 'banner-content');
      content.append(el('span', 'banner-category', project.category));
      if (project.age) content.append(el('span', 'banner-age', project.age));
      const badge = statusBadge(project);
      if (badge) content.append(badge);
      content.append(el('h2', '', project.title));
      const subtitle = project.vietnameseTitle || project.japanese;
      if (subtitle !== project.title) content.append(el('span', 'banner-japanese', subtitle));
      const platforms = project.patchPlatforms.map(key => PLATFORMS[key]).join(' · ');
      const meta = el('span', 'banner-meta');
      meta.append(el('span', '', platforms), el('span', 'banner-type type-' + typeOf(project), TYPES[typeOf(project)]));
      content.append(meta);
      if (!hasPatch(project)) content.append(comingSoon());
      banner.append(content, el('span', 'banner-open', 'Xem dự án →'));
      return {
        project,
        banner,
        text: searchable([project.title, project.japanese, project.vietnameseTitle, project.developer, project.series, project.category, GENRES[project.genre]].filter(Boolean).join(' '))
      };
    });

    const controls = document.querySelector('#catalog-controls');
    if (controls) initCatalog(controls, gallery, cards);
    else gallery.append(...cards.map(card => card.banner));

    /* ── Interactive features for homepage ── */
    initViewSwitcher();
    initScrollProgress();
    initNavScroll();
    initCursorGlow();

    return;
  }

  /* ════════════════════════════════════════════════════════════
     Detail page logic — project info, screenshots, downloads
     ════════════════════════════════════════════════════════════ */
  const currentProject = document.body && document.body.dataset ? document.body.dataset.project : null;
  const selected = projects.filter(project => project.id === currentProject);
  selected.forEach(project => {
    const patchAvailable = hasPatch(project);
    if (!patchAvailable) document.querySelector('.hero-actions')?.prepend(comingSoon());
    const article = el('article', 'project'); article.id = project.id;
    const layout = el('div', 'project-layout');
    const body = el('div', 'project-summary');

    body.append(el('h4', '', 'Tóm tắt'), el('p', 'description', project.description), el('h4', '', 'Lưu ý'), el('p', '', project.note));
    const download = el('a', 'text-link', patchAvailable ? 'Đến phần tải xuống ↓' : 'Xem tình trạng bản vá ↓');
    download.href = `#download-${project.id}`;
    body.append(download);

    const sidebar = el('aside', 'side-bar');
    const panel = el('div', 'data-content'); panel.append(el('h4', 'data-title', 'Thông tin bản Việt hóa'));
    const meta = el('dl', 'metadata');
    const facts = [
      ['Tựa gốc', project.japanese],
      ['Nhà phát triển', project.developer],
      ['Nền tảng', project.platform],
      ['Engine', project.engine || 'Chưa xác minh'],
      ['Độ dài script', project.scriptLength || 'Chưa xác minh'],
      ['Dạng phát hành', project.releaseFormat || 'Chưa xác minh']
    ];
    facts.forEach(([label, value]) => {
      const pair = el('div'); pair.append(el('dt', '', label), el('dd', '', value)); meta.append(pair);
    });
    const published = el('time', '', projectDateFormat.format(new Date(project.publishedAt)));
    published.dateTime = project.publishedAt;
    const dateFact = el('div');
    const dateValue = el('dd');
    dateValue.append(published);
    dateFact.append(el('dt', '', 'Ngày đăng'), dateValue);
    meta.append(dateFact);
    if (project.updatedAt) {
      const updated = timeElement(project.updatedAt);
      const updatedFact = el('div');
      const updatedValue = el('dd');
      updatedValue.append(updated);
      updatedFact.append(el('dt', '', 'Cập nhật'), updatedValue);
      meta.append(updatedFact);
    }
    panel.append(meta); sidebar.append(panel);
    const source = safeUrl(project.sourceUrl);
    if (source) {
      sidebar.append(el('h4', 'article-morelink', 'Các đường dẫn liên quan'));
      const link = el('a', 'source-link', `${project.sourceLabel} ↗`); link.href = source; link.target = '_blank'; link.rel = 'noopener noreferrer'; sidebar.append(link);
    }
    layout.append(body, sidebar); article.append(layout);
    const pList = document.querySelector('#project-list');
    if (pList) pList.append(article);

    const screenshotList = document.querySelector('#screenshot-list');
    const screenshots = (project.screenshots || []).filter(shot => safeImage(shot.src));
    const viewer = document.querySelector('#image-viewer');
    let activeIndex = 0;

    /* ── Feature 7: Image viewer with smooth fluid transition ── */
    const showImage = index => {
      activeIndex = (index + screenshots.length) % screenshots.length;
      const shot = screenshots[activeIndex];
      const image = document.querySelector('#viewer-image');
      if (image) {
        image.src = shot.src;
        image.alt = project.title + ' — ' + shot.caption;
        if (image.classList && prefersMotion.matches) {
          image.classList.remove('viewer-fade-in');
          void image.offsetWidth; // trigger reflow for smooth animation replay
          image.classList.add('viewer-fade-in');
        }
      }
      const caption = document.querySelector('#viewer-caption');
      if (caption) caption.textContent = shot.caption;
      const count = document.querySelector('#viewer-count');
      if (count) count.textContent = (activeIndex + 1) + ' / ' + screenshots.length;
    };

    if (screenshotList) {
      if (!screenshots.length) screenshotList.append(el('p', 'gallery-empty', 'Ảnh chụp trong game sẽ được cập nhật.'));
      screenshots.forEach((shot, index) => {
        const figure = el('figure', 'screenshot-card');
        const link = el('a', 'screenshot-link');
        link.href = shot.src;
        link.setAttribute('aria-label', 'Phóng to: ' + shot.caption);
        const image = el('img'); image.src = shot.src; image.alt = project.title + ' — ' + shot.caption; image.loading = 'lazy'; image.decoding = 'async';
        link.append(image, el('span', 'screenshot-zoom', 'Phóng to ↗'));
        link.addEventListener('click', event => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !viewer || typeof viewer.showModal !== 'function') return;
          event.preventDefault(); showImage(index); viewer.showModal();
        });
        figure.append(link, el('figcaption', '', shot.caption)); screenshotList.append(figure);
      });
    }
    if (viewer) {
      const vClose = document.querySelector('#viewer-close');
      if (vClose) vClose.addEventListener('click', () => viewer.close());
      const vPrev = document.querySelector('#viewer-prev');
      if (vPrev) vPrev.addEventListener('click', () => showImage(activeIndex - 1));
      const vNext = document.querySelector('#viewer-next');
      if (vNext) vNext.addEventListener('click', () => showImage(activeIndex + 1));
      viewer.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); showImage(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1)); }
      });
      viewer.addEventListener('click', event => {
        if (event.target === viewer && typeof viewer.getBoundingClientRect === 'function') {
          const bounds = viewer.getBoundingClientRect();
          if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
        }
      });
    }
    const card = el('article', 'download-card'); card.id = `download-${project.id}`;
    card.append(el('p', 'download-project-name', project.title));
    const links = el('div', 'download-links');
    project.downloads.forEach(item => {
      const url = safeUrl(item.url);
      if (url) { const link = el('a', 'download-button', `${item.label} ↗`); link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; links.append(link); }
      else { links.append(el('span', 'pending', `${item.label} — Chưa có liên kết`)); }
    });
    const notes = el('div', 'patch-info-content');
    notes.append(el('h4', '', 'Thông tin bản phát hành'));
    if (project.releaseNotes) notes.append(el('p', '', project.releaseNotes));
    if (project.releaseCredit) notes.append(el('p', '', project.releaseCredit));
    (project.changelog || []).forEach(entry => {
      const block = el('section', 'changelog-entry');
      block.append(el('h5', '', entry.title));
      const list = el('ul');
      entry.items.forEach(item => {
        const row = el('li', '', typeof item === 'string' ? item : item.text);
        const url = safeUrl(item.creditUrl);
        if (url) {
          const credit = el('a', '', item.creditLabel);
          credit.href = url;
          credit.target = '_blank';
          credit.rel = 'noopener noreferrer';
          row.append(el('span', '', ' (lấy từ bản 2.0 của '), credit, el('span', '', ', cảm ơn bạn).'));
        }
        list.append(row);
      });
      block.append(list); notes.append(block);
    });
    const guide = document.querySelector('#project-guide-content');
    if (guide) {
      (project.installation || []).forEach(instruction => {
        const block = el('div', 'installation-step');
        block.append(el('h3', '', instruction.title), el('p', '', instruction.text));
        const url = safeUrl(instruction.url);
        if (url) { const link = el('a', 'text-link', instruction.linkLabel); link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer'; block.append(link); }
        guide.append(block);
      });
      if (project.controls?.length) {
        guide.append(el('h3', 'controls-title', project.controlsTitle || 'Điều khiển mặc định — SRPG Studio'));
        const wrapper = el('div', 'controls-wrapper');
        const table = el('table', 'controls-table');
        const caption = el('caption', '', project.controlsCaption || 'Bàn phím mặc định của engine SRPG');
        const head = el('thead'); const header = el('tr');
        ['Thiết lập', 'Thao tác', 'Phím'].forEach(label => { const cell = el('th', '', label); cell.scope = 'col'; header.append(cell); }); head.append(header);
        const body = el('tbody');
        project.controls.forEach(([setting, action, keys]) => {
          const row = el('tr'); const keyCell = el('td'); keyCell.append(el('kbd', '', keys));
          row.append(el('td', 'control-setting', setting), el('td', '', action), keyCell); body.append(row);
        });
        table.append(caption, head, body); wrapper.append(table); guide.append(wrapper);
      }
    }
    card.append(releaseSummary(project));
    if (project.downloads.length) card.append(links);
    card.append(notes);
    const dList = document.querySelector('#download-list');
    if (dList) dList.append(card);
    renderRelated(project);
  });

  /* ── Detail-page interactive features ── */
  initScrollAnimations();
  initScrollProgress();
  initNavScroll();
  initHeroParallax();
  initTypingEffect();
  initFaqSmoothToggle();

  /* ══════════════════════════════════════════════════════════════
     MODERN INTERACTION FUNCTIONS
     ══════════════════════════════════════════════════════════════ */

  /**
   * Feature 1 — Scroll-triggered reveal animations via IntersectionObserver.
   */
  function initScrollAnimations() {
    if (typeof document.querySelectorAll !== 'function') return;
    const selectors = [
      '.article',
      '.screenshot-card',
      '.download-card',
      '.data-content',
      '.installation-step',
      '.changelog-entry',
      '.questions details'
    ];

    const targets = document.querySelectorAll(selectors.join(', '));
    if (!targets || !targets.length) return;

    targets.forEach(node => {
      if (typeof node.setAttribute === 'function') node.setAttribute('data-animate', '');
    });

    if (typeof IntersectionObserver !== 'function') {
      targets.forEach(node => {
        if (node.classList) node.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (entry.target.classList) entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      // Keep threshold 0: a section many screens tall never reaches a percentage threshold on mobile.
      { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach(node => observer.observe(node));
  }

  /**
   * Feature 2 — Scroll progress bar.
   */
  function initScrollProgress() {
    if (!document.body || typeof document.body.prepend !== 'function') return;
    const bar = el('div', 'scroll-progress');
    document.body.prepend(bar);

    let ticking = false;
    const update = () => {
      const scrollTop = typeof window !== 'undefined' ? (window.scrollY || 0) : 0;
      const docHeight = (document.documentElement ? document.documentElement.scrollHeight : 0) - (typeof window !== 'undefined' ? (window.innerHeight || 0) : 0);
      const progress = docHeight > 0 ? scrollTop / docHeight : 0;
      if (document.documentElement && document.documentElement.style) {
        document.documentElement.style.setProperty('--scroll', progress);
      }
      if (bar.style) {
        bar.style.width = `${(progress * 100).toFixed(2)}%`;
      }
      ticking = false;
    };

    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('scroll', () => {
        if (!ticking) {
          if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(update);
          } else {
            update();
          }
          ticking = true;
        }
      }, { passive: true });
    }

    update();
  }

  /**
   * Feature 3 — Smooth parallax on hero artwork.
   */
  function initHeroParallax() {
    if (!prefersMotion || !prefersMotion.matches) return;
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;

    const heroImg = document.querySelector('.hero-artwork img');
    if (!heroImg || !heroImg.style) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            const offset = (window.scrollY || 0) * 0.12;
            heroImg.style.transform = `translateY(${offset}px)`;
            ticking = false;
          });
        } else {
          heroImg.style.transform = `translateY(${((window.scrollY || 0) * 0.12)}px)`;
          ticking = false;
        }
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    if (typeof prefersMotion.addEventListener === 'function') {
      prefersMotion.addEventListener('change', e => {
        if (!e.matches) {
          window.removeEventListener('scroll', onScroll);
          heroImg.style.transform = '';
        }
      });
    }
  }

  /**
   * Feature 4 — Nav background transition on scroll.
   */
  function initNavScroll() {
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    const nav = document.querySelector('.header-nav');
    if (!nav || !nav.classList) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => {
            nav.classList.toggle('nav-scrolled', (window.scrollY || 0) > 80);
            ticking = false;
          });
        } else {
          nav.classList.toggle('nav-scrolled', (window.scrollY || 0) > 80);
          ticking = false;
        }
        ticking = true;
      }
    }, { passive: true });

    nav.classList.toggle('nav-scrolled', (window.scrollY || 0) > 80);
  }

  /**
   * Feature 5 — Smooth reveal for FAQ <details> elements.
   */
  function initFaqSmoothToggle() {
    if (typeof document.querySelectorAll !== 'function') return;
    const allDetails = document.querySelectorAll('.questions details');
    if (!allDetails || !allDetails.length) return;

    allDetails.forEach(details => {
      if (typeof details.querySelector !== 'function') return;
      const summary = details.querySelector('summary');
      if (!summary) return;

      const wrapper = el('div', 'faq-content-wrapper');
      const inner = el('div', 'faq-content-inner');

      while (summary.nextSibling) {
        inner.append(summary.nextSibling);
      }
      wrapper.append(inner);
      details.append(wrapper);

      if (typeof summary.addEventListener === 'function') {
        summary.addEventListener('click', e => {
          if (typeof e.preventDefault === 'function') e.preventDefault();

          if (details.open) {
            if (details.classList) details.classList.add('faq-closing');
            const onEnd = () => {
              if (typeof wrapper.removeEventListener === 'function') wrapper.removeEventListener('transitionend', onEnd);
              details.open = false;
              if (details.classList) details.classList.remove('faq-closing');
            };
            if (typeof wrapper.addEventListener === 'function') {
              wrapper.addEventListener('transitionend', onEnd);
              setTimeout(onEnd, 380); // reliable fallback
            } else {
              onEnd();
            }
          } else {
            details.open = true;
          }
        });
      }
    });
  }

  /**
   * Feature 6 — Cursor glow effect on homepage banners.
   */
  function initCursorGlow() {
    if (typeof document.querySelectorAll !== 'function') return;
    const banners = document.querySelectorAll('.project-banner');
    if (!banners || !banners.forEach) return;

    banners.forEach(banner => {
      if (typeof banner.addEventListener !== 'function') return;
      banner.addEventListener('mousemove', e => {
        if (typeof banner.getBoundingClientRect !== 'function' || !banner.style) return;
        const rect = banner.getBoundingClientRect();
        banner.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        banner.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });

      banner.addEventListener('mouseleave', () => {
        if (!banner.style) return;
        banner.style.removeProperty('--mouse-x');
        banner.style.removeProperty('--mouse-y');
      });
    });
  }

  /**
   * Feature 8 — Typing effect on the hero <h1> (detail pages only).
   */
  function initTypingEffect() {
    if (!prefersMotion || !prefersMotion.matches) return;
    if (typeof document.querySelector !== 'function') return;

    const hero = document.querySelector('.hero h1, .hero-content h1');
    if (!hero || !hero.classList || !hero.textContent) return;

    const fullText = hero.textContent;
    hero.textContent = '';
    hero.classList.add('typing-active');

    let i = 0;
    const speed = 40; // ms per character

    const type = () => {
      if (i < fullText.length) {
        hero.textContent += fullText.charAt(i);
        i++;
        setTimeout(type, speed);
      } else {
        hero.classList.remove('typing-active');
        hero.classList.add('typing-done');
      }
    };

    setTimeout(type, 280);

    if (typeof prefersMotion.addEventListener === 'function') {
      prefersMotion.addEventListener('change', e => {
        if (!e.matches) {
          hero.textContent = fullText;
          hero.classList.remove('typing-active');
          hero.classList.add('typing-done');
        }
      });
    }
  }

  /** Homepage strip: the newest releases and what changed in them. */
  function renderLatestUpdates() {
    const section = document.querySelector('#latest-updates');
    if (!section) return;
    const list = el('div', 'updates-list');
    newestChanges.filter(hasPatch).slice(0, 4).forEach(project => {
      const link = el('a', 'update-item');
      link.href = project.page;
      const change = project.changelog?.[0]?.items[0];
      const text = el('span', 'update-text');
      const line = el('span', 'update-line');
      line.append(el('span', project.updatedAt ? 'banner-status' : 'banner-status is-new', project.updatedAt ? 'Cập nhật' : 'Mới'), timeElement(project.updatedAt || project.publishedAt));
      text.append(line, el('strong', '', project.title), el('span', 'update-note', (typeof change === 'string' ? change : change?.text) || project.releaseNotes));
      link.append(thumbnail(project.gridImage), text);
      list.append(link);
    });
    section.append(list);
    section.hidden = false;
  }

  /** Homepage section: work in progress first, then the series open for votes. */
  function renderUpcoming() {
    const section = document.querySelector('#upcoming');
    const upcoming = window.HAKO_UPCOMING || [];
    if (!section || !upcoming.length) return;
    const list = el('div', 'upcoming-list');
    [...upcoming].sort((a, b) => (b.status === 'progress') - (a.status === 'progress')).forEach(item => {
      const inProgress = item.status === 'progress';
      const card = el(inProgress ? 'div' : 'a', 'upcoming-item');
      if (!inProgress) card.href = 'vote.html';
      const image = safeImage(item.image);
      if (image) card.append(thumbnail(image));
      const text = el('span', 'upcoming-text');
      text.append(el('strong', '', item.title), el('span', 'upcoming-detail', item.detail), el('span', inProgress ? 'upcoming-status is-progress' : 'upcoming-status', inProgress ? 'Đang thực hiện' : 'Đang bình chọn'));
      card.append(text);
      list.append(card);
    });
    section.append(list);
    section.hidden = false;
  }

  /** Key facts shown right above the download buttons. */
  function releaseSummary(project) {
    const list = el('dl', 'release-summary');
    const add = (label, value) => {
      if (!value) return;
      const pair = el('div');
      const detail = el('dd');
      detail.append(typeof value === 'string' ? el('span', '', value) : value);
      pair.append(el('dt', '', label), detail);
      list.append(pair);
    };
    add('Phiên bản', project.version);
    add('Dung lượng', project.downloads.find(item => item.size)?.size);
    add('Yêu cầu', project.requires);
    add('Cập nhật', timeElement(project.updatedAt || project.publishedAt));
    return list;
  }

  /** Four suggestions: same series, then developer, then genre, then newest. */
  function renderRelated(project) {
    const main = document.querySelector('main');
    if (!main) return;
    const reasons = [
      ['Cùng dòng game', other => other.series === project.series],
      ['Cùng nhà phát triển', other => other.developer === project.developer],
      ['Cùng thể loại', other => other.genre === project.genre],
      ['Mới cập nhật', () => true]
    ];
    const related = newestChanges.filter(other => other !== project)
      .map(other => ({ other, rank: reasons.findIndex(([, matches]) => matches(other)) }))
      .sort((a, b) => a.rank - b.rank)
      .slice(0, 4);
    const section = el('section', 'article container related');
    section.id = 'related';
    const list = el('div', 'related-list');
    related.forEach(({ other, rank }) => {
      const link = el('a', 'related-item');
      link.href = other.page;
      const text = el('span', 'related-text');
      text.append(el('span', 'related-reason', reasons[rank][0]), el('strong', '', other.title), el('span', 'related-meta', [GENRES[other.genre], other.age].filter(Boolean).join(' · ')));
      link.append(thumbnail(other.gridImage), text);
      list.append(link);
    });
    section.append(el('h2', 'article-title', 'Có thể bạn quan tâm'), list);
    main.append(section);
  }

  /**
   * Homepage catalog — search, filter chips, sorting and shareable URLs.
   */
  function initCatalog(controls, gallery, cards) {
    const seriesCounts = {};
    projects.forEach(({ series }) => { seriesCounts[series] = (seriesCounts[series] || 0) + 1; });
    // A series is only worth filtering by once it has several projects.
    const seriesOptions = Object.fromEntries(Object.keys(seriesCounts)
      .filter(series => seriesCounts[series] > 1)
      .sort((a, b) => a.localeCompare(b, 'vi'))
      .map(series => [series, series]));
    const used = (options, keysOf) => Object.fromEntries(Object.entries(options)
      .filter(([key]) => projects.some(project => keysOf(project).includes(key))));
    const groups = [
      { name: 'genre', label: 'Thể loại', keysOf: project => [project.genre], options: GENRES },
      { name: 'platform', label: 'Nền tảng', keysOf: project => project.patchPlatforms, options: PLATFORMS },
      { name: 'type', label: 'Loại', keysOf: project => [typeOf(project)], options: TYPES },
      { name: 'series', label: 'Dòng game', keysOf: project => [project.series], options: seriesOptions }
    ].map(group => ({ ...group, options: used(group.options, group.keysOf) }));

    /* ── State, restored from the address bar ── */
    const params = new URLSearchParams(typeof location === 'undefined' ? '' : location.search);
    const state = { q: params.get('q') || '', sort: Object.hasOwn(SORTS, params.get('sort') || '') ? params.get('sort') : 'updated' };
    groups.forEach(({ name, options }) => {
      const value = params.get(name) || '';
      state[name] = Object.hasOwn(options, value) ? value : '';
    });
    // Pages past the end are clamped when rendering.
    state.page = /^[1-9]\d{0,3}$/.test(params.get('page') || '') ? Number(params.get('page')) : 1;

    /* ── Controls ── */
    const search = el('input', 'catalog-search');
    search.type = 'search';
    search.placeholder = 'Tìm theo tên game, nhà phát triển…';
    search.setAttribute('aria-label', 'Tìm dự án');
    search.setAttribute('aria-controls', 'banners');
    search.value = state.q;

    const sort = el('select', 'catalog-sort');
    sort.setAttribute('aria-label', 'Sắp xếp');
    sort.setAttribute('aria-controls', 'banners');
    Object.entries(SORTS).forEach(([value, label]) => {
      const option = el('option', '', label);
      option.value = value;
      sort.append(option);
    });
    sort.value = state.sort;

    const toggle = el('button', 'catalog-toggle', 'Bộ lọc');
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', 'catalog-filters');

    const panel = el('div', 'catalog-filters');
    panel.id = 'catalog-filters';
    const chips = [];
    groups.forEach(({ name, label, options }) => {
      if (!Object.keys(options).length) return;
      const group = el('div', 'chip-group');
      group.setAttribute('role', 'group');
      group.setAttribute('aria-label', label);
      group.append(el('span', 'chip-label', label));
      Object.entries(options).forEach(([value, text]) => {
        const chip = el('button', 'chip', text);
        chip.type = 'button';
        chip.addEventListener('click', () => {
          state[name] = state[name] === value ? '' : value;
          update();
        });
        chips.push({ chip, name, value });
        group.append(chip);
      });
      panel.append(group);
    });

    const count = el('p', 'catalog-count');
    count.setAttribute('role', 'status');
    count.setAttribute('tabindex', '-1');
    const reset = el('button', 'catalog-reset', 'Xóa bộ lọc');
    reset.type = 'button';
    const bar = el('div', 'catalog-bar');
    bar.append(search, sort, toggle);
    const summary = el('div', 'catalog-summary');
    summary.append(count, reset);
    controls.append(bar, panel, summary);

    /* ── Rendering ── */
    const latest = document.querySelector('#latest-updates');
    const compare = {
      updated: (a, b) => lastChange(b.project) - lastChange(a.project),
      newest: (a, b) => Date.parse(b.project.publishedAt) - Date.parse(a.project.publishedAt),
      oldest: (a, b) => Date.parse(a.project.publishedAt) - Date.parse(b.project.publishedAt),
      title: (a, b) => a.project.title.localeCompare(b.project.title, 'vi', { numeric: true })
    };
    let ordered = cards;
    const applySort = () => {
      ordered = [...cards].sort(compare[state.sort]);
      gallery.replaceChildren(...ordered.map(card => card.banner));
    };

    const saveUrl = () => {
      if (typeof history === 'undefined' || typeof location === 'undefined') return;
      const next = new URLSearchParams();
      if (state.q.trim()) next.set('q', state.q.trim());
      groups.forEach(({ name }) => { if (state[name]) next.set(name, state[name]); });
      if (state.sort !== 'updated') next.set('sort', state.sort);
      if (state.page > 1) next.set('page', state.page);
      const query = next.toString();
      try { history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + location.hash); } catch {}
    };

    /* ── Page buttons below the gallery ── */
    const pager = document.querySelector('#catalog-pages');
    const goTo = page => {
      state.page = page;
      render();
      saveUrl();
      if (typeof controls.scrollIntoView === 'function') controls.scrollIntoView({ block: 'start' });
      if (typeof count.focus === 'function') count.focus({ preventScroll: true });
    };
    const renderPages = pageCount => {
      if (!pager) return;
      pager.hidden = pageCount < 2;
      const pageButton = (text, page, label) => {
        const button = el('button', 'page-button', text);
        button.type = 'button';
        button.setAttribute('aria-label', label);
        button.disabled = page < 1 || page > pageCount;
        button.addEventListener('click', () => goTo(page));
        return button;
      };
      const numbers = Array.from({ length: pageCount }, (_, index) => {
        const button = pageButton(String(index + 1), index + 1, `Trang ${index + 1}`);
        if (index + 1 === state.page) button.setAttribute('aria-current', 'page');
        return button;
      });
      pager.replaceChildren(pageButton('← Trước', state.page - 1, 'Trang trước'), ...numbers, pageButton('Tiếp →', state.page + 1, 'Trang tiếp theo'));
    };

    const render = () => {
      const words = searchable(state.q).split(/\s+/).filter(Boolean);
      const matches = ordered.filter(({ project, text }) => words.every(word => text.includes(word)) &&
        groups.every(({ name, keysOf }) => !state[name] || keysOf(project).includes(state[name])));
      const shown = matches.length;
      const pageCount = Math.max(1, Math.ceil(shown / PAGE_SIZE));
      state.page = Math.min(state.page, pageCount);
      const onPage = new Set(matches.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE));
      cards.forEach(card => { card.banner.hidden = !onPage.has(card); });
      renderPages(pageCount);
      chips.forEach(({ chip, name, value }) => chip.setAttribute('aria-pressed', String(state[name] === value)));
      const active = groups.filter(({ name }) => state[name]).length;
      toggle.textContent = active ? `Bộ lọc (${active})` : 'Bộ lọc';
      reset.hidden = !active && !words.length;
      // Keep results at the top of the page while filtering or on later pages.
      if (latest) latest.hidden = !reset.hidden || state.page > 1;
      const pageNote = pageCount > 1 ? ` · Trang ${state.page}/${pageCount}` : '';
      count.textContent = shown === cards.length ? `${shown} dự án${pageNote}`
        : shown ? `${shown} / ${cards.length} dự án${pageNote}`
        : 'Không tìm thấy dự án phù hợp. Hãy thử từ khóa khác hoặc xóa bộ lọc.';
    };
    // A new search, filter or sort order starts again from the first page.
    const update = () => { state.page = 1; render(); saveUrl(); };

    /* ── Events ── */
    // On phones the chips are collapsed behind this button; wider screens always show them.
    const setOpen = open => {
      panel.className = open ? 'catalog-filters is-open' : 'catalog-filters';
      toggle.setAttribute('aria-expanded', String(open));
    };
    let open = false;
    setOpen(open);
    toggle.addEventListener('click', () => { open = !open; setOpen(open); });
    search.addEventListener('input', () => { state.q = search.value; update(); });
    sort.addEventListener('change', () => { state.sort = sort.value; applySort(); update(); });
    reset.addEventListener('click', () => {
      state.q = search.value = '';
      groups.forEach(({ name }) => { state[name] = ''; });
      update();
      if (typeof search.focus === 'function') search.focus();
    });

    applySort();
    render();
  }

  /**
   * Feature 9 — View switcher (Banner vs SteamGridDB Grid Logo view)
   */
  function initViewSwitcher() {
    if (typeof document.querySelector !== 'function') return;
    const btnBanner = document.querySelector('#btn-view-banner');
    const btnGrid = document.querySelector('#btn-view-grid');
    const gallery = document.querySelector('#banners');
    if (!gallery || !btnBanner || !btnGrid) return;

    const setMode = mode => {
      const isGrid = mode === 'grid';
      if (gallery.classList) gallery.classList.toggle('view-mode-grid', isGrid);
      if (btnBanner.classList) {
        btnBanner.classList.toggle('active', !isGrid);
        btnBanner.setAttribute('aria-pressed', (!isGrid).toString());
      }
      if (btnGrid.classList) {
        btnGrid.classList.toggle('active', isGrid);
        btnGrid.setAttribute('aria-pressed', isGrid.toString());
      }
    };
    const chooseMode = mode => {
      setMode(mode);
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem('hako_view_mode', mode);
      } catch {}
    };

    if (typeof btnBanner.addEventListener === 'function') {
      btnBanner.addEventListener('click', () => chooseMode('banner'));
    }
    if (typeof btnGrid.addEventListener === 'function') {
      btnGrid.addEventListener('click', () => chooseMode('grid'));
    }

    try {
      if (typeof localStorage !== 'undefined') {
        const saved = localStorage.getItem('hako_view_mode');
        // Grid is the default set in index.html.
        if (saved === 'banner') setMode('banner');
      }
    } catch {}
  }
})();
