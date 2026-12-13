(() => {
  'use strict';
  const data = window.PORTFOLIO_DATA;
  if (!data || !Array.isArray(data.projects)) return;
  const $ = (selector) => document.querySelector(selector);
  const personalStages = ['기획', '프로토타이핑', '테스트 빌드', '출시'];
  const labStages = ['기획', '프로토타이핑', '플레이 검증'];
  const workStages = ['빌드 테스트', '소프트 런칭', '라이브 서비스'];
  const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = (url) => {
    if (!url || typeof url !== 'string') return null;
    const value = url.trim();
    if (/^https:\/\//i.test(value)) return value;
    if (/^(?:\.\/)?(?:assets|docs|media|games)\/[a-zA-Z0-9가-힣_.%() \/-]+$/.test(value) && !value.includes('..')) return value;
    return null;
  };
  const icon = (kind) => kind === 'sheet'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M10 9v12M15 9v12"/></svg>'
    : kind === 'pdf'
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z" fill="currentColor" stroke="none"/></svg>';

  function resourceRow(kind, label, url, projectId, cardLabel = null, buttonLabel = null) {
    const href = safeUrl(url);
    const text = kind === 'pdf' ? `PDF 보기 · ${buttonLabel || label}` : '영상 보기';
    const visibleText = kind === 'pdf' ? (buttonLabel || cardLabel || label || '기획 문서') : text;
    const content = `${icon(kind)}<span class="resource-row__label">${escapeHtml(visibleText)}</span>${kind === 'pdf' && href ? '<span class="resource-row__format" aria-hidden="true">PDF</span>' : ''}`;
    // PDF는 PDF 보기 버튼을 눌렀을 때만 원본 파일을 직접 연다.
    if (kind === 'pdf' && href && (/(?:\.pdf)(?:[?#].*)?$/i.test(href) || /^https:\/\//i.test(href))) {
      const tracking = buttonLabel && cardLabel ? ` data-resource-label="${escapeHtml(cardLabel)}"` : '';
      return `<a class="resource-row" data-portfolio-resource="pdf"${tracking} href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(text)}" aria-label="${escapeHtml(text)} · 새 탭에서 열기">${content}<span class="resource-row__arrow" aria-hidden="true">↗</span></a>`;
    }
    // 영상 보기 버튼은 우리 사이트의 재생 페이지로만 이동한다. (YouTube/외부 임베드 없음)
    if (kind === 'video' && href && /^(?:\.\/)?media\/[a-zA-Z0-9가-힣_%().\/-]+\.(?:mp4|webm|ogv)$/i.test(href)) {
      return `<a class="resource-row" data-portfolio-resource="video" href="project.html?id=${encodeURIComponent(projectId)}" aria-label="${escapeHtml(text)} · 프로젝트 페이지에서 재생">${content}<span class="resource-row__arrow" aria-hidden="true">→</span></a>`;
    }
    return `<div class="resource-row resource-row--pending" title="자료 준비 중" aria-label="${escapeHtml(text)} · 준비 중">${content}<span class="resource-row__pending">준비 중</span></div>`;
  }

  function progress(stage, stageProgress = 1, stages = personalStages) {
    if (stage === null || !Number.isInteger(stage) || stage < 0 || stage >= stages.length) {
      return '<div class="progress progress--unknown"><span>진행 단계 확인 중</span></div>';
    }
    const fraction = Number.isFinite(stageProgress) ? Math.max(0, Math.min(1, stageProgress)) : 1;
    return `<div class="progress" style="--stage-count:${stages.length}" aria-label="진행 단계: ${stages[stage]}${fraction < 1 ? ` 진행 중 (약 ${Math.round(fraction * 100)}%)` : ''}"><div class="progress__stages">${stages.map((s, i) => `<span class="progress__stage ${i===stage?'is-current':''}">${s}</span>`).join('')}</div><div class="progress__track">${stages.map((s,i) => `<span class="progress__segment ${i<=stage?'is-passed':''} ${i===stage?'is-current':''} ${i===stage&&fraction<1?'is-partial':''}" style="--stage-index:${i};--stage-fill:${i<stage?100:i===stage?fraction*100:0}%" title="${s === '라이브 서비스' ? '정식 서비스 및 운영' : s}"></span>`).join('')}</div></div>`;
  }

  function projectCard(project) {
    if (project.reviewPage === 'reviews.html') {
      return `<article class="project-card project-card--empty" id="${escapeHtml(project.id)}">
        <a class="review-collection-link" data-portfolio-resource="review_list" href="reviews.html" aria-label="게임 플레이 리뷰 목록 보기">
          <div class="project-card__cover">
            <div class="project-card__info">
              <div class="project-card__heading"><h3>${escapeHtml(project.title)}</h3><p class="project-card__genre">${escapeHtml(project.genre)}</p></div>
              <p class="project-card__description">${escapeHtml(project.description)}</p>
            </div>
          </div>
          <div class="project-card__resources"><span class="resource-row">${icon('pdf')}<span class="resource-row__label">분석 목록 보기</span><span class="resource-row__arrow" aria-hidden="true">→</span></span></div>
        </a>
      </article>`;
    }
    const isPersonal = ['personal', 'sketch', 'lab'].includes(project.category);
    const hasImage = !!safeUrl(project.image);
    const pdfs = Array.isArray(project.pdfs) ? project.pdfs : [];
    const analysisHref = safeUrl(project.analysis?.href);
    const analysis = analysisHref && /^https:\/\//i.test(analysisHref) ? `<a class="resource-row" data-portfolio-resource="notion" href="${escapeHtml(analysisHref)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(project.analysis.label)} · 노션에서 열기 (새 탭)">${icon('pdf')}<span class="resource-row__label">${escapeHtml(project.analysis.label)}</span><span class="resource-row__arrow" aria-hidden="true">↗</span></a>` : '';
    const rows = pdfs.map((pdf) => resourceRow('pdf', pdf.label, pdf.href, project.id, pdf.cardLabel, pdf.buttonLabel)).join('');
    const video = isPersonal && project.video ? resourceRow('video', project.video.label, project.video.href, project.id) : '';
    const playHref = safeUrl(project.play);
    const play = playHref && /^games\/[a-z0-9-]+\/index\.html$/.test(playHref) ? `<a class="resource-row" data-portfolio-resource="game_play" href="${escapeHtml(playHref)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(project.title)} 직접 플레이 · 새 탭에서 열기">${icon('video')}<span class="resource-row__label">게임 플레이</span><span class="resource-row__arrow" aria-hidden="true">↗</span></a>` : '';
    const tableHref = safeUrl(project.table?.href);
    const localWorkbook = tableHref && /^docs\/[a-zA-Z0-9가-힣_.%() -]+\.xlsx$/i.test(tableHref);
    const table = localWorkbook ? `<a class="resource-row" data-portfolio-resource="data_table" href="${escapeHtml(tableHref)}" download aria-label="${escapeHtml(project.table.label)} · Excel 파일 다운로드">${icon('sheet')}<span class="resource-row__label">${escapeHtml(project.table.label)}</span><span class="resource-row__format" aria-hidden="true">XLSX</span><span class="resource-row__arrow" aria-hidden="true">↓</span></a>` : tableHref && /^https:\/\//i.test(tableHref) ? `<a class="resource-row" data-portfolio-resource="data_table" href="${escapeHtml(tableHref)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(project.table.label)} · Google 스프레드시트에서 열기 (새 탭)">${icon('sheet')}<span class="resource-row__label">${escapeHtml(project.table.label)}</span><span class="resource-row__format" aria-hidden="true">Sheet</span><span class="resource-row__arrow" aria-hidden="true">↗</span></a>` : '';
    const workflow = project.workflow ? resourceRow('pdf', project.workflow.label, project.workflow.href, project.id) : '';
    const resourceCount = pdfs.length + (isPersonal && project.video ? 1 : 0) + (analysis ? 1 : 0) + (play ? 1 : 0) + (table ? 1 : 0) + (workflow ? 1 : 0);
    const paired = resourceCount > 1;
    const coverImage = safeUrl(project.displayImage) || safeUrl(project.image);
    const hoverImage = hasImage ? (safeUrl(project.displayHoverImage) || safeUrl(project.hoverImage)) : null;
    const art = hasImage ? `style="--cover:url('${escapeHtml(coverImage)}');${hoverImage ? `--cover-hover:url('${escapeHtml(hoverImage)}');` : ''}"` : '';
    return `<article class="project-card ${hasImage?'project-card--illustrated':'project-card--empty'} ${hoverImage?'project-card--hover-image':''}" id="${escapeHtml(project.id)}">
      <div class="project-card__cover" ${art}>
        <div class="project-card__info">
          <div class="project-card__heading"><h3>${escapeHtml(project.title)}</h3>
          <p class="project-card__genre">${escapeHtml(project.genre)}</p></div>
          <p class="project-card__description">${escapeHtml(project.description)}</p>
          ${project.role ? `<p class="project-card__role">${project.category === 'work' ? '' : '<span>담당</span> '}${escapeHtml(project.role).replaceAll('·', '&#8288;·&#8288;')}</p>` : ''}
        </div>
        ${(isPersonal || project.category === 'work') && project.showProgress !== false ? progress(project.stage, project.stageProgress, project.category === 'work' ? workStages : project.category === 'lab' ? labStages : personalStages) : ''}
      </div>
      ${rows || video || play || table || workflow ? `<div class="project-card__resources${paired ? ' project-card__resources--paired' : ''}${resourceCount === 3 ? ' project-card__resources--triple' : ''}" aria-label="${escapeHtml(project.title)} 자료">${analysis}${rows}${table}${video}${play}${workflow}</div>` : ''}
    </article>`;
  }

  const sections = {work: '#workCards', personal: '#personalCards', sketch: '#sketchCards', lab: '#labCards'};
  Object.entries(sections).forEach(([category, selector]) => {
    const list = data.projects.filter(p => p.category === category).sort((a,b) => a.order-b.order);
    $(selector).innerHTML = list.length ? list.map(projectCard).join('') : '<p class="cards__empty">아직 등록된 콘텐츠 없음</p>';
  });

  // Show the first two cards and only the third card's heading.
  // On narrow screens the tag can wrap naturally.
  // Only the list scrolls; its section heading and mascot stay in place.
  let measureFrame = 0;
  function sizeLists() {
    cancelAnimationFrame(measureFrame);
    measureFrame = requestAnimationFrame(() => {
      const personal = $('#labCards');
      const third = personal.querySelectorAll('.project-card')[2];
      if (third) {
        const heading = third.querySelector('.project-card__heading');
        const height = Math.ceil(heading.getBoundingClientRect().bottom - personal.getBoundingClientRect().top + personal.scrollTop + 3); 
        document.documentElement.style.setProperty('--cards-window', `${height}px`);
      }
    });
  }
  const measureObserver = new ResizeObserver(sizeLists);
  measureObserver.observe($('#labCards'));
  $('#labCards').querySelectorAll('.project-card').forEach(card => measureObserver.observe(card));
  window.addEventListener('resize', sizeLists);
  if (document.fonts) document.fonts.ready.then(sizeLists);
  sizeLists();

  function renderProfile() {
    const p = data.profile;
    if (!p) return;
    $('#profileName').textContent = p.name;
    $('#profileRole').textContent = p.role;
    $('#profileSlogan').textContent = p.slogan;
    $('#profileIntro').textContent = p.intro;
    $('#careerCompany').textContent = p.career.company;
    $('#careerPeriod').textContent = p.career.period;
    $('#mobileName').textContent = p.name;
    $('#mobileIntro').textContent = p.slogan;
    $('#year').textContent = new Date().getFullYear();
    const record = safeUrl(p.gameRecordUrl);
    const recordLink = $('#recordLink');
    const mobileRecord = $('.intro-mobile__links a');
    if (record) { recordLink.href = record; mobileRecord.href = record; }
    else { recordLink.removeAttribute('href'); recordLink.classList.add('nav-link--disabled'); mobileRecord.removeAttribute('href'); }
    const career = safeUrl(p.careerPdfUrl);
    const careerLink = $('#careerLink');
    if (career) {
      careerLink.href = career;
      careerLink.target = '_blank';
      careerLink.rel = 'noopener noreferrer';
      careerLink.classList.remove('nav-link--disabled');
      careerLink.removeAttribute('aria-disabled');
      careerLink.querySelector('.nav-link__arrow').textContent='↗';
      const mobileCareer = $('#mobileCareer');
      mobileCareer.href = career;
      mobileCareer.target = '_blank';
      mobileCareer.rel = 'noopener noreferrer';
      mobileCareer.textContent = '경력기술서 PDF ↗';
    } else {
      careerLink.removeAttribute('href');
      careerLink.classList.add('nav-link--disabled');
      careerLink.setAttribute('aria-disabled', 'true');
      careerLink.querySelector('.nav-link__arrow').textContent = '준비 중';
      const mobileCareer = $('#mobileCareer');
      mobileCareer.removeAttribute('href');
      mobileCareer.textContent = '경력기술서 준비 중';
    }
  }
  renderProfile();

  const layout = $('#layout');
  const toggle = $('#sidebarToggle');
  const setCollapsed = (collapsed) => {
    layout.classList.toggle('is-collapsed',collapsed);
    toggle.setAttribute('aria-expanded',String(!collapsed));
    toggle.setAttribute('aria-label',collapsed?'사이드바 펼치기':'사이드바 접기');
    toggle.setAttribute('title',collapsed?'사이드바 펼치기':'사이드바 접기');
  };
  setCollapsed(false);
  toggle.addEventListener('click',() => setCollapsed(!layout.classList.contains('is-collapsed')));
})();
