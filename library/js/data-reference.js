/* Universal reference content: gates, field-reference pages, templates, version history, open policy questions.
   Block types: p, ul, ol, note, table {head, rows}, tpl (copyable template text). */
window.HUB = window.HUB || {};

HUB.cats = [
  {code:"DSC", name:"Discovery & Project Transition", icon:0},
  {code:"WEB", name:"Website Engineering", icon:1},
  {code:"SEO", name:"SEO, AEO & GEO", icon:2},
  {code:"AUT", name:"Automation, Integration & AI", icon:3},
  {code:"DEV", name:"Custom Software Engineering", icon:4},
  {code:"INF", name:"Infrastructure & Security", icon:5}
];

/* Official gates. who/evidence/stop/report are drawn from Framework V1.1 (who, name) and Handbook V1.2 draft (evidence, stop). */
HUB.gates = [
 {id:"G1", name:"Plan", who:"Management + CTO", ask:"Agree on what the business needs.",
  evidence:"Approved assignment brief, baseline or reproduction evidence, success criteria, owner, deadline and authorization boundaries.",
  stop:"The request is unclear, access is missing, scope is disputed or success cannot be measured."},
 {id:"G2", name:"Design", who:"CTO", ask:"Agree on how it will work.", report:"R1 Project Plan is sent after G2.",
  evidence:"CTO-approved design or scoped fix plan, affected components, test and recovery plan, and R1.",
  stop:"The method risks unrelated changes, creates unapproved cost or touches real data without permission."},
 {id:"G3", name:"Build", who:"Engineering team", ask:"Build, repair or improve the product.",
  evidence:"Implementation report, change list, candidate identity, test output, screenshots and known limitations. Mark the work implemented, not accepted.",
  stop:"An instruction exceeds approved scope, permission is denied, a security risk appears or the baseline cannot be preserved."},
 {id:"G4", name:"Check", who:"QA team + CTO (Codex reviews independently)", ask:"Test the work independently.", report:"R2 Progress & Quality is sent after G4.",
  evidence:"Independent verdict, test counts, defects and retests, explicit limitations and R2. A mandatory check that failed or was not run is not a pass.",
  stop:"Required tests fail, independent review is blocked or evidence conflicts. Repeated failed repairs go to the CTO."},
 {id:"G5", name:"Accept", who:"Business owner + CTO", ask:"Confirm it meets the requirements.",
  evidence:"Exact candidate, criteria and outcomes, reviewer and date, approval record and any explicitly accepted exceptions. Acceptance does not authorize release.",
  stop:"The demonstration fails, a necessary human decision is missing or a mandatory requirement is unmet."},
 {id:"G6", name:"Launch", who:"CTO", ask:"Approve and safely release it.", report:"R3 Release & Handover is sent after G6.",
  evidence:"Release authorization, backup and rollback references, changes applied, timestamps, regression results, human confirmation and the final CTO verdict.",
  stop:"A fresh backup is missing, the environment differs, authorization is unclear, a release step fails or human confirmation is outstanding. Never restore an outdated backup blindly."},
 {id:"G7", name:"Maintain", who:"Engineering team", ask:"Keep it working and fix problems.",
  evidence:"Maintenance or incident record, owner, findings, actions, verification result and follow-up.",
  stop:"An incident exposes sensitive data, threatens service or requires unauthorized production actions."}
];

/* Boundaries that apply to every scenario (Framework V1.1 and Handbook V1.2 draft). */
HUB.boundaries = {
  may: ["Read and plan within the approved assignment.", "Work in the authorized local, staging or separate workspace.", "Record evidence, run tests and write reports using verified facts.", "Stop and report a blocker."],
  needs: ["Any change to a production (live) system, which needs separate CTO release authorization at G6.", "Buying, subscribing or upgrading anything.", "Using client credentials, real client data or private information.", "New custom code or plugins on a WordPress site. The Handbook draft requires an explicit CTO exception for the official website; ask the CTO how this applies to a client site.", "Pushing, publishing or deploying anything.", "Waiving, skipping or changing a gate requirement."],
  stop: ["A mandatory check fails, is blocked or cannot be run.", "Scope, access or authority is unclear or disputed.", "You find a security problem or exposed sensitive data.", "A repair has failed review twice.", "Someone asks you to claim unfinished work is done."]
};

