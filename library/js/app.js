/* Vionario Engineering Knowledge Hub — application script (vanilla JS, no dependencies).
   Routing: #/s/<SCENARIO-ID>[/<tab>], #/f/<framework-id>, #/r/<reference-id>. */
(function () {
'use strict';
const H = window.HUB, $ = id => document.getElementById(id);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const cats = H.cats, fws = H.frameworks, refs = H.refs, gates = H.gates;
const items = [...H.scenariosA, ...H.scenariosB].map(s => ({ ...s, cat: cats.findIndex(c => c.code === s.id.slice(0, 3)) }));
const byId = Object.fromEntries(items.map(s => [s.id, s]));
const fwById = Object.fromEntries(fws.map(f => [f.id, f]));
const refById = Object.fromEntries(refs.map(r => [r.id, r]));
fws.forEach(f => { f.scenarios = items.filter(s => s.fw === f.id); });
const TABS = [['overview', 'Overview'], ['workflow', 'Workflow'], ['roles', 'Roles & tools'], ['deliver', 'Deliverables & QA'], ['approvals', 'Approvals'], ['checklist', 'Checklist']];
const icons = ['<path d="M8 3h8l3 3v15H5V3h3m0 5h8m-8 5h8m-8 4h5"/>', '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18m-14-2h1"/>', '<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>', '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h9v9M6 9v9h9"/>', '<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>', '<rect x="4" y="3" width="16" height="8" rx="2"/><rect x="4" y="13" width="16" height="8" rx="2"/><path d="M8 7h1m-1 10h1m4-10h4m-4 10h4"/>'];
const svg = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const TITLE = 'Vionario — Engineering Knowledge Hub';

let filter = -1, query = '', route = { type: 'ref', id: 'getting-started' }, userNav = false;
const openGates = new Set();

/* ---------- storage (personal reading aid only) ---------- */
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable: ticks last for this page view only */ } }
};
const mem = {};
const chkKey = id => 'vionario-ekh-v1:check:' + id;
const getChecked = id => new Set(store.get(chkKey(id)) || mem[id] || []);
const saveChecked = (id, set) => { mem[id] = [...set]; store.set(chkKey(id), [...set]); };

/* ---------- search ---------- */
function rank(hay, title, tokens) {
  let score = 0;
  for (const t of tokens) {
    if (!hay.includes(t)) return -1;
    score += title.includes(t) ? 3 : 1;
  }
  return score;
}
const tokenize = q => q.toLowerCase().split(/[^a-z0-9&+.-]+/).filter(Boolean);
const scenHay = s => `${s.id} ${s.t} ${cats[s.cat].name} ${fwById[s.fw].name} ${s.kw} ${s.sum}`.toLowerCase();
function searchScenarios(q, cat) {
  const tokens = tokenize(q);
  const pool = items.filter(s => cat === -1 || s.cat === cat);
  if (!tokens.length) return pool;
  return pool.map(s => ({ s, r: rank(scenHay(s), (s.id + ' ' + s.t).toLowerCase(), tokens) })).filter(x => x.r >= 0).sort((a, b) => b.r - a.r).map(x => x.s);
}

/* ---------- routing ---------- */
function parseHash() {
  const p = location.hash.slice(1).split('/').filter(Boolean);
  if (p[0] === 's' && p[1] && byId[p[1].toUpperCase()]) return { type: 's', id: p[1].toUpperCase(), tab: TABS.some(t => t[0] === p[2]) ? p[2] : 'overview' };
  if (p[0] === 'f' && fwById[p[1]]) return { type: 'f', id: p[1] };
  if (p[0] === 'r' && refById[p[1]]) return { type: 'r', id: p[1] };
  return { type: 'r', id: 'getting-started', fallback: true };
}
const href = r => r.type === 's' ? `#/s/${r.id}${r.tab && r.tab !== 'overview' ? '/' + r.tab : ''}` : `#/${r.type}/${r.id}`;
function render() {
  if (window.renderProjectRoute?.(userNav)) { userNav = false; return; }
  route = parseHash();
  const gateId = location.hash.split('/')[4];
  if (route.type === 's' && route.tab === 'workflow' && gates.some(g => g.id === gateId)) {
    selectedGates.set(route.id, gateId);
  }
  if (route.type === 's' && filter !== -1) filter = byId[route.id].cat;
  renderMenu(); renderResults(); renderRefs(); renderDetail();
  if (userNav) {
    userNav = false;
    const t = $('detailTitle');
    if (route.fallback) $('search').focus({preventScroll:true});
    else if (t) t.focus({ preventScroll: true });
    if (!route.fallback && innerWidth <= 1050) $('detail').scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
  }
}

