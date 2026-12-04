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

  function projectPage(project) {
    const contents = project.chapters.map(c =>
      `<li>${link(c.title, '#/doc/' + c.id)}</li>`).join('');
    const body = project.chapters.map(c =>
      `<section><h2 id="chapter-${esc(c.id)}" tabindex="-1">${esc(c.title)}</h2>
      <p>${esc(c.body)}</p>${paragraphs(c.parts)}</section>`).join('');
    const related = project.links.map(l => `<li>${link(l.title, l.route)}</li>`).join('');
    return `<p>${link('← Project Documentation', '#/projects')}</p>
      <h1 tabindex="-1">${esc(project.pageTitle || project.title)}</h1><p>${esc(project.body)}</p>
      <div class="project-reader"><nav aria-label="On this page"><h2>On this page</h2><ul>${contents}</ul></nav>
      <article>${paragraphs(project.parts)}${body}${related ? '<ul>' + related + '</ul>' : ''}</article></div>`;
  }
  function projectList() {
    return '<h1 tabindex="-1">Project Documentation</h1><div class="project-grid">' +
      window.projects.map(p => `<article><h2>${link(p.title, '#/doc/' + p.id)}</h2><p>${esc(p.body)}</p></article>`).join('') + '</div>';
  }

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
    for (const tab of tabs) {
      if (tab.hash === (showProjects ? '#/projects' : '#/knowledge')) tab.setAttribute('aria-current','page');
      else tab.removeAttribute('aria-current');
    }
    if (!showProjects) return false;
    if (outlet.dataset.page !== (project?.id || 'list')) {
      outlet.innerHTML = project ? projectPage(project) : projectList();
      outlet.dataset.page = project?.id || 'list';
    }
    document.title = (project?.title || 'Project Documentation') + ' · Vionario Engineering Hub';
    const chapter = document.getElementById('chapter-' + id);
    const heading = chapter || outlet.querySelector('h1');
    if (userNavigation) heading.focus({preventScroll:true});
    if (chapter) chapter.scrollIntoView({block:'start'});
    else window.scrollTo(0, 0);
    return true;
  };
  window.projectSearch = [
    ['Engineering Knowledge Library', '#/knowledge', 'Scenarios, frameworks and templates'],
    ['Project Documentation', '#/projects', 'Project directory'],
    ...window.projects.map(p => [p.title, '#/doc/' + p.id, JSON.stringify(p)])
  ].map(([label, hash, text]) => ({
    label, category: hash.startsWith('#/doc/') ? 'Project' : 'Section',
    title: label.toLowerCase(), hay: (label + ' ' + text).toLowerCase(),
    go: () => { location.hash = hash; }
  }));
})();