HUB.refs = [
{id:"getting-started", group:"Start here", title:"Start Here: Your First Vionario Assignment", sum:"What to do on day one, and how to find the right page for any client situation.",
 blocks:[
  {h:"Choose a delivery track", p:"Vionario engineering delivers editable business websites, integrations that move records between services, and custom software. Choose WordPress and Elementor for pages the content owner needs to edit. Use the software track for application logic, permissions or data flows that need their own code and tests. Ask the CTO to review the approach before adding a plugin or service."},
  {h:"From brief to handoff", p:"Management and the CTO agree the outcome at Plan. The CTO reviews the design, test plan and recovery steps at Design. Build the candidate on staging or in a separate workspace. At Check, give an independent reviewer the exact candidate and criteria. At Accept, the business owner and CTO record the decision. Launch requires separate CTO authorization. At Maintain, name an owner for the first check and any unresolved work."},
  {h:"Practice on staging", ol:["Choose one broken link on an authorized staging page. Record the page, link text, intended destination and observed result. Confirm the intended destination with the content owner.","Change only the link target on staging. Reopen the saved page at desktop and phone widths. Follow the link at each width and check that the label stays readable and the navigation still fits.","Send the reviewer the staging candidate identifier, before and after results, screen widths and redacted evidence. List anything you could not test and ask for a decision on that candidate."]},
  {h:"Your first five steps", ol:[
   "Read the client request and write what they want in one sentence.",
   "Find the scenario. Use search (press / or Cmd/Ctrl + K), or pick a category on the left. Open the closest match.",
   "Read the scenario’s Overview tab. If “When to use” does not fit, check the “Not this scenario” note and the related scenarios.",
   "Open the Workflow tab and start at G1 Plan. Each gate tells you what to do next, who is responsible and what stops you.",
   "Confirm what you are authorized to do before touching anything outside your own workspace (see Approvals)."]},
  {h:"The rules that never change", ul:[
   "The seven gates (G1 Plan, G2 Design, G3 Build, G4 Check, G5 Accept, G6 Launch, G7 Maintain) apply to every assignment. If a required gate is not passed, you stop and fix the problem.",
   "AI helps; people decide. Only the CTO can approve a release.",
   "Work on a private copy. The live product stays protected until G6.",
   "Report every day, and send R1 after G2, R2 after G4 and R3 after G6.",
   "Never guess progress or claim unfinished work is done."]},
  {"h": "Choose build or redesign", "p": "The original website inventory identified visitor journeys through Home, Services, Insights and Contact. Use WEB-01 to agree a new set of pages. For the Elementor redesign, WEB-02 starts with an extra deliverable: map the old published addresses, metadata and form destinations to the proposed replacements.", "caseLink": {"label": "See the original build", "id": "website-build"}},
  {"h": "Estimate effort and record wait separately", "p": "In WEB-01, Build carries a 36-hour hands-on baseline for approved content assembled on staging. Missing copy can hold the start of Build without adding 36 more hours of work. When scope changes, list the extra templates, forms and QA cases. Record both endpoints of any proposed range and the dated comparisons or task breakdown behind them.", "caseLink": {"label": "Read the redesign scope", "id": "vionario-website"}},
  {"h": "Verify the page the visitor actually opens", "p": "The Services template showed the new hero while the saved page and active navigation still needed checking. Record the actual page revision, follow all four anchors at desktop, tablet and phone widths, and repeat signed out. Include the active navigation result, form receipt and any skipped checks in R2.", "caseLink": {"label": "Services verification record", "id": "site-release-check"}},
  {"h": "Rehearse rollback before release", "p": "The Article Master import duplicated media. On a private copy, record the page and media inventory before import, restore the prior state and compare both inventories. Record whether the rehearsal restored only the database, one page or the whole site.", "caseLink": {"label": "Article Master rollback", "id": "article-master"}},
  {"h": "Run the first maintenance check", "p": "Use the release record to identify the live revision, expected form destination and recovery owner. Check representative links and the contact path under approved test conditions. Log deviations with the observation date. Schedule subsequent support separately from G7 effort.", "caseLink": {"label": "Contact release boundary", "id": "contact-release"}},
  {"h": "Check keyboard access and reduced motion", "p": "The motion study passed operator inspection but independent review raised reduced-motion and native-editability findings. Use the keyboard to reach and activate the control, check visible focus, then repeat with reduced motion enabled. Record the result for the exact saved component.", "caseLink": {"label": "Motion study evidence", "id": "motion-study"}},
  {"h": "Trace an enquiry across the system boundary", "p": "Use the approved test handler and a fictional marker. Compare the receiving record with the source field map, including the optional date and fixed source. A thank-you page, a notification and an enquiry are three distinct observations. Record only the ones verified.", "caseLink": {"label": "Datum controlled-test instructions", "id": "setup-test"}},
  {h:"If you are not sure", p:"Ask whether you are blocked by a decision that belongs to the CTO. If yes, stop and report the blocker (see the Escalation & emergency page). If the situation does not match any scenario, read Unrecognized client scenarios."},
  {h:"How to use the checklists", p:"Every scenario has a completion checklist. Ticking items is a personal reading aid that is saved in your own browser only. It is not an official approval, a record for the CTO or evidence that a gate has passed. Official decisions are recorded in the assignment report."},
  {note:"Practical activities in this hub are working guidance prepared for CTO review. Gate requirements come from Engineering Framework V1.1 (approved). Details from Engineering Handbook V1.2 are draft guidance until the CTO confirms them."}
 ]},
{id:"master-framework", group:"Start here", title:"Master framework", sum:"The universal seven-gate process that every scenario adapts and none replaces.",
 blocks:[
  {h:"The seven gates", p:"A gate is a checkpoint. We must meet its requirements before moving forward. The “who” column is from Framework V1.1.", gates:true},
  {h:"Reports", table:{head:["Report","When","What it contains"],rows:[
    ["Daily Discord report","Every day during active work","Date, name, assigned tasks, status and progress, work done, next steps and deadlines, blockers, tomorrow’s priorities and a weekly progress summary. Under 2,000 characters."],
    ["R1 Project Plan","After G2","Assignment ID, approved scope and exclusions, requirements, expected outcome, owner, dates, technical approach, test and recovery plan."],
    ["R2 Progress & Quality","After G4","Candidate identity, change summary, verified progress, test counts, independent verdict, findings, remaining work, limitations."],
    ["R3 Release & Handover","After G6","What was actually released, backup and rollback references, live verification, human confirmation, exceptions, owners, final CTO verdict."]]}},
  {h:"Two tracks", ul:["Website track: WordPress and Elementor. Work on a private copy (LocalWP or staging), improve and test, then publish safely. The live website stays protected while we work.","Software track: plan the solution, make changes safely in a separate workspace with sample data and Git history, test thoroughly with independent checking, then launch with a backup and recovery plan."]},
  {h:"What adapting a scenario means", p:"Each scenario describes what to do at each gate in practical terms. It never removes a gate, never skips independent QA or human acceptance and never merges acceptance with release authorization. For small jobs the paperwork can be proportionate (a short brief, a short fix plan) but the approvals stay."},
  {h:"Source status and one discrepancy to know about", ul:["Framework V1.1 (Management briefing, November 23, 2026) is the approved governing standard.","Handbook V1.2 is marked “CTO REVIEW DRAFT” on every page. It is a companion to the Framework, not yet approved policy. Its separate engineering checklist is described as “proposed, pending CTO acceptance”.","This hub uses the Handbook for practical detail and marks where something comes only from the draft. It does not create new policy. See Open policy questions."]}
 ]},
{id:"core-frameworks", group:"Start here", title:"Core frameworks", sum:"The 15 reusable frameworks and the scenarios mapped to each.", special:"frameworks"},
{id:"roles", group:"Start here", title:"Roles & authority", sum:"Who decides, who builds, who checks, and what “access is not authority” means.",
 blocks:[
  {h:"People", table:{head:["Role","Responsible for"],rows:[
   ["Management","Decides what the business needs: objective, priority, expected outcome."],
   ["Sales","Communicates with clients. Engineering joins technical discussions when needed."],
   ["CTO","Technical decisions, scope, priorities, security, implementation acceptance and the only authority to approve a production release."],
   ["Engineering team (including Jerome)","Builds, tests, records results, maintains documentation and escalates blockers."],
   ["Business owner","Confirms the delivered result meets the agreed business needs."]]}},
  {h:"AI assistants", table:{head:["Assistant","Role"],rows:[
   ["ChatGPT","Helps plan, define scope, coordinate work and summarize evidence."],
   ["Claude Code","Builds and repairs approved tasks; verifies changes."],
   ["Codex","Reviews the exact candidate independently; reports findings and does not silently change the candidate."]]}},
  {note:"AI cannot decide that a product is ready to launch. An installed tool, an AI recommendation, a passing test or a local demonstration does not give permission to change production, spend money, publish data or use client credentials."},
  {h:"Who may do what", table:{head:["Decision","Who"],rows:[
   ["Agree what the business needs (G1)","Management and CTO"],["Approve design and technical approach (G2)","CTO"],["Accept technical readiness (G5)","CTO, with the business owner for expected behaviour"],["Authorize release (G6)","CTO only"],["Waive a gate requirement","Not covered by the approved documents. Ask the CTO and record the answer."]]}}
 ]},
{id:"multi-scenario", group:"Situations", title:"Multiple-scenario projects", sum:"What to do when one client request touches several scenarios.",
 blocks:[
  {p:"Many requests combine work, for example a redesign that also moves hosting, adds a store and changes DNS. The rule is: one assignment, one human owner, one lead scenario, with the other scenarios used as checklists inside it. Do not run several half-governed projects in parallel."},
  {h:"Step by step", ol:[
   "List every piece of work the client wants, in plain words.",
   "Match each piece to a scenario ID. Write the list down.",
   "Choose the lead scenario: the one that sets the overall outcome and, usually, the highest risk. Its core framework is the master pass through the gates.",
   "Add the other scenarios as required activities, brought into the matching gates (for example, the migration rehearsal goes into G3 and the DNS change into G6).",
   "Decide whether to run as one assignment or several. Split when the pieces have different owners, different release dates, or one could be accepted without the other. Each split assignment goes through all gates on its own.",
   "Agree the order with the CTO, who owns scope and priorities. Put dependencies in R1.",
   "Release in stages where possible. Each production release needs its own CTO authorization."]},
  {h:"Example", p:"Redesign plus hosting move plus form booking (WEB-02, WEB-07, WEB-10). Lead: WEB-02 (the outcome is the new site). Inside G1, take the inventories from WEB-07. Inside G3, rehearse the migration and build the booking form. Split the DNS change (INF-06) into its own G6 step with its own authorization if the date differs."},
  {h:"Never", ul:["Combine two scenarios to skip a gate that one of them would have required.","Merge acceptance of one part with release authorization of another.","Treat approval for one scenario as approval for the others."]}
 ]},
{id:"scope-changes", group:"Situations", title:"Client scope changes", sum:"How to respond when a client asks for something new during the work.",
 blocks:[
  {p:"Scope is agreed at G1 and G2 and owned by the CTO. A change request is not a favour to do quietly. It is a new decision."},
  {h:"What to do", ol:[
   "Stop and write down the request in the client’s own words, with date and who made it.",
   "Do not start the new work, even if it looks small.",
   "Compare it to the approved scope and exclusions in R1. Is it inside, outside or unclear?",
   "Tell the CTO the same day, using the scope change template in Templates & checklists. Include effect on dates, tests, risk and whether it needs a new scenario.",
   "Sales owns the conversation with the client. Do not promise anything from engineering.",
   "If the CTO approves, update the brief and acceptance criteria, then re-enter the gates at the earliest affected gate (usually G1 or G2). Send an updated R1.",
   "If the change is declined or deferred, record that and continue the original scope."]},
  {h:"Examples", table:{head:["Request","Treatment"],rows:[
   ["“Can you also change the colour of the buttons?” (during a bug fix)","Out of scope for a repair. Record as a separate Existing website improvement (WEB-03) request."],
   ["“Add a booking page” (during maintenance)","New scenario: WEB-04 or WEB-10, with its own gates."],
   ["Client edits already accepted content","If the candidate has been reviewed, the reviewed version changed. Return to G4 for the affected parts."]]}},
  {note:"Who may approve extra cost or commercial changes is not defined in the approved documents. It is listed as an open policy question."}
 ]},
{id:"unrecognized", group:"Situations", title:"Unrecognized client scenarios", sum:"What to do when the request does not match any of the 46 scenarios.",
 blocks:[
  {h:"Use the discovery pattern", ol:[
   "Search with different words, including what the client wants to achieve rather than the tool they mention.",
   "Check the core frameworks list. Frameworks are broader than scenarios: if your request fits one framework’s purpose, that framework’s gates are the right process.",
   "If still no match, treat it as Technical consultation and feasibility (DSC-01). The goal is to define the request, risks and which framework should follow.",
   "Write a scenario triage note (see Templates). State what the client wants, what is unknown and which framework you think fits.",
   "Send the note to the CTO. The CTO decides the route and, if needed, whether a new scenario should be added to this hub.",
   "Meanwhile, work only in read-only or private workspaces. Do not start building or touch production."]},
  {h:"Never", ul:["Invent your own process or skip the gates because there is no page for it.","Guess a similar scenario and quietly stretch it.","Promise the client a date or price before the CTO has decided."]}
 ]},
{id:"escalation", group:"Situations", title:"Escalation & emergency", sum:"When to stop, who to tell and what to do during an emergency.",
 blocks:[
  {h:"When to escalate", ul:["A gate’s stop condition is met.","Scope, access or authority is unclear or disputed.","A mandatory test fails or cannot be run, or repairs fail repeatedly.","You find a security problem, exposed credentials or sensitive data.","Someone asks you to do an action that needs CTO authorization (production, purchase, credentials, deployment).","A client asks for a commitment, price or guarantee."]},
  {h:"How to escalate", ol:["Stop the work affected. Do not try to fix beyond your approved scope.","Protect evidence: keep logs and screenshots, remove secrets from anything you share.","Send the CTO a blocker note (template provided): what happened, impact, evidence, what you did and did not do, what you need.","Put it in the daily report. Management receives business-level information through the CTO.","Wait for direction. Continue only safe, approved work that does not depend on the blocked decision."]},
  {h:"Emergency (live service down, defaced or possible data exposure)", ol:[
   "Contact the CTO immediately using the agreed channels.",
   "Record what you see, the time and who is affected. Take screenshots without private data.",
   "Do not change production, restore backups, rotate credentials or delete anything unless the CTO explicitly authorizes the exact action. Emergency changes still require authorization and documented recovery.",
   "Do safe actions you are already authorized for: read-only checks, copying evidence, drafting the incident log.",
   "Follow the scenario Outage and incident response (INF-04) and keep a timestamped log.",
   "Never restore an outdated backup blindly. Verify what the backup contains first."]},
  {note:"What to do when the CTO cannot be reached is covered in CTO absence & delegated authority. The approved documents do not name a delegate."}
 ]},
{id:"cto-absence", group:"Situations", title:"CTO absence & delegated authority", sum:"What you can and cannot do when the CTO is unavailable.",
 blocks:[
  {note:"Neither Framework V1.1 nor Handbook V1.2 names a delegate or deputy for the CTO. This hub therefore does not create one. Until the CTO confirms a delegation policy, no one else may approve what the documents reserve for the CTO."},
  {h:"Reserved for the CTO (no one else may do these)", ul:["Authorizing a production release (G6).","Approving design and technical approach (G2).","Accepting technical readiness (G5, together with the business owner).","Approving exceptions, such as custom code or plugins, purchases or using real client data.","Making significant incident decisions."]},
  {h:"What you can do while the CTO is away", ul:["Continue approved work in local, staging or separate workspaces that is already inside an approved scope.","Prepare evidence, drafts, test results and reports.","Keep sending daily reports and say plainly that a decision is waiting.","Move anything that needs a CTO decision to “blocked” and record the exact question and what you need.","Escalate through the agreed channels, and inform Management of business impact, without treating Management as technical or release authority."]},
  {h:"What you must not do", ul:["Release or change production because “it is urgent”.","Treat a Management instruction as CTO authorization for a release or exception unless the CTO has said so.","Let an AI assistant, a teammate or the client approve a gate in the CTO’s place.","Invent a deputy or sign-off route."]},
  {h:"If an emergency happens while the CTO is unreachable", ol:["Protect people and data using only actions you are already authorized to take.","Try every agreed channel to reach the CTO and record each attempt with its time.","Tell Management so the business is aware and can try other routes.","Do not take production actions. Keep evidence and wait.","Document everything for the CTO’s return."]},
  {note:"Open question for the CTO: who may authorize urgent production actions when the CTO is unreachable, and under what limits. See Open policy questions."}
 ]},
{id:"templates", group:"Reference", title:"Templates & checklists", sum:"Reusable report templates built from Framework V1.1 and Handbook V1.2. Copy, fill in with facts and never include passwords, tokens or private client data.", special:"templates"},
{id:"version", group:"Reference", title:"Version history", sum:"What this hub is based on and what changed.",
 blocks:[
  {p:"This public edition includes scenario workflows, reusable frameworks and blank templates. Use the project documentation for public summaries of the engineering work."}
 ]},
{id:"policy", group:"Reference", title:"Open policy questions", sum:"Items the approved documents do not settle. This hub does not decide them.", special:"policy"}
];

