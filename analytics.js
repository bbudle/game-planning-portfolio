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
    gtag('event', name, parameters);
  }

  function trackResource(event) {
    if (event.defaultPrevented || (event.type === 'auxclick' && event.button !== 1)) return;

    const link = event.target.closest('a[data-portfolio-resource][href]');
    if (!link) return;

    const card = link.closest('.project-card');
    const resourceLabel = (reviewProject && link.dataset.resourceLabel) ||
      link.querySelector('.resource-row__label, .review-entry__game, span')?.textContent.trim();
    send('portfolio_resource_click', {
      resource_type: link.dataset.portfolioResource,
      ...(resourceLabel ? { resource_label: resourceLabel.slice(0, 100) } : {}),
      ...(card || detailProject || reviewProject
        ? { project_id: card?.id ?? detailProject?.id ?? reviewProject.id }
        : {})
    });
  }

  document.addEventListener('click', trackResource);
  document.addEventListener('auxclick', trackResource);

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
