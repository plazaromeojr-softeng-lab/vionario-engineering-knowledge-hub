/* Vionario Engineering Knowledge Hub — core frameworks (15).
   Each framework adapts the universal G1–G7 gates; it never replaces them.
   Gate requirements come from Framework V1.1. Practical activities are working guidance for CTO review. */
window.HUB = window.HUB || {};
HUB.WEB_TOOLS = ["WordPress and Elementor (native editing)", "LocalWP for local copies", "Private staging site (Hostinger)", "Cloudflare (only as authorized)", "Browsers with responsive and developer tools", "Screenshots and test reports"];
HUB.SW_TOOLS = ["VS Code, Terminal, Git and GitHub", "Python/Django, Node.js, HTML/CSS/JavaScript", "SQLite for local testing", "Claude Code (build), Codex (independent review), ChatGPT (planning)", "Screenshots, test output and OBS for evidence"];
HUB.frameworks = [
{
 id: "discovery", name: "Technical Discovery & Feasibility", track: "Both tracks",
 purpose: "Find out what the client really needs, whether it can be done, what it would take and which framework should follow. The result is an evidence-based recommendation, not a built product.",
 use: ["The client has an idea or problem but no agreed solution.", "A quote, estimate or go/no-go decision depends on technical facts you do not have yet.", "A proof of concept is needed before committing to a build."],
 notFor: "Scope is already agreed and approved. Open the matching build, repair or optimization scenario instead.",
 gates: {
  G1: ["Write down the client’s goal, the business problem, constraints (deadline, budget range, existing systems) and the business owner.", "Agree with the CTO on discovery scope: the questions to answer, a time limit and read-only access only."],
  G2: ["Plan the investigation: what will be inspected, what small experiments are allowed and what the final recommendation must contain.", "Get CTO approval of the approach and send R1 (discovery scope and timeline)."],
  G3: ["Inspect existing systems read-only. Build throwaway experiments only in a local or private workspace with fictional data.", "Record findings as three separate lists: facts, assumptions and unknowns."],
  G4: ["Ask for an independent review of the findings: is every claim backed by evidence, are risks complete, are estimates reasonable?", "Record anything not verified as NOT TESTED and send R2."],
  G5: ["Present the recommendation to the business owner and CTO. Record accepted, conditionally accepted or withheld.", "Acceptance of a recommendation is not authorization to build."],
  G6: ["Here “launch” means releasing the final recommendation to Sales and the client, after CTO authorization. No production system changes.", "Open the follow-on assignment so it starts at G1 with this evidence attached. Send R3."],
  G7: ["Keep the discovery record findable so the follow-on work starts from evidence.", "If facts change before work starts, revisit the recommendation rather than quietly updating it."]
 },
 tools: ["ChatGPT for structuring questions and summarizing evidence", "Read-only browser and developer-tool inspection", "Local throwaway prototypes (LocalWP, local Python/Node) with fictional data"],
 env: "Read-only on the client’s live systems. Experiments only in local or private workspaces. No production writes, no real client data.",
 deliver: ["Discovery findings (facts, assumptions, unknowns)", "Feasibility verdict with risks and options", "Recommended framework and next assignment", "R1, R2 and R3 summaries (short, proportionate)"],
 qa: ["Every claim has evidence or is labelled as an assumption.", "Risks, dependencies and unknowns are listed, not hidden.", "The recommendation names exactly which scenario and framework should follow.", "An independent reviewer found no unsupported conclusions."],
 esc: ["The client asks for a commitment (price, date, guarantee) — pass to Sales and CTO.", "Access to live systems is offered but not formally authorized.", "A finding reveals a security exposure or legal/compliance concern."],
 roles: [["CTO", "Approves discovery scope and signs off the recommendation."], ["Engineering team", "Investigates, records evidence and writes the findings."], ["Sales", "Owns client communication; relays questions and the final recommendation."], ["Business owner", "Confirms the recommendation matches the business need."]],
 light: "A short consultation can use a one-page brief at G1/G2 and a short written recommendation. The CTO decision, independent review of the findings and authorized release of the recommendation still apply."
},
{
 id: "new-website", name: "New Website Development", track: "Website track",
 purpose: "Build a new WordPress and Elementor website from an agreed brief, on a private copy, and release it only after independent checks, human acceptance and separate CTO authorization.",
 use: ["There is no existing site, or the old one is not being reused.", "The client has agreed pages, goals and content direction.", "A new online store or major new site section is being built from scratch."],
 notFor: "An existing site is being rebuilt (use Complete website redesign) or only changed (use Existing website improvement).",
 gates: {
  G1: ["Record goals, audience, page list, content source, brand assets, domain and hosting plan, and who approves content.", "Confirm included and excluded features, deadlines and the business owner with Management and the CTO."],
  G2: ["Review a wireframe, Figma design or static prototype with the CTO. Decide structure, navigation, forms and tracking.", "Plan responsive checks, SEO basics, the test workspace and the release and rollback steps. Send R1."],
  G3: ["Build in LocalWP or private staging with native Elementor controls so the client can edit later.", "Record the candidate (pages, plugins, versions, settings). No new custom code or plugins without separate CTO approval."],
  G4: ["Independent review on phone, tablet and desktop: every page, link, button and form (valid and invalid input).", "Check accessibility basics, SEO settings, speed and email delivery. Fix, retest and send R2."],
  G5: ["Demonstrate the exact reviewed candidate to the business owner and CTO. Record PASS, FAIL or NOT TESTED per requirement.", "Acceptance is not permission to publish."],
  G6: ["Wait for separate CTO release authorization, a fresh verified backup and a rollback plan.", "Publish only the approved items, run live checks (including a real form test) and send R3."],
  G7: ["Name the maintenance owner. Monitor links, forms, backups and speed.", "Hand over editing guidance. New changes return to G1 as new assignments."]
 },
 tools: HUB.WEB_TOOLS,
 env: "Build in LocalWP or private staging. The live site is touched only at G6, only with CTO authorization.",
 deliver: ["Approved brief and page list", "Design or prototype approval record", "Implementation report and change list", "Test report with independent review", "Acceptance record", "Release record, rollback reference and R3", "Editing and maintenance handover notes"],
 qa: ["Every approved page renders correctly at the agreed screen widths.", "All navigation, links, buttons and forms work, including error states.", "Content remains editable with native Elementor controls.", "Basic SEO (titles, descriptions, headings, indexing settings) is set as agreed.", "Live site is verified after release and nothing outside scope changed."],
 esc: ["Any request for custom code, a new plugin or a paid tool.", "Content, images or fonts without clear usage rights.", "Pressure to publish before independent checks or acceptance.", "Real client credentials or data are needed during the build."],
 roles: [["CTO", "Approves design and scope; the only role that authorizes release."], ["Engineering team", "Builds on staging, tests and records results."], ["Codex / QA", "Reviews the exact candidate independently."], ["Business owner", "Supplies content and accepts the result."], ["Sales", "Communicates with the client."]],
 light: "A very small brochure site can use a short brief and one-page design, but staging, independent review, acceptance and separate release authorization still apply."
},
{
 id: "redesign", name: "Website Redesign", track: "Website track",
 purpose: "Rebuild the look, structure and experience of an existing website while protecting what already works: content, URLs, forms, integrations and search visibility.",
 use: ["The client wants a new design or layout for a site that stays live.", "Structure, navigation or page templates change significantly.", "The old site must keep its search visibility and key functions."],
 notFor: "The site is only getting a few changes (Existing website improvement) or moving host without visual change (Website migration).",
 gates: {
  G1: ["Audit the current site without changing it: pages, URLs, content, forms, integrations, analytics and what earns traffic or leads.", "Agree what must be preserved, what may change and what is out of scope."],
  G2: ["Approve the new layout direction (wireframe, Figma or static prototype). Create a URL map for every old page.", "Plan redirects, SEO protection, staging, responsive tests and rollback. Send R1."],
  G3: ["Recreate approved layouts on private staging using native WordPress and Elementor. Keep content editable.", "Rebuild forms and integrations and record every change made."],
  G4: ["Independent review compares old and new: responsive layout, navigation, forms, redirects, SEO settings and accessibility.", "Fix, retest and send R2."],
  G5: ["Business owner and CTO review the exact candidate against the original preserve-list and goals.", "Record accepted, conditional or withheld."],
  G6: ["Separate CTO authorization, then a fresh verified backup that includes earlier accepted changes and a rehearsed rollback.", "Release approved changes in order, verify redirects and forms live, send R3."],
  G7: ["Watch search visibility, 404 errors, forms and speed after launch.", "Document the final structure and send problems back through the gates."]
 },
 tools: HUB.WEB_TOOLS.concat(["Crawl or URL inventory (spreadsheet) of the old site", "Search Console and analytics access, if authorized"]),
 env: "Staging copy of the existing site or a LocalWP clone. The live site is changed only at G6 with CTO authorization.",
 deliver: ["Current-site audit and preserve-list", "URL map and redirect plan", "Approved design", "Implementation report and test report", "Acceptance record", "Release record, rollback reference and R3"],
 qa: ["Every old URL either still works or redirects to the agreed new page.", "Protected functions (forms, bookings, tracking) behave as before.", "Layout works at all agreed widths; content is natively editable.", "SEO settings and indexing are preserved or improved as planned.", "No unapproved content was lost."],
 esc: ["The client wants features that were not in the approved design.", "Content ownership is unclear or old content must be deleted.", "A required old function cannot be reproduced natively.", "Staging cannot be created or the backup is not recoverable."],
 roles: [["CTO", "Approves design, redirect plan and release."], ["Engineering team", "Audits, rebuilds and tests."], ["Codex / QA", "Independent comparison of old and new."], ["Business owner", "Approves look, content and accepts result."], ["Sales", "Manages client expectations and feedback."]],
 light: "Not normally lightweight. A single-template refresh can shorten documents but must keep the URL check and release gate."
},
{
 id: "enhancement", name: "Website Enhancement", track: "Website track",
 purpose: "Add or improve specific parts of an existing website (a page, section, form or feature) without disturbing the rest of the site.",
 use: ["A defined change to a live site: new page, landing page, form or section.", "The change is limited and can be tested on its own.", "The rest of the site must stay exactly as accepted."],
 notFor: "A fault exists (use Troubleshooting & repair), or the whole site is changing (Complete website redesign).",
 gates: {
  G1: ["Define the exact change, the pages affected and what must not change. Capture before screenshots as the baseline.", "Confirm owner, deadline and acceptance criteria."],
  G2: ["Agree the design or a short fix plan and choose native Elementor or WordPress controls.", "Plan responsive checks and rollback. Send R1."],
  G3: ["Make the change on staging only. Record page revisions and settings changed.", "Run focused tests on the change and its neighbouring pages."],
  G4: ["Independent review of the change and regression check on related pages, forms and navigation.", "Compare before and after. Send R2."],
  G5: ["Business owner and CTO check the exact candidate against the criteria.", "Record outcome; do not silently waive requirements."],
  G6: ["Separate CTO release authorization, fresh backup, rollback plan.", "Apply only the approved items, check live and send R3."],
  G7: ["Watch the changed area. Update documentation and known limitations."]
 },
 tools: HUB.WEB_TOOLS,
 env: "Private staging or LocalWP first; live site only at G6 with CTO authorization.",
 deliver: ["Change brief with before screenshots", "Fix or design plan", "Change list with page revisions", "Test and regression results", "Acceptance record", "Release record and R3"],
 qa: ["The requested change works at agreed widths.", "Neighbouring pages and functions are unchanged.", "Forms and links related to the change are tested.", "Editable content stays editable."],
 esc: ["The change needs a plugin, custom code or paid service.", "The request grows beyond the approved scope.", "Live-site access is needed before G6."],
 roles: [["CTO", "Approves plan and release."], ["Engineering team", "Implements and tests on staging."], ["Codex / QA", "Reviews the exact candidate."], ["Business owner", "Accepts the result."]],
 light: "Small changes can use a short brief and short fix plan. Independent review, acceptance and separate release authorization still apply."
},
{
 id: "repair", name: "Troubleshooting & Repair", track: "Both tracks",
 purpose: "Reproduce a fault, find its confirmed cause, correct only what is broken and prove the fix without breaking anything else.",
 use: ["Something that used to work is broken or behaving wrongly.", "A defect was reported by a client, user or test.", "An automation, website feature or application is failing."],
 notFor: "The service is down right now or data is at risk (Outage and incident response). Improvement requests (an enhancement or optimization scenario).",
 gates: {
  G1: ["Reproduce the problem and capture evidence: steps, versions, error messages, screenshots, date and affected users.", "Agree the expected correct behaviour and what the repair must not touch."],
  G2: ["Identify the confirmed cause (or the narrowest suspected cause) and write a short fix plan with the exact intended correction.", "Plan regression checks and rollback. Send R1."],
  G3: ["Fix only the confirmed defect in staging, LocalWP or the separate software workspace. Record exactly what changed.", "Do not bundle unrelated improvements."],
  G4: ["Independent review reruns the original reproduction and checks related functions.", "Log findings with severity. Failed repairs are repaired and re-reviewed; repeated failures go to the CTO. Send R2."],
  G5: ["The person who reported the problem or the business owner confirms it is fixed, with the CTO’s acceptance.", "Record the outcome."],
  G6: ["Separate CTO authorization, fresh backup and rollback plan before touching production.", "Apply the fix, verify live, send R3. If a step fails, stop writes and roll back."],
  G7: ["Watch for recurrence. Record the cause and lesson in documentation.", "Related problems become new assignments."]
 },
 tools: ["Browser developer tools, logs and error messages", "LocalWP or private staging; separate software workspace with Git history", "Claude Code to repair confirmed defects; Codex to re-review", "Screenshots and test reports as before/after evidence"],
 env: "Reproduce and fix in a copy. Production changes only at G6 with CTO authorization. Never test fixes on live data.",
 deliver: ["Reproduction record", "Cause statement and fix plan", "Change list", "Before/after test evidence", "Acceptance record", "Release record and R3"],
 qa: ["The original problem no longer reproduces.", "Related functions still work (regression check).", "No unrelated change appears in the change list.", "Evidence shows before and after."],
 esc: ["The cause cannot be confirmed after a reasonable attempt.", "Two repairs have failed review.", "The fault exposes sensitive data or a security risk.", "A production fix is needed urgently (see Escalation & emergency)."],
 roles: [["CTO", "Approves fix plan and release; decides on repeated failures."], ["Engineering team", "Reproduces, fixes and records."], ["Codex / QA", "Independently reproduces and retests."], ["Business owner / reporter", "Confirms the fix."]],
 light: "A small, clearly bounded repair uses a short fix plan. The independent check, human acceptance and separate release authorization stay mandatory."
},
{
 id: "maintenance", name: "Preventive Maintenance", track: "Both tracks",
 purpose: "Keep accepted products healthy through scheduled checks, updates and routine tasks, and send anything bigger back through the gates.",
 use: ["Recurring checks (links, forms, backups, updates, performance).", "Routine content publishing using an approved process.", "A maintenance period or plan is agreed with the client."],
 notFor: "A new feature or a visible fault. Those use their own scenarios.",
 gates: {
  G1: ["Define the maintenance scope, schedule, what is monitored and what is excluded. Name the maintenance owner.", "Record the baseline: versions, backups, known issues."],
  G2: ["Agree the checklist, update policy (what is updated, when, how it is tested) and rollback approach.", "CTO approves the plan. Send R1."],
  G3: ["Run checks and apply approved updates on staging or a copy first.", "Record every change, version and result."],
  G4: ["Independent review of update results and regression checks on key pages or workflows.", "Record passed, failed and not tested. Send R2."],
  G5: ["Business owner and CTO accept the maintenance outcome, or accept with explicit exceptions."],
  G6: ["Apply only approved updates to production after separate CTO authorization, a fresh backup and rollback plan.", "Verify live behaviour and send R3."],
  G7: ["This is the routine itself: monitor, record incidents, escalate urgent risks and update documentation.", "Maintenance never authorizes unrelated changes."]
 },
 tools: ["Backups (Hostinger) and update tools as authorized", "LocalWP or staging to test updates", "Link, form and speed checks", "Git history for software"],
 env: "Test updates on a copy. Production changes only with authorization and a fresh backup.",
 deliver: ["Maintenance plan and checklist", "Check results and update log", "Issues raised and follow-up assignments", "Reports as required"],
 qa: ["Every planned check was done or recorded as not done with a reason.", "Updates were tested before release.", "Backups are verified recoverable.", "Issues found were escalated, not ignored."],
 esc: ["An update breaks something.", "A backup is missing or cannot be verified.", "A security issue or sensitive data exposure is found.", "A requested task is really a new feature or fault."],
 roles: [["Engineering team", "Runs the routine and records results."], ["CTO", "Owns priorities and significant incident decisions; authorizes release."], ["Codex / QA", "Reviews update results."], ["Business owner", "Confirms the product still behaves as expected."]],
 light: "Routine tasks can be completed with a short checklist record. Releases that change production still need CTO authorization."
},
{
 id: "migration", name: "System & Data Migration", track: "Both tracks",
 purpose: "Move a site, application, database, automation or infrastructure to a new place without losing data, behaviour or recoverability.",
 use: ["Something moves from one host, platform, tool or database to another.", "Data must be copied, converted or consolidated.", "A cut-over to a new environment is planned."],
 notFor: "Only a redesign or code change with no move. Use the matching build or enhancement scenario.",
 gates: {
  G1: ["Inventory everything being moved: content, data, users, settings, integrations, domains, schedules and dependencies.", "Define what “successfully migrated” means and what downtime is acceptable."],
  G2: ["Design the migration path: order of steps, data mapping, test environment, cut-over window and rollback.", "Verify recoverable backups exist. Send R1."],
  G3: ["Rehearse the migration with a copy and fictional or approved data. Record each step and the result.", "Keep the old system untouched and recoverable."],
  G4: ["Independent review compares source and target: record counts, samples, functions, permissions, links and integrations.", "Record gaps and re-run. Send R2."],
  G5: ["Business owner and CTO accept that the rehearsed target matches the source for the agreed items."],
  G6: ["Separate CTO authorization, fresh backup of the source, verified rollback and a named operator.", "Execute the cut-over in the approved order, verify, and keep the old system until confirmed. Send R3."],
  G7: ["Monitor the new system, check backups there, then decommission the old system only with approval.", "Record final documentation."]
 },
 tools: ["Export/import tools and backups as authorized", "LocalWP or staging for rehearsal", "Git history for code; database tools for software", "Cloudflare/Hostinger DNS and hosting tools as authorized"],
 env: "Rehearse in a copy. Real data and production cut-over only with CTO authorization. Never restore an outdated backup blindly.",
 deliver: ["Inventory and mapping", "Migration runbook and rollback plan", "Rehearsal results", "Verification report (counts, samples)", "Release record and R3", "Decommission record"],
 qa: ["Nothing in the inventory is missing at the target.", "Record counts and sampled records match.", "Users, permissions and integrations work.", "Rollback was verified before cut-over.", "Old system was not removed before acceptance."],
 esc: ["Data volume, privacy or legal questions arise.", "A required item cannot be migrated.", "The window or rollback cannot be confirmed.", "Source backup is missing or stale."],
 roles: [["CTO", "Approves the plan and cut-over."], ["Engineering team", "Plans, rehearses and executes."], ["Codex / QA", "Independently verifies source versus target."], ["Business owner", "Accepts results and downtime."]],
 light: "Small moves (one site with no data change) can condense planning but keep rehearsal, backup and release authorization."
},
{
 id: "optimization", name: "Technical Optimization", track: "Both tracks",
 purpose: "Improve measurable qualities (speed, accessibility, cost, capacity) using a baseline, targeted changes and proof that the numbers improved without damaging behaviour.",
 use: ["The goal is a measurable improvement, not a new feature.", "Pages are slow, inaccessible or infrastructure is costly or near capacity.", "There is a measurable current state to start from."],
 notFor: "Something is broken (Troubleshooting & repair) or you are adding new features (enhancement or build scenarios).",
 gates: {
  G1: ["Measure the baseline with named tools and conditions. Agree specific targets (for example, a score or cost figure).", "Note what must not change visually or functionally."],
  G2: ["Rank causes by impact and choose the simplest changes. Plan how each will be measured again and rolled back.", "Send R1."],
  G3: ["Apply changes one group at a time on staging or a copy and re-measure after each group.", "Record each change and its measured effect."],
  G4: ["Independent review repeats measurements and tests for regressions (layout, function, accessibility, security).", "Record results honestly, including targets not reached. Send R2."],
  G5: ["Business owner and CTO compare baseline and result against the agreed targets.", "Record accepted, conditional or withheld."],
  G6: ["Separate CTO authorization, fresh backup, rollback plan.", "Apply approved changes, re-measure live, send R3."],
  G7: ["Re-measure periodically to catch regressions.", "Keep the baseline and results in the record."]
 },
 tools: ["Measurement tools approved for the assignment (browser audits, speed tests, accessibility checkers, billing or usage reports)", "LocalWP or staging", "Cloudflare and Hostinger settings as authorized"],
 env: "Measure on staging and, read-only, on production. Changes to production only at G6.",
 deliver: ["Baseline measurements", "Optimization plan", "Change list with measured effect", "Final measurements vs targets", "Acceptance and release records"],
 qa: ["Before and after use the same method.", "Targets are met or the gap is explained.", "No functional or visual regression.", "Changes can be rolled back."],
 esc: ["A target needs a paid tool or plan change.", "Optimization requires custom code or a plugin.", "The measured result cannot be reproduced."],
 roles: [["CTO", "Approves approach and release."], ["Engineering team", "Measures, optimizes and records."], ["Codex / QA", "Reproduces measurements and checks regressions."], ["Business owner", "Accepts the trade-offs."]],
 light: "A single-setting tweak can use a short plan but still needs before/after evidence, review and release authorization."
},
{
 id: "seo", name: "SEO, AEO & GEO", track: "Website track",
 purpose: "Improve how search engines, answer engines and generative AI tools find, understand and present a client’s site, with measurable, honest outcomes.",
 use: ["The goal is visibility, indexing, clearer answers or better tracking.", "Content, structure or technical signals need to change for search.", "Analytics or conversion measurement needs to be set up or repaired."],
 notFor: "A visual rebuild or functionality change with no search goal. SEO may still be part of those scenarios.",
 gates: {
  G1: ["Record the goal, target audience, key pages and a baseline (indexing, rankings or traffic, tracking state).", "Agree what counts as success. Do not promise rankings or placement."],
  G2: ["Plan the changes (titles, structure, schema, internal links, content, tracking) and how each will be checked.", "Plan rollback of settings. Send R1."],
  G3: ["Make changes on staging with native WordPress and Elementor controls. Record each change.", "No custom code or plugin without separate CTO approval."],
  G4: ["Independent review checks indexing signals, redirects, structured data, headings, accessibility basics and tracking events.", "Record limits of what can be verified. Send R2."],
  G5: ["Business owner and CTO confirm the changes match the plan and the business message.", "Record outcome."],
  G6: ["Separate CTO authorization, fresh backup, rollback plan.", "Apply approved changes, check live crawlability and tracking, send R3."],
  G7: ["Monitor indexing, errors and tracking over time and report facts, not guesses.", "New opportunities become new assignments."]
 },
 tools: ["WordPress and Elementor settings", "Search Console and analytics, only with authorized access", "Browser inspection and structured-data testing tools", "Crawl or URL inventory spreadsheet", "ChatGPT to draft ideas; humans verify accuracy"],
 env: "Plan and build on staging. Search consoles and analytics are used with authorized, least-privilege access. Production changes only at G6.",
 deliver: ["Baseline report", "SEO/AEO/GEO plan", "Change list", "Verification evidence", "Acceptance and release records", "Monitoring notes"],
 qa: ["Each change is traceable to a goal.", "Pages are crawlable and indexable as planned.", "Tracking records the agreed events accurately.", "Content is accurate and says only what the client can support.", "No ranking guarantees were made."],
 esc: ["The client asks for guaranteed results.", "Claims in content cannot be verified.", "Analytics access involves personal data or consent questions.", "The change requires a plugin or custom code."],
 roles: [["CTO", "Approves approach and release."], ["Engineering team", "Implements and records."], ["Codex / QA", "Verifies technical signals."], ["Business owner", "Confirms messaging and facts."], ["Sales", "Sets realistic expectations with the client."]],
 light: "Meta-tag or tracking fixes can use a short plan. Independent review, acceptance and separate release authorization still apply."
},
{
 id: "automation-ai", name: "Automation & AI Development", track: "Software track",
 purpose: "Design, build and prove an automation or AI-assisted workflow that saves manual work safely, with clear limits, human oversight and a safe way to turn it off.",
 use: ["A repeated manual task could be done by a workflow or AI helper.", "A client process needs automatic steps (routing, notifications, lead handling).", "An AI assistant or agent is being designed for a business workflow."],
 notFor: "Connecting two systems or keeping data aligned (Systems Integration). A broken automation (Troubleshooting & repair).",
 gates: {
  G1: ["Document the current manual process step by step, who does it, volume, errors and what a good result looks like.", "Decide what must stay human-approved and which data is involved."],
  G2: ["Design the workflow: triggers, steps, data, access, error handling, human checkpoints and an off switch.", "Define test cases and fictional data. Send R1."],
  G3: ["Build in a separate workspace with fictional data and logs. Keep credentials out of code and documents.", "Record the candidate and tests."],
  G4: ["Independent review tests normal, invalid and edge cases, failure handling, access limits and data exposure.", "For AI features, test wrong, unsafe and unexpected outputs. Send R2."],
  G5: ["The process owner and CTO run the workflow end to end and record PASS, FAIL or NOT TESTED."],
  G6: ["Separate CTO authorization, backup or configuration export, rollback and a named operator.", "Enable on production with limited scope first, verify, send R3."],
  G7: ["Monitor runs, failures and costs. Review AI outputs. Keep a documented way to pause or disable.", "Changes return through the gates."]
 },
 tools: HUB.SW_TOOLS.concat(["Any automation platform must be CTO-approved for the assignment (none is listed in Framework V1.1)"]),
 env: "Local or separate test workspace with fictional data. Production credentials, client data and paid services only with separate authorization.",
 deliver: ["Process map (current and future)", "Design with failure handling", "Build record and test results", "Operator and shutdown instructions", "Acceptance and release records", "Monitoring notes"],
 qa: ["The workflow does the agreed job and nothing else.", "Failures are visible and handled, never silent.", "Human approval points work.", "No credentials or personal data appear in logs or documents.", "It can be paused or rolled back."],
 esc: ["Real client data, credentials or paid services are required.", "The automation sends messages or takes actions outside the company.", "An AI feature could make decisions affecting people or money.", "A platform not yet approved is needed."],
 roles: [["CTO", "Approves design, tools and release."], ["Engineering team", "Designs, builds and tests."], ["Codex / QA", "Tests failure and misuse cases."], ["Process owner / business owner", "Confirms workflow and accepts."]],
 light: "A simple internal automation can use a one-page design. Independent review, acceptance and separate release authorization remain mandatory."
},
{
 id: "integration", name: "Systems Integration", track: "Software track",
 purpose: "Connect two or more systems so they exchange data reliably, with clear ownership of data, error handling and recovery from partial failure.",
 use: ["Two systems must share or sync data.", "A form, CRM, calendar, store or app must talk to another service.", "Data is entered twice and should flow automatically."],
 notFor: "A single-system automation (Automation & AI development) or a one-time move of data (System & Data Migration).",
 gates: {
  G1: ["Name every system, who owns it, what data moves, in which direction, how often and what “correct” looks like.", "Check access rights and data sensitivity."],
  G2: ["Design the data map, source of truth, triggers, error handling, retry rules and monitoring.", "Plan test accounts and fictional records. Send R1."],
  G3: ["Build and test against test accounts or sandboxes, never real production data unless separately authorized.", "Log every change and mapping."],
  G4: ["Independent review checks mapping accuracy, duplicates, missing data, failures, retries and permissions.", "Send R2."],
  G5: ["System owners and CTO confirm the data arrives correctly and completely."],
  G6: ["Separate CTO authorization, backups or exports of both sides, rollback and controlled first run.", "Verify live samples and send R3."],
  G7: ["Monitor sync failures, API changes and credentials expiry. Document ownership."]
 },
 tools: HUB.SW_TOOLS.concat(["API documentation of each system", "Sandbox or test accounts"]),
 env: "Sandbox or test accounts with fictional data. Production credentials or real data only with separate authorization.",
 deliver: ["System and data-flow map", "Field mapping", "Build and test record", "Failure and recovery guide", "Acceptance and release records"],
 qa: ["Every mapped field arrives correctly.", "Duplicates and loss are detected and handled.", "Failures and retries behave as designed.", "Credentials are stored securely.", "Each system works normally without the other."],
 esc: ["Production credentials or personal data are needed.", "The vendor’s terms or limits are unclear.", "Two systems disagree on the source of truth.", "Costs or new subscriptions are involved."],
 roles: [["CTO", "Approves design and release."], ["Engineering team", "Builds and tests."], ["Codex / QA", "Verifies data correctness and failures."], ["System / business owners", "Confirm data and accept."]],
 light: "A simple one-way connection can be documented briefly, but gates, review, acceptance and release authorization stay."
},
{
 id: "custom-software", name: "Custom Software Development", track: "Software track",
 purpose: "Plan, build and verify custom applications, features, APIs or proofs of concept in a separate workspace with tests, history and a recovery plan.",
 use: ["A new application, feature, API or backend is needed.", "An old system needs modernizing or its security hardening in code.", "A proof of concept or MVP must be shown quickly but safely."],
 notFor: "A defect in existing software (Troubleshooting & repair) or moving it (System & Data Migration).",
 gates: {
  G1: ["Define the problem, users, expected result, data involved, excluded work and measurable acceptance criteria.", "Confirm the CTO-approved stack and who owns the result."],
  G2: ["Write a blueprint (or short plan for small work): components, data flow, permissions, validation, failure handling and tests.", "CTO approves design. Plan release and rollback. Send R1."],
  G3: ["Build in the agreed stack in a separate workspace with Git history and fictional data.", "Write tests with the code. Record the candidate (commit or manifest). Mark “implemented, not accepted”."],
  G4: ["Independent review of the exact candidate: normal and invalid input, permissions, persistence, security and error handling.", "Log findings, repair, re-review. Send R2."],
  G5: ["Business owner and CTO demonstrate workflows in a safe environment and record PASS, FAIL or NOT TESTED."],
  G6: ["Separate CTO authorization, configuration check, database backup, rollback and named operator.", "Deploy the exact approved build, run health and workflow tests, send R3."],
  G7: ["Monitor errors, access failures and backups. Keep documentation, dependencies and known limitations current."]
 },
 tools: HUB.SW_TOOLS,
 env: "Local and separate workspaces with fictional data. Shared or production environments need separate approval.",
 deliver: ["Requirements and acceptance criteria", "Blueprint or fix plan", "Source in Git with change history", "Test results and candidate identity", "Acceptance record", "Deployment record, rollback reference and R3", "Technical documentation"],
 qa: ["Every acceptance criterion is PASS or explicitly excepted.", "Tests cover normal, invalid and permission cases.", "No real data or secrets in code, logs or demos.", "The reviewed candidate is exactly the accepted one.", "Deployment is repeatable and reversible."],
 esc: ["New paid services or infrastructure.", "Real data or credentials needed during build.", "Security-sensitive features (authentication, payments, personal data).", "Requirements change after G2."],
 roles: [["CTO", "Approves blueprint, scope and release."], ["Engineering team / Claude Code", "Implement approved tasks."], ["Codex", "Independent review."], ["Business owner", "Accepts the result."]],
 light: "Small features can use a short plan. Independent review, acceptance and separate release authorization remain."
},
{
 id: "infrastructure", name: "Infrastructure & Security", track: "Both tracks",
 purpose: "Set up and protect hosting, domains, email, backups and access so that products stay available, recoverable and protected with least-privilege access.",
 use: ["Hosting, DNS, email, backup or access controls need setup or review.", "Security hardening is requested.", "Credential or permission cleanup is needed."],
 notFor: "An active outage (Outage and incident response) or moving platforms (Infrastructure migration).",
 gates: {
  G1: ["Inventory assets: domains, hosts, accounts, email, backups, who has access. Capture the current state as baseline.", "Agree goals, risks and boundaries. Do not use credentials you were not given."],
  G2: ["Design the target setup and the change order: least privilege, MFA where supported, backups, monitoring.", "Plan how each change is checked and reversed. Send R1."],
  G3: ["Prepare changes in test or staging where possible. Document each exact change.", "Never share credentials or store secrets in files."],
  G4: ["Independent review checks configuration against the plan: access, exposure, backups, DNS records and email deliverability.", "Send R2."],
  G5: ["CTO and business owner confirm the new configuration meets the requirements and the recovery plan is realistic."],
  G6: ["Separate CTO authorization, a verified backup and a rollback you can actually perform.", "Apply changes in order, verify each, and send R3."],
  G7: ["Monitor, review access periodically, test restores and keep documentation current."]
 },
 tools: ["Hostinger, Cloudflare and DNS tools as authorized", "Secure secret storage and MFA", "Git and GitHub access controls", "Screenshots and configuration records (without secrets)"],
 env: "Prepare in staging or test. Production only at G6. Use separate identities and least privilege; never share credentials.",
 deliver: ["Asset and access inventory", "Target configuration and change plan", "Configuration record (no secrets)", "Verification results", "Recovery or restore test notes", "Acceptance and release records"],
 qa: ["Configuration matches the approved plan.", "Access follows least privilege and unneeded access was removed.", "Backups exist and recovery was tested or plainly marked untested.", "No secrets in documents or screenshots.", "Services still work after the change."],
 esc: ["Any step could cause downtime or lock people out.", "Credentials or billing are unclear.", "Evidence of a possible compromise.", "A purchase or plan change is needed."],
 roles: [["CTO", "Owns security decisions and authorizes release."], ["Engineering team", "Performs and records changes."], ["Codex / QA", "Reviews configuration."], ["Business owner", "Confirms impact and accepts."]],
 light: "A single DNS or account change can use a short plan. A rollback, CTO authorization and verification are still required."
},
{
 id: "incident", name: "Incident Response & Recovery", track: "Both tracks",
 purpose: "Respond to an outage or security event: protect people and data, stop the damage, restore service safely and learn from it, while staying inside authorization.",
 use: ["A live site or service is down, defaced, hacked or degraded.", "Sensitive data may be exposed.", "An urgent risk threatens service or customers."],
 notFor: "Non-urgent bugs (Troubleshooting & repair).",
 gates: {
  G1: ["Record what is wrong, since when, who is affected and the evidence. Do not change anything yet. Notify the CTO immediately.", "Agree the immediate goal: contain, restore or protect evidence."],
  G2: ["Plan the smallest safe recovery action and its rollback. Get explicit CTO authorization for any production action.", "Keep a timestamped log. Send an early R1-style summary."],
  G3: ["Perform only the authorized actions, logging each step and result.", "Preserve evidence and avoid destroying logs."],
  G4: ["Verify recovery independently where possible: service works, data intact, no new exposure.", "Record what could not be verified. Send R2."],
  G5: ["CTO and business owner confirm service and data are in an acceptable state. Record exceptions."],
  G6: ["Any further production change or restoration needs separate CTO authorization, a fresh backup and rollback.", "Send R3 including cause, impact and remaining risk."],
  G7: ["Run a review: cause, what worked, what failed, follow-up assignments, documentation updates."]
 },
 tools: ["Hostinger and Cloudflare dashboards as authorized", "Backups and logs", "Screenshots and a timestamped incident log", "ChatGPT for summarising evidence (never paste secrets or private data)"],
 env: "Production is touched only as authorized by the CTO, even during an emergency. Never restore an outdated backup blindly.",
 deliver: ["Incident log with timestamps", "Containment and recovery record", "Verification results", "Incident report (R3)", "Follow-up assignments"],
 qa: ["Service is restored and verified, or the remaining outage is documented.", "No new access or data exposure was introduced.", "Evidence was preserved.", "Every production action was authorized and logged."],
 esc: ["Any suspected exposure of client or personal data.", "The CTO cannot be reached (see CTO absence & delegated authority).", "Recovery needs credentials or costs not approved.", "Two recovery attempts have failed."],
 roles: [["CTO", "Decides containment and recovery; authorizes production actions."], ["Engineering team", "Executes authorized actions and logs."], ["Management", "Informed of business impact."], ["Sales", "Communicates with the client as agreed with the CTO."]],
 light: "Emergencies shorten documentation, never authorization. Record the log first, formal reports as soon as safe."
},
{
 id: "takeover", name: "Project Takeover & Handover", track: "Both tracks",
 purpose: "Safely accept an inherited project, or safely hand a project over or end it, with clear inventory, access transfer, documentation and no loose ends.",
 use: ["Vionario is taking over a site, application or automation built by someone else.", "A project is being handed to a client or another team.", "A service is being ended or retired."],
 notFor: "New work on the inherited project. After takeover, open the scenario that fits the work.",
 gates: {
  G1: ["Create an inventory: assets, accounts, access, documentation, known problems, contracts and responsibilities.", "Agree the scope of the takeover or handover and who signs off."],
  G2: ["Plan how access is transferred or revoked, what is documented, and what condition the project must be in.", "Plan any health check and any risk handling. Send R1."],
  G3: ["Assess the inherited project read-only. Prepare the handover pack or retirement steps in a safe workspace.", "Record what you verified and what you could not."],
  G4: ["Independent review checks the inventory against reality: access works, documents are complete, nothing is missed.", "Send R2."],
  G5: ["The receiving owner and CTO review the pack and condition. Record accepted, conditional or withheld."],
  G6: ["With separate CTO authorization, complete the access change, handover or shutdown in the approved order.", "Verify and send R3."],
  G7: ["Confirm ongoing ownership and monitoring (or that retirement is complete) and archive records."]
 },
 tools: ["Inventory spreadsheet", "Git/GitHub for code history", "Hostinger and Cloudflare dashboards as authorized", "Secure credential transfer method approved by the CTO"],
 env: "Read-only first. Copies in LocalWP, staging or separate workspaces. Production, credential and data actions only as authorized.",
 deliver: ["Inventory and condition report", "Access transfer or revocation record", "Handover or retirement pack", "Open risks and known problems", "Acceptance and release records"],
 qa: ["Inventory matches what actually exists.", "Receiving party can operate without help.", "All access changes were verified; none left behind.", "Documentation contains no secrets.", "Open risks are written down."],
 esc: ["Ownership or contract rights are unclear.", "Data deletion or retention questions.", "Credentials arrive in an insecure way.", "The inherited project has security problems."],
 roles: [["CTO", "Approves transfer terms and authorizes changes."], ["Engineering team", "Inventories, documents and executes."], ["Sales / Management", "Handle the client relationship and contract matters."], ["Receiving owner", "Accepts the handover."]],
 light: "A small handover can use a short checklist, but access changes, acceptance and CTO authorization remain."
}
];