HUB.policyQuestions = [
 ["Authority", "Who can approve a release or an emergency change for this project?"],
 ["Evidence", "Which checks and records does the reviewer need?"],
 ["Privacy", "Which test data and tools are authorized for this assignment?"]
];

HUB.templates = [
 {id:"daily", name:"Daily Discord report", note:"Required every day during active work. Keep under 2,000 characters; non-technical; honest.",
  text:"DAILY TASK & PROGRESS REPORT\nDate: [date]   Name: [your name]\n\nTask 1: [name]\n- Status: [not started / in progress / blocked / waiting for approval / done and accepted]\n- Verified progress: [x of y items, with what y means]\n- Work done today: [facts]\n- Next step: [exact step]   Deadline: [date or unknown]\n\nTask 2: [repeat as needed]\n\nBlockers / challenges: [what, who owns it, what is needed]\nTomorrow’s priorities: [list]\nWeekly summary: assigned [n], completed [n], in progress [n], delayed [n], overall completion [x of y]\n\nNote: do not claim completion while acceptance or release authorization is outstanding. Say “unknown” when it is unknown."},
 {id:"r1", name:"R1 — Project Plan (after G2)", note:"Send after the CTO approves the design.",
  text:"R1 PROJECT PLAN\nAssignment ID: [id]   Scenario: [ID and title]   Core framework: [name]\nOwner: [human owner]   Dates: [start / target]\nApproved scope: [list]\nExclusions: [list]\nRequirements and acceptance criteria: [list, each measurable]\nExpected outcome: [one paragraph]\nTechnical approach: [short]\nWorkspace: [local / staging / separate workspace]\nTest plan and independent review: [what and by whom]\nRecovery plan: [backup and rollback steps]\nCTO design approval: [yes, date]"},
 {id:"r2", name:"R2 — Progress & Quality (after G4)", note:"Send after the independent check.",
  text:"R2 PROGRESS & QUALITY\nAssignment ID: [id]   Candidate: [commit / page revisions / manifest]\nChange summary: [list]\nVerified progress: [x of y]\nTests: passed [n], failed [n], skipped [n], not tested [n]\nIndependent verdict: [pass / fail / conditional] by [reviewer] on [date]\nFindings: [severity, evidence, status]\nRemaining work: [list]\nLimitations: [list]\nNot tested and why: [list]"},
 {id:"r3", name:"R3 — Release & Handover (after G6)", note:"Send after the authorized release.",
  text:"R3 RELEASE & HANDOVER\nAssignment ID: [id]\nRelease authorized by: CTO on [date]\nScope actually released: [list]\nBackup reference: [id and time]   Rollback reference: [steps]\nLive verification: [checks and results]\nHuman confirmation: [name and result]\nExceptions: [list]\nOwners going forward: [names]\nFinal CTO verdict: [pending / accepted / issues]"},
 {id:"gate", name:"Gate decision note", note:"One short note per gate, kept with the assignment report.",
  text:"GATE DECISION\nAssignment: [id]   Gate: [G1–G7]   Date: [date]\nDecision: [passed / failed / blocked / not tested]\nDecided by: [name and role]\nEvidence: [links or file names, no secrets]\nExceptions explicitly accepted: [list or none]\nNext authorized action: [exact]"},
 {id:"handoff", name:"Handoff and blocker note", note:"So the next operator can resume without asking what happens next.",
  text:"HANDOFF / BLOCKER\nAssignment ID: [id]   Operator: [name]   Date: [date]\nCandidate / workspace: [where]   Permitted environment: [local / staging / none for production]\nCurrent gate: [G#]\nCompleted: [scope, tests, evidence locations]\nDecisions made: [list]\nOutstanding: [list]\nBlocked by: [what is missing]   Owner: [who]   Check again: [when or condition]\nRollback reference: [id]\nNext authorized action: [exact step]\nNo passwords, tokens, private documents or client data in this note."},
 {id:"scope", name:"Scope change request", note:"Send to the CTO the same day a client asks for a change.",
  text:"SCOPE CHANGE REQUEST\nAssignment: [id]   Requested by: [who]   Date: [date]\nRequest in the client’s words: [quote]\nInside / outside / unclear against approved scope: [choose]\nSuggested scenario: [ID]\nEffect on dates, tests and risk: [short]\nNothing has been started: [confirm]\nDecision needed from: CTO"},
 {id:"triage", name:"Scenario triage note", note:"When no scenario clearly fits (see Unrecognized client scenarios).",
  text:"SCENARIO TRIAGE\nClient request: [plain words]\nWhat they want to achieve: [outcome]\nKnown: [facts]   Unknown: [questions]\nClosest scenarios and frameworks: [IDs]\nWhy none fits: [reason]\nSafe work done meanwhile: [read-only only]\nDecision needed from CTO: [route]"},
 {id:"incident", name:"Incident log entry", note:"One line per event during an emergency.",
  text:"[time] [who] — Observation / Action / Authorization from [name] / Result / Evidence file"}
];

HUB.refs.push(...[{"id":"engineering-guide","title":"How to use the engineering library","group":"Engineering guides","sum":"Start with a scenario that describes the work. Each scenario points to a reusable engineering framework and seven delivery gates.","blocks":[{"p":"Open Workflow to see gate activities and required evidence. Use Roles & tools to check responsibilities, then Deliverables & QA to prepare the review. The Templates reference includes a project plan, quality report and release handoff."},{"p":"Checklist ticks are stored in the reader’s browser. Record project approvals in the applicable assignment and release records."}]}]);