/* ---------- sidebar ---------- */
function renderMenu() {
  const all = [['All scenarios', -1, '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>'], ...cats.map((c, i) => [c.name, i, icons[c.icon]])];
  $('categories').innerHTML = all.map(([name, i, ic]) => `<button type="button" data-filter="${i}" class="${filter === i ? 'active' : ''}" aria-pressed="${filter === i}">${svg(ic)}<span>${esc(name)}</span></button>`).join('');
}
function renderRefs() {
  let last = '', out = '';
  for (const r of refs) {
    if (r.group !== last) { out += `<div class="section-label sub">${esc(r.group)}</div>`; last = r.group; }
    const active = (route.type === 'r' && route.id === r.id) || (route.type === 'f' && r.id === 'core-frameworks');
    out += `<a class="guide-link${active ? ' active' : ''}" href="#/r/${r.id}"${active ? ' aria-current="page"' : ''}>${svg('<path d="M4 4h12l4 4v12H4zM8 10h8m-8 4h8"/>')}<span>${esc(r.title)}</span></a>`;
  }
  $('references').innerHTML = out;
}

/* ---------- directory ---------- */
function renderResults() {
  const res = searchScenarios(query, filter);
  $('resultTitle').textContent = filter === -1 ? 'Scenario library' : cats[filter].name;
  $('resultCount').textContent = query || filter !== -1 ? (res.length === 1 ? '1 result' : `${res.length} results`) : `${items.length} scenarios`;
  $('results').innerHTML = res.length ? res.map(s => {
    const cur = route.type === 's' && route.id === s.id;
    return `<a class="scenario${cur ? ' selected' : ''}" href="#/s/${s.id}"${cur ? ' aria-current="page"' : ''}><span class="sc-body"><strong>${esc(s.t)}</strong><small>${s.id} · ${esc(cats[s.cat].name)}</small></span><span class="arrow" aria-hidden="true">↗</span></a>`;
  }).join('') : '<div class="no-results">No matching scenarios. Try a broader term, such as migration, website or backup. If nothing fits, read “Unrecognized client scenarios”.</div>';
}

