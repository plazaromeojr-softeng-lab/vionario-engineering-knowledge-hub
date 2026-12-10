// Project routes share the library's hash navigation and search dialog.
(() => {
  const library = document.getElementById('library');
  const outlet = document.getElementById('projects');
  const tabs = document.querySelectorAll('#primary a');
  const docs = new Map(window.projects.map(project => [project.id, project]));
  const chapters = new Map(window.projects.flatMap(project =>
    project.chapters.map(chapter => [chapter.id, project])));
  const redirects = new Map([
    ['#/dashboard', '#/knowledge'], ['#/timeline', '#/projects'],
    ['#/datum', '#/doc/website'], ['#/doc/integration-review', '#/doc/verification']
  ]);
  const esc = value => String(value).replace(/[&<>"']/g, c =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);
  const link = (title, hash) => `<a href="${esc(hash)}">${esc(title)}</a>`;
  const paragraphs = parts => parts.map(part =>
    `<h3>${esc(part.title)}</h3><p>${esc(part.text)}</p>`).join('');

  const proposalId = "website-improvement-proposal";
  function proposalPage(project) {
    const c = project.chapters.find(item => item.id === proposalId);
    const sections = c.parts.map(part => "<section><h2>" + esc(part.title) + "</h2>" +
      part.text.split(String.fromCharCode(10,10)).map(line => "<p>" + esc(line) + "</p>").join("") +
      (part.title.startsWith("4. Videos") ? "<p>" + link("Open the two video storyboards", "website-proposal/buyer-first.html#storyboard") + "</p>" : "") + "</section>").join("");
    return "<p>" + link("← Vionario Website", "#/doc/" + project.id) + "</p>" +
      "<article class=\"paper detail proposal-reader\"><p class=\"project-status\">" + esc(c.body) + "</p>" +
      "<h1 tabindex=\"-1\">" + esc(c.title) + "</h1>" + sections + "</article>";
  }
  function cleaningStep(workflow, index) {
    const step = workflow[index];
    return `<div class="cleaning-step-copy">
      <p class="cleaning-eyebrow">${esc(step.label)}</p>
      <h3>${esc(step.title)}</h3>
      <p>${esc(step.office)}</p>
      <p class="cleaning-outcome"><strong>Why it helps:</strong> ${esc(step.outcome)}</p>
    </div>
    <details class="cleaning-branch">
      <summary>${esc(step.branch)}</summary><p>${esc(step.answer)}</p>
    </details>`;
  }
  function cleaningWalkthrough(project) {
    const workflow = project.walkthrough;
    return `<section class="cleaning-walkthrough" aria-labelledby="cleaning-walkthrough-title">
      <p class="cleaning-eyebrow">Try the workflow</p>
      <h2 id="cleaning-walkthrough-title">Follow the customer’s booking</h2>
      <p>This example uses a fictional customer. Pick a step below, then open its “What if?” to see what the office does when plans change.</p>
      <div class="cleaning-step-controls" role="group" aria-label="Booking steps">
        ${workflow.map((step,index)=>`<button type="button" data-cleaning-step="${index}" aria-pressed="${index === 0}" aria-controls="cleaning-step-panel">${esc(step.label)}</button>`).join('')}
      </div>
      <div class="cleaning-sr-only" role="status" data-cleaning-status></div>
      <div id="cleaning-step-panel" class="cleaning-step-panel">${cleaningStep(workflow,0)}</div>
    </section>`;
  }
  function handleCleaningStep(event) {
    const button = event.target.closest('[data-cleaning-step]');
    if (!button || !outlet.contains(button)) return;
    const area = button.closest('.cleaning-walkthrough');
    const project = docs.get('cleaning-operations-proposal');
    const index = Number(button.dataset.cleaningStep);
    if (!project?.walkthrough?.[index] || button.getAttribute('aria-pressed') === 'true') return;
    area.querySelectorAll('[data-cleaning-step]').forEach(candidate => {
      candidate.setAttribute('aria-pressed', String(candidate === button));
    });
    area.querySelector('#cleaning-step-panel').innerHTML = cleaningStep(project.walkthrough, index);
    area.querySelector('[data-cleaning-status]').textContent = `${project.walkthrough[index].title}`;
  }
  outlet.addEventListener('click', handleCleaningStep);

  function cleaningEngineering(project, plan) {
    const cards = plan.parts.map(part => `<div class="cleaning-engineering-card">
      <h3>${esc(part.title)}</h3><p>${esc(part.text)}</p>
      ${part.title === 'Tools' ? '<ul class="cleaning-tool-list">' + project.engineeringTools.map(tool =>
        `<li><strong>${esc(tool.label)}</strong><p>${esc(tool.description)}</p>
        ${tool.links ? '<p class="cleaning-tool-sources">' + tool.links.map(source => link(source.title, source.route)).join(' · ') + '</p>' : ''}</li>`).join('') + '</ul>' : ''}
      ${part.title === 'Timeline' ? '<ul>' + project.engineeringTimeline.map(phase =>
        `<li><strong>${esc(phase.label)} · ${esc(phase.time)}</strong><br>${esc(phase.description)}</li>`).join('') + '</ul>' : ''}
    </div>`).join('');
    return `<section class="cleaning-engineering" aria-labelledby="chapter-${esc(plan.id)}">
      <p class="cleaning-eyebrow">Only after team approval</p>
      <h2 id="chapter-${esc(plan.id)}" tabindex="-1">${esc(plan.title)}</h2>
      <p>${esc(plan.body)}</p>
      <div class="cleaning-engineering-grid">${cards}</div>
      <p class="cleaning-engineering-note"><strong>Out of scope for the first demo:</strong> a FieldRoutes replacement, automatic texts or emails, payments, live customer data, and any production deployment.</p>
    </section>`;
  }
  function cleaningProposalPage(project) {
    const [research, example, decision, engineering] = project.chapters;
    const section = c => `<section><h2 id="chapter-${esc(c.id)}" tabindex="-1">${esc(c.title)}</h2><p>${esc(c.body)}</p>${paragraphs(c.parts)}</section>`;
    const rows = project.comparison.map(row => `<div class="cleaning-row">
      <h3>${esc(row.title)}</h3>
      <div><strong>What happens now</strong><p>${esc(row.today)}</p></div>
      <div><strong>What I propose</strong><p>${esc(row.proposed)}</p></div></div>`).join('');
    return `<p>${link('← Project Documentation', '#/projects')}</p>
      <article class="paper detail proposal-reader cleaning-proposal">
      <div class="cleaning-hero">
        <p class="cleaning-eyebrow">Proposal for planning</p>
        <h1 tabindex="-1">${esc(project.pageTitle)}</h1>
        <p>${esc(project.body)}</p>
        <p class="cleaning-badge">${esc(project.status)}</p>
      </div>
      ${section(research)}
      <section><h2>Proposal for each pain point</h2>${rows}</section>
      ${cleaningWalkthrough(project)}
      <section class="cleaning-flow-section"><h2>Follow the flowchart</h2>
      <p>The middle shows the usual path. The side branches show what to do if someone doesn’t reply, a cleaner calls out, or the customer says no.</p>
      <p class="cleaning-flow-action">${link('Open full-size flowchart', project.flowchart)}</p>
      <figure class="cleaning-flow">
        <a href="${esc(project.flowchart)}" aria-label="Open the full-size cleaning workflow diagram"><img width="1400" height="2140" src="${esc(project.flowchart)}" alt="From enquiry to repeat clean. The story immediately below describes the same path and decisions in text."></a>
        <figcaption>Read from the first enquiry down to the next clean.</figcaption>
      </figure></section>
      ${section(example)}
      ${section(decision)}
      ${cleaningEngineering(project, engineering)}
      </article>`;
  }
  function projectPage(project) {
    if (project.id === 'cleaning-operations-proposal') return cleaningProposalPage(project);
    const contents = project.chapters.map(c =>
      `<li>${link(c.title, '#/doc/' + c.id)}</li>`).join('');
    const designBriefId = "website-design-improvement-brief";
    const body = project.chapters.map(c =>
      `<section><h2 id="chapter-${esc(c.id)}" tabindex="-1">${esc(c.title)}</h2>
      <p>${esc(c.body)}</p>${c.id === proposalId ? "<p>" + link("Read the full proposal", "#/doc/" + proposalId) + "</p>" : (c.id === designBriefId ? "<p>" + link("Open the Idea Defense Brief (PDF)", "website-proposal/Vionario-Website-Design-Improvement-Brief.pdf") + "</p>" : "") + paragraphs(c.parts)}</section>`).join('');
    const related = project.links.map(l => `<li>${link(l.title, l.route)}</li>`).join('');
    return `<p>${link('← Project Documentation', '#/projects')}</p>
      <h1 tabindex="-1">${esc(project.pageTitle || project.title)}</h1><p class="project-status">${esc(project.status)}</p><p>${esc(project.body)}</p>
      <div class="project-reader"><nav aria-label="On this page"><h2>On this page</h2><ul>${contents}</ul></nav>
      <article class="paper">${paragraphs(project.parts)}${body}${related ? '<ul>' + related + '</ul>' : ''}</article></div>`;
  }
  function projectList() {
    return '<h1 tabindex="-1">Project Index</h1><label for="project-query">Search projects by name, status or topic</label><input type="search" id="project-query" autocomplete="off"><p id="project-count" role="status"></p><div class="project-grid">' +
      window.projects.map(p => `<article class="paper" data-project="${esc(p.id)}"><h2>${link(p.title, '#/doc/' + p.id)}</h2><p class="project-status">${esc(p.status)}</p><p>${esc(p.body)}</p></article>`).join('') + '</div>';
  }
  function filterProjects(query) {
    const phrase = query.toLowerCase().trim();
    const terms = phrase.split(/\s+/);
    const grid = outlet.querySelector('.project-grid');
    const cards = new Map(Array.from(grid.children, card => [card.dataset.project, card]));
    const ranked = window.projects.map(record => {
      const title = record.title.toLowerCase();
      const hay = JSON.stringify(record).toLowerCase();
      const visible = terms.every(term => hay.includes(term));
      const score = title === phrase ? 3 : title.includes(phrase) ? 2 : terms.every(term => title.includes(term)) ? 1 : 0;
      return {card:cards.get(record.id), visible, score};
    }).sort((a,b) => b.score - a.score);
    let count = 0;
    for (const {card, visible} of ranked) {
      card.hidden = !visible;
      grid.append(card);
      if (visible) count++;
    }
    document.getElementById('project-count').textContent = count === 1 ? '1 project' : count + ' projects';
  }
  outlet.addEventListener('input', event => {
    if (event.target.id === 'project-query') filterProjects(event.target.value);
  });
  outlet.addEventListener('keydown', event => {
    if (event.target.id !== 'project-query') return;
    if (event.key === 'Enter') {
      event.preventDefault();
      outlet.querySelector('[data-project]:not([hidden]) h2 a')?.click();
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.target.value = '';
      filterProjects('');
    }
  });

  window.renderProjectRoute = function (userNavigation) {
    let hash = location.hash;
    if (redirects.has(hash)) {
      hash = redirects.get(hash);
      history.replaceState(null, '', hash);
    }
    const id = hash.startsWith('#/doc/') ? hash.slice(6) : '';
    const project = docs.get(id) || chapters.get(id);
    const showProjects = hash === '#/projects' || !!project;
    library.hidden = showProjects;
    outlet.hidden = !showProjects;
    const primary = document.getElementById('primary');
    const oldTab = primary.querySelector('[aria-current]');
    primary.dataset.on = showProjects ? 'docs' : 'library';
    for (const tab of tabs) {
      if (tab.hash === (showProjects ? '#/projects' : '#/knowledge')) tab.setAttribute('aria-current','page');
      else tab.removeAttribute('aria-current');
    }
    const newTab = primary.querySelector('[aria-current]');
    if (oldTab && newTab !== oldTab) window.moveHubLens?.(oldTab, newTab);
    if (!showProjects) return false;
    const page = id === proposalId ? proposalId : (project?.id || 'list');
    if (outlet.dataset.page !== page) {
      outlet.innerHTML = id === proposalId ? proposalPage(project) : project ? projectPage(project) : projectList();
      outlet.dataset.page = page;
      if (!project) filterProjects('');
    }
    document.title = (id === proposalId ? 'Vionario Website Improvement Proposal' : project?.title || 'Project Documentation') + ' · Vionario Engineering Hub';
    const chapter = document.getElementById('chapter-' + id);
    const heading = chapter || outlet.querySelector('h1');
    if (userNavigation) heading.focus({preventScroll:true});
    if (chapter) chapter.scrollIntoView({block:'start'});
    else window.scrollTo(0, 0);
    return true;
  };
  window.projectSearch = [
    ['Engineering Knowledge Library', '#/knowledge', 'Scenarios, frameworks and templates'],
    ['Project Documentation', '#/projects', 'Project Index and archive directory'],
    ['Vionario Website Improvement Proposal', '#/doc/' + proposalId, 'Team proposal for Home, Services, Work, Contact and video storyboards'],
    ...window.projects.map(p => [p.title, '#/doc/' + p.id, JSON.stringify(p)])
  ].map(([label, hash, text]) => ({
    label, category: hash.startsWith('#/doc/') ? 'Project' : 'Section',
    title: label.toLowerCase(), hay: (label + ' ' + text).toLowerCase(),
    go: () => { location.hash = hash; }
  }));
})();
