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
  function projectPage(project) {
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