/* ---------- shared renderers ---------- */
const ul = a => `<ul class="simple-list">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const ol = a => `<ol class="simple-list steps">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
const table = t => `<div class="tbl-wrap"><table class="tbl"><thead><tr>${t.head.map(h => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr>${r.map((c, i) => i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const sec = (title, inner) => `<section class="sec-block"><h3 class="sec">${esc(title)}</h3>${inner}</section>`;
const dedupe = a => [...new Set(a)];

function gateAccordion(prefix, rowFor) {
  return `<div class="gate-tools"><button type="button" class="print-btn" data-gates="open">Expand all</button> <button type="button" class="print-btn" data-gates="close">Collapse all</button></div><ol class="flow gates">${gates.map(g => {
    const row = rowFor(g), id = `gb-${prefix}-${g.id}`, key = `${prefix}-${g.id}`, open = openGates.has(key);
    return `<li data-gate="${g.id}"><i class="node" aria-hidden="true"></i><div><button type="button" class="gate-toggle" aria-expanded="${open}" aria-controls="${id}" data-key="${key}"><strong>${g.id} · ${esc(g.name)}</strong><span>${esc(row.summary)}</span></button><div class="gate-body" id="${id}"${open ? '' : ' hidden'}>${row.body}</div></div></li>`;
  }).join('')}</ol>`;
}
function gateCommon(g) {
  return `<h4>Evidence to pass this gate</h4><p>${esc(g.evidence)}</p><h4>Stop when</h4><p>${esc(g.stop)}</p>${g.report ? `<p class="report">${esc(g.report)}</p>` : ''}`;
}
function blocksHtml(bl) {
  return bl.map(b => {
    let h = '';
    if (b.h) h += `<h3 class="sec">${esc(b.h)}</h3>`;
    if (b.p) h += `<p>${esc(b.p)}</p>`;
    if (b.caseLink) {
      const prefix = window.renderProjectRoute ? '' : '../index.html';
      h += `<p><a href="${prefix}#/doc/${esc(b.caseLink.id)}">${esc(b.caseLink.label)}</a></p>`;
    }
    if (b.gates) h += gatesTable() + `<h3 class="sec">Gate details</h3>` + gateAccordion('master', g => ({ summary: g.ask, body: `<p class="gate-meta">Responsible: ${esc(g.who)}</p>${gateCommon(g)}` }));
    if (b.ol) h += ol(b.ol);
    if (b.ul) h += ul(b.ul);
    if (b.table) h += table(b.table);
    if (b.note) h += `<p class="notice">${esc(b.note)}</p>`;
    return h;
  }).join('');
}
function gatesTable() {
  return table({ head: ['Gate', 'Stage', 'What must happen', 'Who is responsible'], rows: gates.map(g => [g.id, g.name, g.ask, g.who]) });
}

/* ---------- detail dispatch ---------- */
function renderDetail() {
  let html = '', title = '';
  if (route.type === 's') { const s = byId[route.id]; html = scenarioPage(s); title = s.t; }
  else if (route.type === 'f') { const f = fwById[route.id]; html = frameworkPage(f); title = f.name; }
  else { const r = refById[route.id]; html = refPage(r); title = r.title; }
  $('detail').innerHTML = `<div class="appear">${html}</div>`;
  document.title = `${title} · ${TITLE}`;
  wireDetail();
}

/* ---------- reference pages ---------- */
function refPage(r) {
  let body = '';
  if (r.special === 'frameworks') body = frameworksOverview();
  else if (r.special === 'templates') body = templatesPage();
  else if (r.special === 'policy') body = policyPage();
  else body = blocksHtml(r.blocks);
  return `<div class="eyebrow">Field reference</div><h2 id="detailTitle" tabindex="-1">${esc(r.title)}</h2><p>${esc(r.sum)}</p>${r.special ? '' : `<button type="button" class="print-btn" data-print>Print this page</button>`}${body}${r.special === 'frameworks' || r.special === 'policy' ? '<button type="button" class="print-btn" data-print>Print this page</button>' : ''}`;
}
function frameworksOverview() {
  return `<p>Every scenario maps to exactly one primary reusable framework. Each framework adapts the same seven gates (G1–G7). Select a framework to see its gate-by-gate activities.</p><ul class="fw-list">${fws.map(f => `<li><a href="#/f/${f.id}"><strong>${esc(f.name)}</strong><span>${esc(f.track)} · ${f.scenarios.length} scenario${f.scenarios.length === 1 ? '' : 's'}</span></a><p>${esc(f.purpose)}</p><p class="fw-sc">${f.scenarios.map(s => `<a href="#/s/${s.id}">${s.id}</a>`).join(' ')}</p></li>`).join('')}</ul>`;
}
function policyPage() {
  return `<p class="notice">${esc('Framework V1.1 is the approved standard. Handbook V1.2 is marked “CTO review draft”. The hub does not resolve the questions below; it follows the safest reading and asks the CTO to confirm.')}</p>${table({ head: ['Topic', 'Question for CTO confirmation'], rows: H.policyQuestions })}`;
}
function templatesPage() {
  return `<p class="notice">Never put passwords, tokens, private documents or client data in a report. Report confirmed facts only.</p>${H.templates.map(t => `<section class="sec-block"><h3 class="sec">${esc(t.name)}</h3><p>${esc(t.note)}</p><pre class="tpl" id="tpl-${t.id}" tabindex="0">${esc(t.text)}</pre><button type="button" class="print-btn" data-copy="${t.id}">Copy template</button> <span class="copied" id="copied-${t.id}" role="status"></span></section>`).join('')}<h3 class="sec">Completion checklists</h3><p>Each scenario page ends with a checklist. Ticks are saved only in your browser and are a personal reading aid. They are not official project approvals.</p>`;
}

/* ---------- framework page ---------- */
function frameworkPage(f) {
  const g = x => f.gates[x] || [];
  return `<div class="meta"><span class="dot"></span><span>Core framework · ${esc(f.track)}</span></div><h2 id="detailTitle" tabindex="-1">${esc(f.name)}</h2><p>${esc(f.purpose)}</p><button type="button" class="print-btn" data-print>Print this page</button>
  ${sec('When to use this framework', ul(f.use) + `<p><strong>Not for:</strong> ${esc(f.notFor)}</p>`)}
  ${sec('Scenarios that use this framework', `<ul class="fw-sc-list">${f.scenarios.map(s => `<li><a href="#/s/${s.id}">${esc(s.t)}</a> <small>${s.id}</small><br><small class="why">${esc(s.why)}</small></li>`).join('')}</ul>`)}
  ${sec('Gate-by-gate activities', gateAccordion('fw-' + f.id, gt => ({ summary: gt.ask, body: `<p class="gate-meta">Responsible: ${esc(gt.who)}</p><h4>Standard activities</h4>${ul(g(gt.id))}${gateCommon(gt)}` })))}
  ${sec('Proportionate process for lightweight work', `<p>${esc(f.light)}</p><p class="notice">Lightweight never means skipping CTO approval, independent QA, human acceptance or separate release authorization.</p>`)}
  ${sec('Roles and responsibilities', table({ head: ['Role', 'In this framework'], rows: f.roles }))}
  ${sec('Tools and authorized working environments', ul(f.tools) + `<p><strong>Environment:</strong> ${esc(f.env)}</p>`)}
  ${sec('Required deliverables', ul(f.deliver))}
  ${sec('QA and acceptance criteria', ul(f.qa))}
  ${sec('Escalate when', ul(f.esc))}`;
}

/* ---------- scenario page ---------- */
const UNIVERSAL_CHECK = [
  ['G1', 'G1 Plan: the assignment brief, scope, exclusions and measurable acceptance criteria are agreed with Management and the CTO.'],
  ['G2', 'G2 Design: the CTO approved the design or fix plan, test plan and rollback plan, and R1 Project Plan was sent.'],
  ['G3', 'G3 Build: work was done only in the authorized environment, the candidate is identified and marked implemented, not accepted.'],
  ['G4', 'G4 Check: independent review of the exact candidate is done, failed or skipped checks are recorded honestly and R2 was sent.'],
  ['G5', 'G5 Accept: the business owner and CTO recorded accepted, conditionally accepted or withheld for the exact reviewed candidate.'],
  ['G6', 'G6 Launch: the CTO gave separate release authorization, a fresh backup and rollback were verified, live checks passed and R3 was sent.'],
  ['G7', 'G7 Maintain: a maintenance owner is named and documentation and known limitations are up to date.'],
  [null, 'Daily Discord report was sent on every active day (under 2,000 characters, facts only).']
];
function checklistFor(s) {
  const uni = UNIVERSAL_CHECK.map(([g, t], i) => ({ key: 'u' + i, gate: g, text: t }));
  const own = s.chk.map((c, i) => { const [g, ...t] = c.split('|'); return { key: 's' + i, gate: g, text: t.join('|') }; });
  return { uni, own };
}
function nextStep(s) {
  const done = getChecked(s.id), { uni, own } = checklistFor(s), all = [...uni, ...own];
  for (const g of gates) { if (all.some(i => i.gate === g.id && !done.has(i.key))) return g; }
  return null;
}
function nextBoxHtml(s) {
  const g = nextStep(s);
  if (!g) return '<p class="next-text"><strong>Every checklist item is ticked.</strong> Remember that ticking is a personal reading aid. Official gate decisions are recorded in the assignment report, not here.</p>';
  const i = gates.indexOf(g);
  return `<p class="next-text"><strong>What should I do next?</strong> ${g.id} ${esc(g.name)}: ${esc(s.g[i])}</p><button type="button" class="print-btn" data-open-gate="${g.id}">Show ${g.id} details</button>`;
}
function estimatedEffort(id) {
  const hours = H.effortHours[id];
  const rows = gates.map((gate, i) => [gate.id + ' · ' + gate.name, hours[i] + 'h']);
  return sec('Estimated effort', '<div class="effort">' + table({head: ['Gate', 'Person-hours'], rows}) +
    '</div><p>Draft hands-on person-hours for a normally scoped assignment. These planning estimates do not measure performance or specify elapsed time, a deadline or an SLA. G5 covers review and acceptance effort and excludes approval waits. G7 covers the first maintenance check only.</p>');
}

const selectedGates = new Map();
function scenarioGates(s, rowFor) {
  const selected = selectedGates.get(s.id) || 'G1';
  const buttons = gates.map((g,i) => `<button type="button" data-select-gate="${g.id}" aria-pressed="${selected === g.id}" aria-controls="card-${g.id}"><strong>${g.id} ${esc(g.name)}</strong><span class="gate-estimate">Est. ${H.effortHours[s.id][i]}h</span></button>`).join('');
  const cards = gates.map((g,i) => {
    const row = rowFor(g), timing = s.timing?.[i];
    const factors = timing ? `<dl class="timing"><dt>Scope assumption</dt><dd>${esc(timing.scope)}</dd><dt>What changes the effort</dt><dd>${esc(timing.effort)}</dd><dt>Calendar wait</dt><dd>${esc(timing.wait)}</dd></dl>` : '';
    return `<section class="gate-card" id="card-${g.id}" data-gate="${g.id}" aria-labelledby="title-${g.id}" ${selected === g.id ? '' : 'hidden'}>
      <h3 id="title-${g.id}">${g.id} · ${esc(g.name)}</h3>
      <div class="estimate-banner"><div><span class="estimate-label">Estimated hands-on effort</span><strong class="estimate-value">${H.effortHours[s.id][i]}h</strong></div><p>Draft planning estimate, not a delivery date.</p></div>
      <p>Range not yet validated.</p>${factors}<button type="button" class="print-btn" data-copy-gate="${g.id}">Copy link to this gate</button><span class="copied" role="status"></span><p>${esc(row.summary)}</p>${row.body}</section>`;
  }).join('');
  return `<div class="gatebar glass" role="group" aria-label="Select a workflow gate">${buttons}</div>${cards}`;
}
function selectScenarioGate(id, enteringWorkflow = false) {
  const buttons = [...document.querySelectorAll('[data-select-gate]')];
  const previous = buttons.find(b => b.getAttribute('aria-pressed') === 'true');
  selectedGates.set(route.id, id);
  history.replaceState(null, '', `#/s/${route.id}/workflow/${id}`);
  buttons.forEach(b => {
    const on = b.dataset.selectGate === id;
    b.setAttribute('aria-pressed', String(on));
    $(b.getAttribute('aria-controls')).hidden = !on;
    if (on && (previous !== b || enteringWorkflow)) {
      window.hubCue?.('gate');
      window.moveHubLens?.(previous, b);
    }
  });
}

