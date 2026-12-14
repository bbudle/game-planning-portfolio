(() => {
  'use strict';

  if (location.origin !== 'https://bbudle.github.io' ||
      !location.pathname.startsWith('/game-planning-portfolio/')) return;

  const measurementId = 'G-Y3EETEX3YK';
  const page = new URL(location.href);
  const projects = window.PORTFOLIO_DATA?.projects ?? [];
  const detailProject = page.pathname.endsWith('/project.html')
    ? projects.find(project => project.id === page.searchParams.get('id'))
    : undefined;
  const reviewProject = page.pathname.endsWith('/reviews.html')
    ? projects.find(project => project.reviewPage === 'reviews.html')
    : undefined;
  const debug = page.searchParams.get('analytics_debug') === '1';

  // Classify this entry independently of GA's session source. Carry a short code
  // across internal pages without restarting campaigns or sharing state across tabs.
  const groups = { basic: '일반용', check: '확인용', submission: '저격용', other: '기타 캠페인' };
  const portfolioRoot = new URL('/game-planning-portfolio/', page);
  const referrer = document.referrer ? new URL(document.referrer) : null;
  const internal = referrer?.href.startsWith(portfolioRoot.href);
  const gamejob = /(^|\.)gamejob\.co\.kr$/i.test(referrer?.hostname || '');
  const readParam = (name) => page.searchParams.get(name)?.trim().toLowerCase() || '';
  const source = readParam('utm_source');
  const medium = readParam('utm_medium');
  const campaign = readParam('utm_campaign');
  const carried = readParam('pf_link');

  function classifyLink() {
    if (campaign === 'check' || (source === 'self' && medium === 'portfolio')) return 'check';
    if (campaign === 'submission' || (source === 'application' && medium === 'portfolio')) return 'submission';
    if (campaign || source || medium) return 'other';
    if (carried === 'gamejob') return 'basic';
    return Object.hasOwn(groups, carried) ? carried : 'basic';
  }
  const linkType = classifyLink();
  const route = linkType === 'basic' && (gamejob || carried === 'gamejob') ? 'gamejob' : linkType;
  const linkContext = {
    content_group: groups[linkType],
    portfolio_link: linkType,
    entry_route: route
  };

  function tagInternalLinks() {
    if (route === 'basic') return;
    for (const link of document.querySelectorAll('a[href^="index.html"], a[href^="project.html"], a[href^="reviews.html"]')) {
      const target = new URL(link.href);
      if (!target.href.startsWith(portfolioRoot.href) || target.searchParams.has('utm_source')) continue;
      target.searchParams.set('pf_link', route);
      link.href = target.href;
    }
  }
  tagInternalLinks();

  // Keep standard campaign attribution and known project IDs in page reports.
  for (const key of new Set(page.searchParams.keys())) {
    if (!/^(utm_(source|medium|campaign|id|content|term)|id)$/.test(key) ||
        (key === 'id' && !detailProject)) {
      page.searchParams.delete(key);
    }
  }
  page.hash = '';

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', measurementId, {
    ...linkContext,
    page_location: page.href,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...(debug ? { debug_mode: true } : {})
  });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);

  function send(name, parameters) {
    gtag('event', name, { ...linkContext, ...parameters });
  }

  // A fresh landing is distinct from a reload, history traversal or internal page change.
  const navigation = performance.getEntriesByType('navigation')[0];
  if (!internal && navigation?.type !== 'reload' && navigation?.type !== 'back_forward') {
    send('portfolio_entry', { resource_label: route === 'gamejob' ? '일반용 · 게임잡' : groups[linkType] });
  }

  const reviewRoot = reviewProject && document.getElementById('app');
  function recordReviewScreen() {
    const screen = reviewRoot.dataset.reviewScreen;
    if (!screen) return;
    const game = reviewRoot.querySelector('.article-game')?.textContent.trim();
    const edition = reviewRoot.querySelector('.edition-tab.selected b')?.textContent.trim();
    const name = game ? [game, edition].filter(Boolean).join(' · ') : '리뷰 탐색';
    send('portfolio_review_view', {
      project_id: reviewProject.id,
      resource_label: name,
      resource_type: game ? 'review' : 'review_list',
      content_id: screen
    });
  }
  if (reviewRoot) {
    recordReviewScreen();
    reviewRoot.addEventListener('review-screen-change', () => {
      tagInternalLinks();
      recordReviewScreen();
    });
  }

  function trackResource(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;

    const link = event.target.closest('a[data-portfolio-resource][href]');
    if (!link) return;

    const card = link.closest('.project-card');
    // Review links to project files retain the same project and content IDs as the card.
    const relatedId = reviewRoot && link.closest('[data-related-project]')?.dataset.relatedProject;
    const related = relatedId && projects.find(p => p.id === relatedId);
    const projectId = card?.id || detailProject?.id || related?.id || reviewProject?.id || 'profile';
    const type = link.dataset.portfolioResource;
    const label = link.dataset.resourceLabel ||
      link.querySelector('.resource-row__label, .nav-link__text, .review-entry__game, span')?.textContent.trim() ||
      link.textContent.replace(/\s*↗\s*$/, '').trim() || type;
    // A PDF may have two display names on the card and the video detail page.
    const pdf = type === 'pdf' && detailProject?.pdfs?.find(item => item.href === link.getAttribute('href'));
    const resourceLabel = pdf?.cardLabel || label;
    send('portfolio_resource_click', {
      project_id: projectId,
      resource_type: type,
      resource_label: resourceLabel.slice(0, 100),
      ...(related ? { source_review: reviewRoot.dataset.reviewScreen } : {}),
      content_id: [projectId, type, resourceLabel].join('/').slice(0, 100)
    });
  }

  document.addEventListener('click', trackResource);
  document.addEventListener('auxclick', trackResource);

  // Enlarging a graphic or following a source is a separate interaction from opening a review.
  if (reviewRoot) {
    reviewRoot.addEventListener('click', (event) => {
      const link = event.target.closest('a[href]');
      if (!link || link.dataset.portfolioResource || event.defaultPrevented) return;
      const image = link.querySelector('img');
      const zoom = image && link.closest('.tech-figure, .evidence-shot, .tech-zoom');
      if (!zoom && !link.matches('.sources a, figcaption a, .timeline a')) return;
      const label = image?.alt || link.textContent.trim();
      send('portfolio_review_interaction', {
        project_id: reviewProject.id,
        content_id: reviewRoot.dataset.reviewScreen,
        resource_type: zoom ? 'image_zoom' : 'reference',
        resource_label: label.slice(0, 100)
      });
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.5) continue;

        const card = entry.target.closest('.project-card');
        send('portfolio_card_view', { project_id: card.id });
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.5 });

    // The cover has a consistent height regardless of the number of resource links.
    document.querySelectorAll('.project-card[id] .project-card__cover').forEach(cover => {
      observer.observe(cover);
    });
  }

  const video = document.querySelector('#detailPlayer video');
  if (detailProject && video) {
    const parameters = { project_id: detailProject.id, resource_type: 'video' };
    video.addEventListener('playing', () => send('portfolio_video_start', parameters), { once: true });
    video.addEventListener('ended', () => send('portfolio_video_complete', parameters), { once: true });
  }
})();
