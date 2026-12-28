/**
 * Portfolio V2 Client-Side Router & View Renderer
 * Supports clean URLs (/projects/:slug, /research, /blog/:slug, /arcade, etc.)
 * with History API + browser back/forward navigation.
 */
(function (global) {
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getPortfolioData() {
    return global.PORTFOLIO_DATA || { projects: [], research: { studies: [], interests: [] }, articles: [] };
  }

  function navigateTo(path, push = true) {
    if (!path) return;
    const normalized = path.startsWith('/') ? path : `/${path}`;
    if (push && (global.location.pathname !== normalized || global.location.hash) && global.location.protocol !== 'file:') {
      try {
        global.history.pushState({ path: normalized }, '', normalized);
      } catch (_) {}
    }
    handleRoute(normalized);
  }

  function metadata() {
    const page = global.PORTFOLIO_PAGES[location.pathname];
    const url = new URL(location.pathname, 'https://suryanshxharma.vercel.app').href;
    const image = 'https://suryanshxharma.vercel.app/media/' + (page?.image || 'professional') + '.jpg';
    document.title = page?.title || 'Page unavailable | Suryansh Sharma';
    const description = page?.description || 'Return to the portfolio.';
    document.querySelector('meta[name="description"]').content = description;
    document.querySelector('link[rel="canonical"]').href = url;
    document.querySelector('meta[property="og:type"]').content = page?.type === 'TechArticle' ? 'article' : 'website';
    for (const [key, value] of Object.entries({ title:document.title, description, url, image })) {
      document.querySelectorAll('meta[property="og:' + key + '"],meta[name="twitter:' + key + '"]').forEach(el => el.content = value);
    }
    const schema = document.getElementById('page-schema');
    if (schema) schema.textContent = JSON.stringify({'@context':'https://schema.org','@type':page?.type || 'WebPage',
      url, headline:document.title, description, image, author:{'@id':'https://suryanshxharma.vercel.app/#person'},
      about:page?.repo ? {'@type':'SoftwareSourceCode',codeRepository:page.repo} : undefined});
  }

  function isolateView(open) {
    document.querySelectorAll('body > :not(#v2-page-view):not(dialog):not(script)').forEach(el => el.inert = open);
    global.updatePro3DRunningState?.();
  }

  function closePageView() {
    metadata();
    const view = document.getElementById('v2-page-view');
    if (view) {
      view.hidden = true;
      view.innerHTML = '';
    }
    document.body.classList.remove('v2-view-open');
    isolateView(false);
  }

  function openPageView(html, title) {
    let view = document.getElementById('v2-page-view');
    if (!view) return;
    view.innerHTML = html;
    view.hidden = false;
    document.body.classList.add('v2-view-open');
    isolateView(true);
    metadata();
    view.scrollTop = 0;
    const weather = view.querySelector('#weather');
    if (weather) weather.onchange = () => {
      view.querySelector('.benchmark').innerHTML = renderLander(weather.value);
    };
    const heading = view.querySelector('h1, h2');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }

    // Bind dialog launch buttons inside case studies
    view.querySelectorAll('[data-open-dialog]').forEach((el) => {
      el.addEventListener('click', () => {
        const dId = el.getAttribute('data-open-dialog');
        const dialog = document.getElementById(dId);
        if (dialog) document.querySelector('.btn-dialog-trigger[data-dialog="' + dId + '"]').click();
      });
    });
  }

  function renderLander(condition = 'calm') {
    const rows = global.PORTFOLIO_EVIDENCE.lander.map(row => {
      const [mean, deviation, landings] = row[condition];
      const file = condition === 'calm' ? 'eval_off' : 'eval_wind';
      return `<tr><th scope="row"><a href="https://github.com/suryanshxharma/lunar-lander/blob/main/models/${row.id}/${file}.json">${row.label}</a></th>
        <td>${mean.toFixed(2)} ± ${deviation.toFixed(2)}</td>
        <td><meter min="0" max="50" value="${landings}" aria-label="Successful landings"></meter> ${landings}/50</td></tr>`;
    }).join('');
    return `<table><caption>${condition === 'calm' ? 'Calm' : 'Wind'} · 50 held-out episodes per policy, reward wrapper disabled</caption>
      <thead><tr><th scope="col">Policy</th><th scope="col">Return ± SD</th><th scope="col">Landed</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <p>${condition === 'calm' ? 'Baseline and potential-based PPO both landed every time. The higher return reflects differences beyond simply landing.' : 'With wind, the shaped policy landed twice more than baseline PPO. Both had wide score variation. The two additional landings alone do not establish a reliable advantage.'}</p>`;
  }

  function evidenceFor(slug) {
    const item = global.PORTFOLIO_EVIDENCE.projects[slug];
    if (!item) return '';
    return `<section class="v2-cs-block evidence">
      <h2>Evidence and reproduction</h2>
      ${item.evidence ? `<p>${escapeHtml(item.evidence)}</p>` : ''}
      ${slug === 'lunar-lander-rl' ? `
        <label>Test condition <select id="weather"><option value="calm">Calm</option><option value="wind">Wind</option></select></label>
        <div class="benchmark" aria-live="polite">${renderLander()}</div>
        <h3>Recorded evaluation episodes</h3>
        <div class="runs">${[['reward_hack','Hover bonus','The lander hovers instead of completing the task.'],['fixed_shaping','Potential shaping','The lander descends to the pad.']].map(([file,title,summary]) => `
        <figure><video controls playsinline muted preload="none" poster="/media/${file}.jpg" aria-label="${title} evaluation recording" src="/media/${file}.mp4"></video>
        <figcaption><strong>${title}</strong> · ${summary}</figcaption></figure>`).join('')}</div>` : ''}
      <h3>Reproduce the example</h3>
      <p>${escapeHtml(item.reproduce)}</p>
      ${item.commands ? codeBlock(item.commands) : ''}
      ${item.source ? `<a class="evidence-link" href="${escapeHtml(item.source)}">${escapeHtml(item.label)} ↗</a>` : ''}
    </section>`;
  }

  function renderCaseStudy(project) {
    const details = global.PORTFOLIO_EVIDENCE.projects[project.slug];
    const cs = project.caseStudy;
    const metricsHtml = (cs.evaluation.metrics || [])
      .map((m) => `<div class="v2-metric-card"><span class="v2-metric-label">${escapeHtml(m.label)}</span><strong class="v2-metric-val">${escapeHtml(m.value)}</strong></div>`)
      .join('');
    const componentsHtml = (cs.architecture.components || [])
      .map((c) => `<li>${escapeHtml(c)}</li>`)
      .join('');
    const objectivesHtml = (cs.overview.objectives || [])
      .map((o) => `<li>${escapeHtml(o)}</li>`)
      .join('');
    const limitationsHtml = (cs.limitations || [])
      .map((l) => `<li>${escapeHtml(l)}</li>`)
      .join('');
    const tagsHtml = (project.technologies || [])
      .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
      .join('');

    return `
      <div class="v2-view-shell">
        <div class="v2-view-topbar">
          <button type="button" class="btn btn-sm btn-outline" data-route="/projects">&larr; Back to Projects</button>
          <div class="v2-view-actions">
            ${project.dialogId ? `<button type="button" class="btn btn-sm btn-primary" data-open-dialog="${escapeHtml(project.dialogId)}">Launch Interactive Demo</button>` : ''}
            ${project.githubUrl ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">GitHub Source &nearr;</a>` : ''}
          </div>
        </div>

        <article class="v2-case-study">
          <header class="v2-cs-header">
            <div class="v2-cs-meta">
              <span class="v2-status-pill">${escapeHtml(project.status)}</span>
              <span class="v2-exec-badge">${escapeHtml(project.executionType)}</span>
            </div>
            <h1>${escapeHtml(project.title)}</h1>
            <p class="v2-cs-lead"><strong>Problem</strong> · ${escapeHtml(project.problemStatement)}</p>
            <div class="project-tags">${tagsHtml}</div>
          </header>

          <section class="v2-cs-block">
            <h2>1. Project Overview</h2>
            <p><strong>Motivation:</strong> ${escapeHtml(cs.overview.motivation)}</p>
            <p><strong>Target Users:</strong> ${escapeHtml(cs.overview.targetUsers)}</p>
            <p><strong>Individual Contribution:</strong> ${escapeHtml(cs.overview.contribution)}</p>
            <h3>Objectives</h3>
            <ul>${objectivesHtml}</ul>
          </section>

          <section class="v2-cs-block">
            <h2>2. Engineering &amp; Architecture</h2>
            <p>${escapeHtml(cs.architecture.summary)}</p>
            <ol class="flow">${cs.architecture.diagram.split(/ -> | → /).map(step => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
            ${details?.tradeoff ? `<h3>Technology choices and trade-offs</h3><p>${escapeHtml(details.tradeoff)}</p>` : ''}
            <ul>${componentsHtml}</ul>
          </section>

          <section class="v2-cs-block">
            <h2>3. Implementation &amp; Challenges</h2>
            <p><strong>Core Approach:</strong> ${escapeHtml(cs.implementation.approach)}</p>
            <p><strong>Key Challenge &amp; Solution:</strong> ${escapeHtml(cs.implementation.challenges)}</p>
          </section>

          <section class="v2-cs-block">
            <h2>4. Evaluation &amp; Benchmarks</h2>
            <p><strong>Methodology:</strong> ${escapeHtml(cs.evaluation.methodology)}</p>
            <div class="v2-metrics-grid">${metricsHtml}</div>
          </section>

          <section class="v2-cs-block">
            <h2>5. Limitations</h2>
            <ul>${limitationsHtml}</ul>
          </section>
          ${details ? evidenceFor(project.slug) : '<p>' + escapeHtml(cs.reproducibility) + '</p>'}
        </article>
      </div>
    `;
  }

  function renderResearchPage(slug) {
    const data = getPortfolioData();
    const studies = data.research.studies || [];
    if (slug) {
      const study = studies.find((s) => s.slug === slug);
      if (study) {
        const details = global.PORTFOLIO_EVIDENCE.projects[study.projectSlug];
        return `
          <div class="v2-view-shell">
            <div class="v2-view-topbar">
              <button type="button" class="btn btn-sm btn-outline" data-route="/research">&larr; All Research Studies</button>
              ${study.projectSlug ? `<button type="button" class="btn btn-sm btn-primary" data-route="/projects/${escapeHtml(study.projectSlug)}">View Engineering Case Study</button>` : ''}
            </div>
            <article class="v2-case-study">
              <header class="v2-cs-header">
                <span class="v2-status-pill">${escapeHtml(study.status)} &bull; ${escapeHtml(study.date)}</span>
                <h1>${escapeHtml(study.title)}</h1>
                <p class="v2-cs-lead"><strong>Author:</strong> ${escapeHtml(study.authors)}</p>
              </header>
              ${details?.question ? `<section class="v2-cs-block"><h2>Research question</h2><p>${escapeHtml(details.question)}</p>
                <h3>Working hypothesis</h3><p>${escapeHtml(details.hypothesis)}</p></section>` : ''}
              <section class="v2-cs-block"><h2>Abstract</h2><p>${escapeHtml(study.abstract)}</p></section>
              <section class="v2-cs-block"><h2>Methodology</h2><p>${escapeHtml(study.methodology)}</p></section>
              <section class="v2-cs-block"><h2>Observed Outcomes</h2><p>${escapeHtml(study.outcomes)}</p></section>
              <section class="v2-cs-block"><h2>Limitations &amp; Future Directions</h2><p>${escapeHtml(study.limitations)}</p><p>${escapeHtml(study.futureDirections)}</p></section>
              ${evidenceFor(study.projectSlug)}
              <section class="v2-cs-block"><h2>Project reference</h2><p>${escapeHtml(study.citation)}</p>${study.codeUrl ? `<a href="${escapeHtml(study.codeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Source Code &nearr;</a>` : ''}</section>
            </article>
          </div>
        `;
      }
    }

    const cards = studies
      .map(
        (s) => `
        <article class="v2-research-card">
          <span class="v2-status-pill">${escapeHtml(s.status)}</span>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.abstract)}</p>
          <div class="v2-card-footer">
            <button type="button" class="btn btn-sm btn-outline" data-route="/research/${escapeHtml(s.slug)}">Read Study Details</button>
            ${s.codeUrl ? `<a href="${escapeHtml(s.codeUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-secondary">Code &nearr;</a>` : ''}
          </div>
        </article>`
      )
      .join('');

    return `
      <div class="v2-view-shell">
        <div class="v2-view-topbar">
          <button type="button" class="btn btn-sm btn-outline" data-route="/">&larr; Portfolio Home</button>
        </div>
        <header class="v2-cs-header">
          <span class="v2-status-pill">Academic &amp; Applied AI Research</span>
          <h1>Research Portfolio</h1>
          <p class="v2-cs-lead">${escapeHtml(data.owner.education)}</p>
          <div class="project-tags">${data.research.interests.map(i => '<span class="tag">' + escapeHtml(i) + '</span>').join('')}</div>
        </header>
        <div class="v2-research-grid">${cards}</div>
      </div>
    `;
  }

  function codeBlock(source) {
    const colored = escapeHtml(source).replace(/\b(class|def|return|import|from|True|False|for|in|if|else|while)\b/g, '<b style="color:#f9a8d4">$1</b>');
    return '<pre class="v2-arch-code"><code>' + colored + '</code></pre>';
  }

  function renderBlogPage(slug) {
    const data = getPortfolioData();
    const articles = data.articles || [];
    if (slug) {
      const art = articles.find((a) => a.slug === slug);
      if (art) {
        const bodyHtml = (art.sections || [])
          .map(
            (sec, index) => `
            <section class="v2-cs-block">
              <h2 id="note-${index}">${escapeHtml(sec.heading)}</h2>
              <p>${escapeHtml(sec.body)}</p>
              ${sec.code ? codeBlock(sec.code) : ''}
              ${sec.equation ? '<p role="math">' + escapeHtml(sec.equation) + '</p>' : ''}
              ${sec.image?.startsWith('/pics/') ? '<img loading="lazy" src="' + escapeHtml(sec.image) + '" alt="' + escapeHtml(sec.alt) + '">' : ''}
              ${sec.rows ? '<table>' + sec.rows.map((row,i) => '<tr>' + row.map(cell => i ? '<td>' + escapeHtml(cell) + '</td>' : '<th>' + escapeHtml(cell) + '</th>').join('') + '</tr>').join('') + '</table>' : ''}
            </section>`
          )
          .join('');
        return `
          <div class="v2-view-shell">
            <div class="v2-view-topbar">
              <button type="button" class="btn btn-sm btn-outline" data-route="/blog">&larr; All Engineering Notes</button>
              ${art.relatedProject ? `<button type="button" class="btn btn-sm btn-primary" data-route="/projects/${escapeHtml(art.relatedProject)}">Related Case Study</button>` : ''}
            </div>
            <article class="v2-case-study">
              <header class="v2-cs-header">
                <span class="v2-status-pill">${escapeHtml(art.category)} &bull; ${escapeHtml(art.readingTime)}</span>
                <h1>${escapeHtml(art.title)}</h1>
                <p class="v2-exec-badge">${escapeHtml(art.status)}</p>
                <p class="v2-cs-lead">${escapeHtml(art.summary)}</p>
              </header>
              <nav aria-label="Contents"><ol>${art.sections.map((sec,i) => '<li><a href="#note-' + i + '">' + escapeHtml(sec.heading) + '</a></li>').join('')}</ol></nav>
              ${bodyHtml}
              ${data.research.studies.filter(st => st.projectSlug === art.relatedProject).map(st => '<p>' + escapeHtml(st.citation) + '</p><button class="btn btn-outline" data-route="/research/' + escapeHtml(st.slug) + '">Read the study</button>').join('')}
            </article>
          </div>
        `;
      }
    }

    const cards = articles
      .map(
        (a) => `
        <article class="v2-research-card">
          <span class="v2-status-pill">${escapeHtml(a.category)} &bull; ${escapeHtml(a.readingTime)}</span>
          <h3>${escapeHtml(a.title)}</h3>
          <p>${escapeHtml(a.summary)}</p>
          <div class="v2-card-footer">
            <button type="button" class="btn btn-sm btn-outline" data-route="/blog/${escapeHtml(a.slug)}">Open Note</button>
          </div>
        </article>`
      )
      .join('');

    return `
      <div class="v2-view-shell">
        <div class="v2-view-topbar">
          <button type="button" class="btn btn-sm btn-outline" data-route="/">&larr; Portfolio Home</button>
        </div>
        <header class="v2-cs-header">
          <span class="v2-status-pill">Technical Writing &amp; Engineering Notes</span>
          <h1>Engineering Notes</h1>
          <p class="v2-cs-lead">Short technical notes drawn from the project implementations.</p>
        </header>
        <div class="v2-research-grid">${cards}</div>
      </div>
    `;
  }

  function handleRoute(pathname) {
    const path = (pathname || '/').replace(/\/+$/, '') || '/';
    const data = getPortfolioData();

    document.querySelectorAll('dialog[open]').forEach(el => el.close());
    const [, group, slug] = path.split('/');
    const collections = { projects:data.projects, research:data.research.studies, blog:data.articles };
    if (slug && (!Array.isArray(collections[group]) || !collections[group].some(item => item.slug === slug) || path.split('/').length > 3)) {
      openPageView('<div class="v2-view-shell"><h1>Page unavailable</h1><a href="/" data-route="/">Return to portfolio</a></div>', 'Page unavailable');
      return;
    }
    if (path === '/arcade') {
      closePageView();
      if (typeof global.setPortfolioMode === 'function') {
        global.setPortfolioMode('arcade', false);
      }
      return;
    }

    if (path.startsWith('/projects/')) {
      const slug = path.slice('/projects/'.length);
      const proj = (data.projects || []).find((p) => p.slug === slug);
      if (proj) {
        openPageView(renderCaseStudy(proj), proj.shortTitle);
        return;
      }
    }

    if (path === '/research' || path.startsWith('/research/')) {
      const slug = path.startsWith('/research/') ? path.slice('/research/'.length) : null;
      openPageView(renderResearchPage(slug), 'Research Portfolio');
      return;
    }

    if (path === '/blog' || path.startsWith('/blog/')) {
      const slug = path.startsWith('/blog/') ? path.slice('/blog/'.length) : null;
      openPageView(renderBlogPage(slug), 'Technical Writing');
      return;
    }

    // Standard section routes
    closePageView();

    const sectionMap = {
      '/': 'hero',
      '/about': 'about',
      '/projects': 'projects',
      '/experience': 'experience',
      '/skills': 'skills', '/achievements':'contributions', '/terminal':'terminal', '/contact': 'contact'
    };
    const targetId = location.hash.slice(1) || sectionMap[path];
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.tabIndex = -1;
        el.focus({preventScroll:true});
        el.scrollIntoView({behavior:'instant'});
      }
    }
  }

  function initRouter() {
    metadata();
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && document.body.classList.contains('v2-view-open') && !document.querySelector('dialog[open]')) {
        navigateTo(location.pathname.startsWith('/projects/') ? '/projects' : '/');
      }
    });
    global.addEventListener('popstate', () => {
      handleRoute(global.location.pathname);
    });

    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const note = e.target.closest('a[href^="#note-"]');
      if (note) {
        e.preventDefault();
        document.querySelector(note.hash)?.scrollIntoView();
        return;
      }
      const routeTrigger = e.target.closest('[data-route]');
      if (!routeTrigger) return;
      const targetPath = routeTrigger.getAttribute('data-route');
      if (targetPath) {
        e.preventDefault();
        navigateTo(targetPath);
      }
    });

    // Handle initial URL on load (only if non-root path)
    if (global.location.hash || global.location.pathname !== '/') {
      handleRoute(global.location.pathname);
    }
  }

  global.PortfolioRouter = {
    init: initRouter,
    navigate: navigateTo,
    close: closePageView,
    handleRoute
  };
})(window);