function scenarioPage(s) {
  const f = fwById[s.fw], cat = cats[s.cat], tab = route.tab || 'overview';
  const rel = (s.rel || []).map(id => byId[id]).filter(Boolean);
  const panels = {
    overview: sec('When to use this framework', ul(s.use) + `<p><strong>Not this scenario:</strong> ${esc(s.not)}</p><p><strong>Core framework:</strong> <a href="#/f/${f.id}">${esc(f.name)}</a>. ${esc(s.why)}</p><p>${esc(f.purpose)}</p>`)
      + sec('Required information and prerequisites', ul(s.info) + ul(['A named human owner and an approved assignment brief (G1).', 'Authorized access to the environment you will use. Access you were given is not the same as authority to change it.', 'A private copy or separate workspace. The live product stays untouched until G6.']))
      + (s.reviewTask ? sec('Prepare review evidence', `<p>${esc(s.reviewTask)}</p>`) : '')
      + (s.light ? sec('Keeping it proportionate', `<p>${esc(f.light)}</p><p class="notice">Lightweight never means skipping CTO approval, independent QA, human acceptance or separate release authorization.</p>`) : '')
      + (rel.length ? sec('Related scenarios', `<ul class="fw-sc-list">${rel.map(r => `<li><a href="#/s/${r.id}">${esc(r.t)}</a> <small>${r.id}</small></li>`).join('')}</ul>`) : ''),
    workflow: sec('Workflow', `<div class="next-box" data-next>${nextBoxHtml(s)}</div><p>G5 covers review work and excludes the wait for approval. G7 covers the first maintenance cycle only. Track ongoing support separately. Select a gate for what to do in this scenario, the standard activities of the ${esc(f.name)} framework, the evidence needed and when to stop.</p>`
      + (s.gateHandoffs ? '<p>Track dependencies such as content delivery, access and approval waits separately from hands-on effort. Use the <a href="#/r/templates">report templates</a> for R1, R2 and R3.</p>' : '')
      + scenarioGates(s, g => {
        const i = gates.indexOf(g);
        const handoff = s.gateHandoffs?.[g.id];
        if (handoff) {
          const body = `<p class="gate-meta">Responsible: ${esc(g.who)}</p>
            <h4>Prerequisites</h4><p>${esc(handoff.prerequisites)}</p>
            <h4>Actions</h4>${ol(f.gates[g.id])}
            <h4>Hand off</h4><p>${esc(handoff.artifact)}</p>
            <h4>Pass criteria</h4><p>${esc(handoff.pass)}</p>`;
          return { summary: s.g[i], body };
        }
        return { summary: s.g[i], body: `<p class="gate-meta">Responsible: ${esc(g.who)}</p><h4>Standard activities (${esc(f.name)})</h4>${ul(f.gates[g.id] || [])}${gateCommon(g)}` };
      })) + estimatedEffort(s.id),
    roles: sec('Roles and responsibilities', `<p>${esc(s.role)}</p>${table({ head: ['Role', 'Responsibility'], rows: f.roles.concat([['Claude Code / ChatGPT / Codex', 'AI assistants help build, plan and independently review. People decide and accept; only the CTO authorizes release.']]) })}`)
      + sec('Tools and authorized working environments', ul(dedupe((s.tools || []).concat(f.tools))) + `<p><strong>Environment:</strong> ${esc(f.env)}</p><p class="notice">Installed tools never grant permission. Work in local, private staging or separate workspaces; production only at G6 with CTO authorization.</p>`),
    deliver: sec('Required deliverables', ul(dedupe((s.del || []).concat(f.deliver))))
      + sec('QA and acceptance criteria', ul(dedupe((s.qa || []).concat(f.qa))) + '<p class="notice">Independent QA, human acceptance and release authorization are three separate decisions. Acceptance is not permission to release.</p>')
      + sec('Reports', table({ head: ['Report', 'When'], rows: [['Daily Discord report', 'Every active day'], ['R1 Project Plan', 'After G2'], ['R2 Progress & Quality', 'After G4'], ['R3 Release & Handover', 'After G6']] }) + '<p>Templates are in <a href="#/r/templates">Templates & checklists</a>.</p>'),
    approvals: sec('Approval and escalation boundaries', `<div class="bound"><h4>You may, within the approved assignment</h4>${ul(H.boundaries.may)}<h4>Needs approval before you act</h4>${ul(H.boundaries.needs)}<h4>Stop and escalate</h4>${ul(H.boundaries.stop)}</div>`)
      + sec('Escalate in this scenario when', ul(dedupe((s.esc || []).concat(f.esc))) + '<p>How to escalate, and what to do in an emergency or when the CTO is away, is in <a href="#/r/escalation">Escalation & emergency</a> and <a href="#/r/cto-absence">CTO absence & delegated authority</a>.</p>')
      + sec('Who decides at each gate', table({ head: ['Gate', 'Who is responsible'], rows: gates.map(g => [`${g.id} ${g.name}`, g.who]) })),
    checklist: checklistPanel(s)
  };
  return `<div class="meta"><span class="dot"></span><span>${esc(cat.name)}</span><span>·</span><span>${s.id}</span><span>·</span><a href="#/f/${f.id}">${esc(f.name)}</a></div>
  <h2 id="detailTitle" tabindex="-1">${esc(s.t)}</h2><p>${esc(s.sum)}</p>
  <div class="detail-tabs" role="tablist" aria-label="Scenario sections">${TABS.map(([k, n]) => `<button type="button" role="tab" id="tab-${k}" aria-selected="${tab === k}" aria-controls="panel-${k}" tabindex="${tab === k ? 0 : -1}" data-tab="${k}">${n}</button>`).join('')}</div>
  ${TABS.map(([k, n]) => `<div role="tabpanel" id="panel-${k}" aria-labelledby="tab-${k}" class="tabpanel" data-panel="${k}"${tab === k ? '' : ' hidden'}><h3 class="print-only">${n}</h3>${panels[k]}</div>`).join('')}
  <p class="notice">Practical activities are working guidance prepared for CTO review. Gate requirements follow Framework V1.1; Handbook V1.2 is draft guidance. Checklist ticks are personal reading aids, not project approvals.</p>
  <button type="button" class="print-btn" data-print>Print this scenario</button>`;
}
function checklistPanel(s) {
  const done = getChecked(s.id), { uni, own } = checklistFor(s), total = uni.length + own.length;
  const row = i => `<li><label><input type="checkbox" data-key="${i.key}"${done.has(i.key) ? ' checked' : ''}><span>${esc(i.text)}</span></label></li>`;
  return sec('Completion checklist', `<p class="notice">A personal reading aid, saved only in this browser. It is not an official approval and does not record a gate decision.</p><div class="next-box" data-next>${nextBoxHtml(s)}</div><p class="progress"><span id="progress" role="status">${done.size} of ${total} ticked</span> <button type="button" class="print-btn" data-reset>Clear my ticks</button></p><h4>For this scenario</h4><ul class="checklist">${own.map(row).join('')}</ul><h4>Governance checkpoints (every scenario)</h4><ul class="checklist">${uni.map(row).join('')}</ul>`);
}

/* ---------- detail wiring ---------- */
function wireDetail() {
  const d = $('detail');
  d.querySelectorAll('[data-select-gate]').forEach(b => b.onclick = () => selectScenarioGate(b.dataset.selectGate));
  d.querySelectorAll('[data-print]').forEach(b => b.onclick = () => window.print());
  d.querySelectorAll('.gate-toggle').forEach(b => b.onclick = () => toggleGate(b));
  d.querySelectorAll('[data-gates]').forEach(b => b.onclick = () => {
    const open = b.dataset.gates === 'open';
    d.querySelectorAll('.gate-toggle').forEach(t => setGate(t, open));
  });
  d.querySelectorAll('[data-copy-gate]').forEach(button => {
    button.onclick = () => {
      const url = new URL(location.href);
      url.hash = `/s/${route.id}/workflow/${button.dataset.copyGate}`;
      copyText(url.href, button.nextElementSibling, url.href);
    };
  });
  d.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copyTemplate(b.dataset.copy));
  const tabs = [...d.querySelectorAll('[data-tab]')];
  tabs.forEach((t, i) => {
    t.onclick = () => setTab(t.dataset.tab);
    t.onkeydown = e => {
      const k = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (k === undefined) return;
      e.preventDefault();
      const n = tabs[(k + tabs.length) % tabs.length]; setTab(n.dataset.tab); n.focus();
    };
  });
  if (route.type === 's') {
    d.querySelectorAll('input[data-key]').forEach(c => c.onchange = () => {
      const s = byId[route.id], set = getChecked(s.id);
      c.checked ? set.add(c.dataset.key) : set.delete(c.dataset.key);
      saveChecked(s.id, set); updateProgress(s);
    });
    const reset = d.querySelector('[data-reset]');
    if (reset) reset.onclick = () => {
      if (!confirm('Clear all of your ticks for this scenario?')) return;
      const s = byId[route.id]; saveChecked(s.id, new Set());
      d.querySelectorAll('input[data-key]').forEach(c => c.checked = false); updateProgress(s);
    };
    d.querySelectorAll('[data-next]').forEach(wireNext);
  }
}
function wireNext(box) {
  box.querySelectorAll('[data-open-gate]').forEach(b => b.onclick = () => {
    const enteringWorkflow = route.tab !== 'workflow';
    setTab('workflow', false);
    selectScenarioGate(b.dataset.openGate, enteringWorkflow);
    const target = $('detail').querySelector(`[data-select-gate="${b.dataset.openGate}"]`);
    target.scrollIntoView({block:'nearest',behavior:reduced()?'auto':'smooth'});
    target.focus({preventScroll:true});
  });
}
function updateProgress(s) {
  const total = $('detail').querySelectorAll('input[data-key]').length, n = getChecked(s.id).size;
  const p = $('progress'); if (p) p.textContent = `${n} of ${total} ticked`;
  $('detail').querySelectorAll('[data-next]').forEach(b => { b.innerHTML = nextBoxHtml(s); wireNext(b); });
}
function setGate(btn, open) {
  btn.setAttribute('aria-expanded', open);
  const body = $(btn.getAttribute('aria-controls')); if (body) body.hidden = !open;
  open ? openGates.add(btn.dataset.key) : openGates.delete(btn.dataset.key);
}
function toggleGate(btn) { setGate(btn, btn.getAttribute('aria-expanded') !== 'true'); }
function setTab(name, sound = true) {
  if (sound && route.tab !== name) window.hubCue?.('page');
  const d = $('detail');
  d.querySelectorAll('[data-tab]').forEach(t => { const on = t.dataset.tab === name; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
  d.querySelectorAll('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== name);
  route.tab = name;
  try { history.replaceState(null, '', href(route)); } catch (e) { /* file:// restrictions: link simply stays on the current tab hash */ }
}
function copyTemplate(id) {
  const text = $('tpl-' + id).textContent, note = $('copied-' + id);
  copyText(text, note, 'Select the text and copy it manually.');
}
function copyText(text, note, fallbackMessage) {
  const done = ok => { note.textContent = ok ? 'Copied.' : fallbackMessage; };
  const fallback = () => {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; } ta.remove(); done(ok);
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => done(true), fallback); else fallback();
}

/* ---------- command palette ---------- */
const modal = $('command'), cs = $('commandSearch');
let matches = [], active = 0;
const palette = [
  ...(window.projectSearch || []),
  ...items.map(s => ({ label: s.t, category: `${s.id} · ${cats[s.cat].name}`, hay: scenHay(s), title: (s.id + ' ' + s.t).toLowerCase(), go: () => { filter = s.cat; location.hash = `#/s/${s.id}`; } })),
  ...fws.map(f => ({ label: f.name, category: 'Core framework', hay: `${f.name} ${f.purpose} ${f.track} framework ${f.scenarios.map(s => s.id).join(' ')}`.toLowerCase(), title: f.name.toLowerCase(), go: () => { location.hash = `#/f/${f.id}`; } })),
  ...refs.map(r => ({ label: r.title, category: 'Reference', hay: `${r.title} ${r.sum} ${r.group}`.toLowerCase(), title: r.title.toLowerCase(), go: () => { location.hash = `#/r/${r.id}`; } }))
];
function drawCommand() {
  const tokens = tokenize(cs.value);
  matches = tokens.length ? palette.map(p => ({ p, r: rank(p.hay, p.title, tokens) })).filter(x => x.r >= 0).sort((a, b) => b.r - a.r).map(x => x.p) : palette;
  active = 0;
  $('commandResults').innerHTML = matches.length ? matches.map((x, i) => `<button type="button" role="option" id="cmd-${i}" data-i="${i}" aria-selected="${i === 0}"><span>${esc(x.label)}</span><small>${esc(x.category)}</small></button>`).join('') : '<p class="no-results">No matching scenarios, frameworks or references.</p>';
  if (matches.length) cs.setAttribute('aria-activedescendant', 'cmd-0');
  else cs.removeAttribute('aria-activedescendant');
}
function setActive(i) {
  if (!matches.length) return;
  active = (i + matches.length) % matches.length;
  $('commandResults').querySelectorAll('[role=option]').forEach((b, n) => b.setAttribute('aria-selected', n === active));
  cs.setAttribute('aria-activedescendant', 'cmd-' + active);
  $('cmd-' + active).scrollIntoView({ block: 'nearest' });
}
function choose(p) {
  if (!p) return;
  window.hubCue?.(p.category === 'Section' ? 'section' : 'page');
  modal.close(); userNav = true;
  const before = location.hash; p.go();
  if (location.hash === before) render(); // same page: no hashchange will fire
}
function openCommand() { if (!modal.open) { window.hubCue?.('search'); cs.value = ''; drawCommand(); modal.showModal(); cs.focus(); } }

/* ---------- events ---------- */
$('categories').addEventListener('click', e => {
  const b = e.target.closest('button[data-filter]'); if (!b) return;
  if (Number(b.dataset.filter) !== filter) window.hubCue?.('filter');
  filter = Number(b.dataset.filter); query = ''; $('search').value = '';
  renderMenu(); renderResults();
});
$('search').addEventListener('input', e => { query = e.target.value.trim(); renderResults(); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#/"]'); if (!a) return;
  if (a.getAttribute('href') !== location.hash) userNav = true;
});
window.addEventListener('hashchange', render);
document.addEventListener('keydown', e => {
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) && !modal.open) { e.preventDefault(); if ($('library').hidden) openCommand(); else $('search').focus(); }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openCommand(); }
});
$('openCommand').onclick = openCommand;
$('closeCommand').onclick = () => modal.close();
cs.oninput = drawCommand;
cs.onkeydown = e => {
  if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); choose(matches[active]); }
};
$('commandResults').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) choose(matches[Number(b.dataset.i)]); });
modal.addEventListener('click', e => { if (e.target === modal) modal.close(); });

const focusButton = $('focus-reading');
focusButton.onclick = () => {
  const active = document.body.classList.toggle('focus-reading');
  focusButton.setAttribute('aria-pressed', String(active));
};

const browse = document.querySelector('.browse');
const compact = window.matchMedia('(max-width: 1024px)');
function adaptBrowse() { browse.open = !compact.matches; }
adaptBrowse();
compact.addEventListener('change', adaptBrowse);

if (parseHash().type === 's') filter = byId[parseHash().id].cat;
render();
window.HUB_APP = { items, fws, refs, byId };
})();
