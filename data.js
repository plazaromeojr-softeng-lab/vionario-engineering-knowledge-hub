window.projects = [
  {
    "id": "cleaning-operations-proposal",
    "title": "Cleaning Operations Proposal",
    "pageTitle": "From first enquiry to repeat clean",
    "status": "Planning only · No build approved",
    "body": "Hi team. Here are my research findings and my proposal. A cleaning team should be able to answer three questions in one place: Who needs a reply? Who’s doing the clean? Who wants another visit?",
    "parts": [],
    "comparison": [
      {
        "title": "A customer asks, but nobody gets back to them",
        "today": "A missed call sits in one phone, or a quote is sent and the office forgets to check back.",
        "proposed": "Give every request an owner and a date for the next action. Keep “Call the customer back” separate from “Ask whether the customer wants to accept the quote.”"
      },
      {
        "title": "A cleaner calls out, and the backup is missing details",
        "today": "The office scrambles for cover. The replacement doesn’t know how to get in or what the customer booked.",
        "proposed": "Keep the job details and checklist on the booking so a replacement gets the same information. If nobody can cover, flag it so the office can contact the customer."
      },
      {
        "title": "A happy customer never gets asked about another clean",
        "today": "The first clean goes well, but nobody offers the next visit. Or the proposed date sends a crew across town for one job.",
        "proposed": "Ask whether they want repeat service. If it works for the customer, suggest a day the crew is already nearby. Book only after they say yes."
      }
    ],
    "flowchart": "website-proposal/cleaning-operations-flow.svg",
    "chapters": [
      {
        "id": "cleaning-research-findings",
        "title": "What I found",
        "body": "I compared our small-business pre-research with two reports on Australian cleaning businesses. These three problems stood out as worth testing with a small team that already gets enquiries. We don’t know yet how often they happen or whether businesses need new software to fix them.",
        "parts": []
      },
      {
        "id": "cleaning-example",
        "title": "How it would work: a customer needs a clean",
        "body": "Follow a fictional customer’s booking from the first call to their next clean.",
        "parts": [
          {
            "title": "Log the enquiry",
            "text": "A customer calls about a first clean. The office records their contact details, suburb and request, then gives one person responsibility for calling them back."
          },
          {
            "title": "Start the conversation: call or text the customer",
            "text": "The office asks what needs cleaning, when the customer wants it and whether they need anything extra. If the customer doesn’t answer, they record the attempt and set a date to try again."
          },
          {
            "title": "Send the quote and follow up",
            "text": "The office sends the customer the price and what it covers. If the customer hasn’t decided, they check back on the agreed date. If the customer says no, they close the request. If the customer says yes, the quote details carry into the booking without being typed again."
          },
          {
            "title": "Confirm the time, assign the crew, and finish the job",
            "text": "The office confirms the slot with the customer and shares the job details, access instructions and checklist with the crew. If a cleaner calls out, a backup gets the same instructions. If nobody is free, the office contacts the customer to rearrange. After the visit, the crew records completion and any issue. Resolve any issue before offering another clean."
          },
          {
            "title": "Ask if the customer wants another clean",
            "text": "After a successful first clean, offer any frequency the business supports: for example, weekly, every two weeks, monthly, or another agreed interval. If the customer wants monthly and the crew already works nearby on Thursdays, offer a Thursday. Add it to the schedule only after they confirm. If the customer declines, leave it as a one-off."
          }
        ]
      },
      {
        "id": "cleaning-proposal-decision",
        "title": "For the team’s approval",
        "body": "Approval to test the idea with one prospective client, a small cleaning business, not approval to build an app.",
        "parts": [
          {
            "title": "Look at two real cases",
            "text": "With the client’s permission, walk through one enquiry that went cold and one completed first clean. Ask where it first got stuck, who was meant to act, and what time or work was lost. Keep customer details out of the report."
          },
          {
            "title": "Try what they already have first",
            "text": "See whether assigning an owner, setting a reminder or changing a step in their existing tools fixes the problem. If it does, recommend that change. If the same costly gap keeps happening and their tools can’t close it, bring back that one problem for a separate build decision."
          },
          {
            "title": "Keep the scope small",
            "text": "This proposal doesn’t promise new leads, better prices or more cleaners. We’re testing whether the team can miss fewer handoffs between the first enquiry, the clean and the next booking."
          }
        ]
      },
      {
        "id": "cleaning-engineering-approach",
        "title": "If approved: Engineering approach",
        "body": "First, we check how the client handled two recent cases in their current tools. If their setup can fix the problem, we stop there. If it can’t, we bring one specific gap back to the team. Only with separate build approval do we make a small local demo with fictional data.",
        "parts": [
          {
            "title": "Tools",
            "text": "Use the client’s current tools first. If the team later approves a demo, start locally so we can test the idea without paying for hosting. Consider a free cloud preview only if the team needs a link to try the demo remotely."
          },
          {
            "title": "Timeline",
            "text": "Estimated hands-on work: 16–24 hours total, about 2–3 working weeks at 8 hours per week, plus time waiting for the client or approvals. We’ll confirm the estimate once we know which problem we’re solving."
          },
          {
            "title": "Tests",
            "text": "Check that every open enquiry has an owner and a next action. Test first contact separately from quote follow-up. An accepted quote should create one booking, even if the button is clicked twice. A declined quote must create none. If crew cover and repeat booking are approved later, test that an uncovered job is flagged and a repeat visit is never booked without a customer yes."
          },
          {
            "title": "QA",
            "text": "The developer runs the tests first. A separate reviewer, such as Codex using a different session, checks the saved demo against the agreed scope. Then the CTO walks through it on desktop and phone sizes. Record what passed, failed or wasn’t tested. Any issue that loses a booking, creates a duplicate or changes the schedule without confirmation stops sign-off."
          },
          {
            "title": "Expenses",
            "text": "Target: ₱0 in new cash expenses. Use tools we already have or stay within free plans. A cloud preview is optional, requires separate approval and uses fictional data only. No paid hosting, messaging, upgrades or add-ons. If a cost is unavoidable, pause and ask first. ₱1,000 is the ceiling, not a budget to use, and excludes existing AI subscriptions. Track staff time separately."
          }
        ]
      }
    ],
    "links": [],
    "walkthrough": [
      {
        "label": "Log enquiry",
        "title": "A customer asks for a clean",
        "office": "The office writes down what the customer needs, where they live and how to reach them. One person is assigned to call them back.",
        "outcome": "Everyone knows who owns the next step.",
        "branch": "What if the call was missed?",
        "answer": "Log the missed call as a new enquiry. Give it an owner and a time to call back."
      },
      {
        "label": "Call or text",
        "title": "The office starts the conversation",
        "office": "The assigned person calls or texts the customer to ask what they want cleaned and when.",
        "outcome": "The team knows what to include in the quote.",
        "branch": "What if the customer doesn’t answer?",
        "answer": "Record the attempt and set a date to try again. This is still a lead follow-up, not a quote follow-up."
      },
      {
        "label": "Send quote",
        "title": "The customer gets a price",
        "office": "The office sends the customer the price and what it covers, with a date to check back. When the customer accepts, their quote details carry into the booking.",
        "outcome": "The office knows which quotes are still waiting for a decision.",
        "branch": "What if the customer hasn’t decided?",
        "answer": "Follow up on the agreed date. If the customer declines, close the quote. Don’t book anything without a yes."
      },
      {
        "label": "Do the clean",
        "title": "The crew gets the job details",
        "office": "The office confirms the time with the customer. The crew gets the access notes and a checklist. After the visit, they mark the job done and report any issues.",
        "outcome": "The office can see who’s going and whether the job was finished.",
        "branch": "What if a cleaner calls out?",
        "answer": "Give a backup the same instructions. If nobody can cover it, flag the job so the office can contact the customer and reschedule."
      },
      {
        "label": "Book again",
        "title": "The customer is offered another clean",
        "office": "If the first clean went well, the office asks how often the customer would like a visit. If the customer wants monthly and a crew is already nearby on Thursdays, offer that slot.",
        "outcome": "A repeat booking goes on the calendar only if the customer confirms.",
        "branch": "What if the customer wants a different schedule or says no?",
        "answer": "Offer any frequency the business supports: weekly, every two weeks, monthly, or another agreed interval. If the customer says no, leave it as a one-off."
      }
    ],
    "engineeringTimeline": [
      {
        "label": "Review two cases",
        "time": "2–3h",
        "description": "Check where the work got stuck and what their tools already handle."
      },
      {
        "label": "Map one fix",
        "time": "3–5h",
        "description": "Agree on the smallest useful change and write its pass criteria."
      },
      {
        "label": "Build a local demo",
        "time": "8–12h",
        "description": "If approved, start with enquiry to booking if that’s the gap the evidence shows."
      },
      {
        "label": "Test and show it",
        "time": "3–4h",
        "description": "Run checks, get an independent review and show the result to the team."
      }
    ],
    "engineeringTools": [
      {
        "label": "Validate with the client’s existing tools",
        "description": "Walk through a lost enquiry and a completed first clean using their existing form, inbox, calendar or job software. A spreadsheet can show who owns each next step. If a setting or a clearer handoff fixes the problem, we don’t build."
      },
      {
        "label": "Local demo: Python, Django and SQLite",
        "description": "Django runs the booking screens and rules. SQLite saves fictional enquiry and booking records on the same computer. Use Git and the team’s existing GitHub setup for change review, and a browser for desktop, phone-width and keyboard checks. This is the ₱0 default."
      },
      {
        "label": "Free cloud preview: Render and Neon",
        "description": "My pick if the team needs a link and we’re keeping Django. Render runs the demo; Neon keeps the sample records in PostgreSQL so they aren’t lost when Render restarts. Render’s free service sleeps when idle, so the first open may be slow. No customer data, paid upgrades or production use. Check the free limits and access before sharing.",
        "links": [
          {
            "title": "Render free limits",
            "route": "https://render.com/docs/free"
          },
          {
            "title": "Neon free plan",
            "route": "https://neon.com/pricing"
          }
        ]
      },
      {
        "label": "Alternative: Supabase",
        "description": "A hosted database and sign-in in one place. Worth considering if we choose a browser-first demo without Django running the backend. Its free project can pause after inactivity. Use fictional data and test who can see or edit records before sharing.",
        "links": [
          {
            "title": "Supabase free plan",
            "route": "https://supabase.com/pricing"
          }
        ]
      }
    ]
  },
  {
    "id": "engineering-change-log",
    "title": "Engineering Change Log",
    "status": "Dated release history",
    "body": "What changed, when it changed, what was verified, and what is still open. Times use Asia/Manila. If the precise release time is not known, the entry says when it was reported or verified.",
    "parts": [],
    "chapters": [
      {
        "id": "pilot-updates-2026-12-30-evening",
        "title": "Dec 30, 2026, evening Manila | Job Pool and AI Receptionist pilot updates",
        "body": "Both existing internal pilots were updated without new paid services. The expanded production integrations remain separate from the live manual workflows.",
        "parts": [
          {
            "title": "Job Pool",
            "text": "Simplified profile and Jobs workflow released: one final save, compatible-location filtering with a separate browse view, private Add a job, expanded preview and focused selected-job review. Controlled local Gmail self-delivery with a test PDF and a private Calendar event passed; company domain ownership verified. Live Google verification, consent, invitations, and n8n discovery and AI preparation remain pending. No employer applications sent by the app."
          },
          {
            "title": "AI Receptionist",
            "text": "Optional role-specific Help Tour is live for existing Admin and Client controls. Revised appointment booking, staff follow-up and notification workflows passed isolated staging QA, but were not deployed. Australian number activation, Retell call routing, actual Calendar booking, Gmail and both Sheets routes still require real end-to-end acceptance. No new calls or messages were sent."
          },
          {
            "title": "Datum Article 1",
            "text": "The published Article 1 content and six unique link destinations were checked against the approved source; independent content review completed. Live mobile/keyboard, table accessibility and separate design/SEO acceptance remain. No article changes were made during the independent review."
          },
          {
            "title": "Live apps and blueprints",
            "text": "https://job-pool-private.vionario.com/login | https://engineering-hub.vionario.com/website-proposal/job-pool-assisted-apply.html | https://app.vionario.com/ | https://engineering-hub.vionario.com/website-proposal/ai-receptionist-phase-1-blueprint.html"
          }
        ]
      },
      {
        "id": "ai-receptionist-preparation-2026-12-23",
        "title": "Dec 23, 2026, evening Manila | AI Receptionist Phase 1 preparation",
        "body": "Preparation reached 31 of 37 checklist items. The approved customer-card UX, engineering specifications, account inventory and deployment plan are aligned. This is preparation, not a deployed application or live receptionist.",
        "parts": [
          {
            "title": "Project and design",
            "text": "Archived the three legacy project folders and verified the ZIP. Created a clean private pilot repository with locked dependencies and offline preparation checks (2 tests and CI tooling passed). Reviewed the Figma team prototype: one customer card with separate call records, movable card, lead history, client/admin workspaces, review and manual callback. Verified desktop interactions; no live backend. Approved API contract and data model; private documentation-only commit dc6c701. Updated the Hub blueprint with plain-English explanations throughout."
          },
          {
            "title": "Zadarma and Retell",
            "text": "Company email hello@vionario.com verified for Zadarma Standard and Retell Vionario workspace. Retell unpublished single-prompt inbound agent: Tell 1, Willa (British), English (Australia); trial balance $10, upcoming invoice $0 and auto-recharge off when checked. Zadarma Australian phone number not purchased or activated."
          },
          {
            "title": "Supabase and Sentry",
            "text": "Supabase Vionario AI Receptionist Pilot created on Free, Sydney, status Healthy. Data API enabled; automatic grants disabled; automatic RLS enabled. Sentry Vionario organization, EU, python-fastapi project, error monitoring only; 14-day trial then free Developer plan as shown. Owner confirmed project credentials and DSN saved privately. No database migrations, real customer records or sent error events."
          },
          {
            "title": "Hosting and domain",
            "text": "Render Vionario Hobby workspace: no payment card, no deployed services or pending charges. Cloudflare vionario.com Free zone active; DNS records access verified. Selected receptionist-pilot.vionario.com (no matching record at check); existing Hub and ChatGPT Site hostname untouched. No hosting purchase, deployment or DNS change."
          },
          {
            "title": "Pending (6)",
            "text": "Five Zadarma items: company-controlled phone verification, legal documents, number eligibility and managed use, final monthly price/budget, number activation. One Sentry test: confirm real scrubbed error reporting during application development. Live routing, secure app implementation and all Phase 1 acceptance tests still pending; hosted app target December 27, subject to QA and approvals."
          },
          {
            "title": "Evidence",
            "text": "https://engineering-hub.vionario.com/website-proposal/ai-receptionist-phase-1-blueprint.html"
          }
        ]
      },
      {
        "id": "vault-v2-release-2026-12-06",
        "title": "Dec 6, 2026, 10:51–10:53 a.m. Manila | Template Vault V2 released",
        "body": "DeepClean, BuildCraft and Climate were updated on their existing public WordPress URLs. The revised demos use native Elementor layouts, industry-specific content and improved mobile presentation. Work and Contact were unchanged according to the release report.",
        "parts": [
          {
            "title": "Release times · Manila",
            "text": "DeepClean 10:51:40 a.m.; BuildCraft 10:52:25 a.m.; Climate 10:53:03 a.m. Times are from the release operator’s report."
          },
          {
            "title": "What shipped",
            "text": "DeepClean shows a room-by-room checklist and a Standard versus Deep Clean comparison. BuildCraft explains the quote process and labels its generated renovation hero as fictional. Climate offers repair, maintenance and replacement paths. All three remain fictional demos and collect no form data."
          },
          {
            "title": "What was verified",
            "text": "A public browser opened the revised content at all three URLs without an admin bar. Each had one main heading, no forms and a link back to Work. The operator separately reported checks of public responses rendered at desktop and phone widths, contrast, images, anchors and live keyboard focus. A recovery copy was checked for each page before rollout."
          },
          {
            "title": "Still open",
            "text": "This release does not establish that the demos can be exported and cleanly re-imported for client reuse. The public pages show image credits and licence links; independent legal review was not part of this release."
          }
        ]
      },
      {
        "id": "contact-cta-2026-12-05",
        "title": "Dec 5, 2026, 7:21 p.m. Manila | Contact button update",
        "body": "The live Contact page received a frontend-only change. The submit button fills the form at 56 px high instead of appearing as a narrow pill.",
        "parts": [
          {
            "title": "Verified",
            "text": "The operator confirmed the style at desktop and 360 px widths, and found the new CSS and same seven-field form in the public response. No form configuration, page address or SEO changed."
          },
          {
            "title": "Still open",
            "text": "No enquiry was submitted; delivery was not tested. Insights article UI work is separate from the six main pages."
          },
          {
            "title": "Public evidence",
            "text": "https://vionario.com/contact/"
          }
        ]
      },
      {
        "id": "template-vault-2026-12-05",
        "title": "Dec 5, 2026, reported live by 7:08 p.m. Manila | Three Work demos",
        "body": "DeepClean, BuildCraft and Climate are live as editable Elementor pages. Each is linked from its Work card and marked fictional.",
        "parts": [
          {
            "title": "Verified",
            "text": "The operator confirmed all four public responses without cookies. Each demo leads back to Work and to Contact and has no form or input fields."
          },
          {
            "title": "Still open",
            "text": "Clean export and re-import for client reuse is not verified. The time above is when release was reported, not the exact publish time."
          },
          {
            "title": "Public evidence",
            "text": "https://vionario.com/work/ | https://vionario.com/deepclean-demo/ | https://vionario.com/buildcraft-demo/ | https://vionario.com/climate-demo/"
          }
        ]
      },
      {
        "id": "hub-domain-2026-12-05",
        "title": "Dec 5, 2026 | Branded Engineering Hub address",
        "body": "The Hub was verified over HTTPS at its branded address. Engineering Knowledge Library and Project Documentation remain its two main tabs.",
        "parts": [
          {
            "title": "What to review",
            "text": "WEB-01 contains the workflow and draft hands-on estimates. Datum documents the WordPress-to-LeadAI setup; call outcomes and the cause of the upgrade bottleneck remain unverified."
          },
          {
            "title": "Public evidence",
            "text": "https://engineering-hub.vionario.com/"
          }
        ]
      }
    ],
    "links": [
      {
        "title": "Vionario Website",
        "route": "#/doc/vionario-website"
      },
      {
        "title": "Template Factory and Template Vault",
        "route": "#/doc/template-vault"
      },
      {
        "title": "Engineering Knowledge Hub",
        "route": "#/doc/engineering-hub"
      },
      {
        "title": "Datum WordPress/LeadAI",
        "route": "#/doc/website"
      },
      {
        "title": "Hostinger & WordPress Field Guide",
        "route": "#/doc/hostinger-wordpress-field-guide"
      },
      {
        "title": "Live DeepClean V2",
        "route": "https://vionario.com/deepclean-demo/"
      },
      {
        "title": "Live BuildCraft V2",
        "route": "https://vionario.com/buildcraft-demo/"
      },
      {
        "title": "Live Climate V2",
        "route": "https://vionario.com/climate-demo/"
      }
    ]
  },
  {
    "id": "hostinger-wordpress-field-guide",
    "title": "Hostinger & WordPress Field Guide",
    "body": "Learn to operate a Vionario WordPress site, not just follow a click path. This is an original team guide with staging exercises and links to the vendor sources. Start with the stack map, practice each step on staging, then explain it to a teammate without notes.",
    "parts": [],
    "chapters": [
      {
        "id": "vnr-field-stack",
        "title": "01 · Know which layer you’re looking at",
        "body": "A request passes through DNS and HTTPS, then hosting, then WordPress. Elementor edits the layout that WordPress serves for a page. Find the layer first so you don’t change a setting that can’t fix the symptom.",
        "parts": [
          {
            "title": "Hostinger dashboard",
            "text": "Use it to find the intended website, hosting settings, staging, backups, PHP and cache. DNS may be managed by a different provider; check who is authoritative before proposing DNS changes."
          },
          {
            "title": "WordPress and Elementor",
            "text": "Use WordPress for users, pages, posts, plugins and settings. Use Elementor for the layout of the specific page or saved template. A saved template is not a public web page."
          },
          {
            "title": "Drill",
            "text": "On staging, point out the hostname, page URL, WordPress page title and Elementor layout. Explain which screen owns each without using the guide."
          },
          {
            "title": "Official references",
            "text": "Hostinger: WordPress overview; WordPress: admin screens. Open the matching links at the bottom of the guide."
          }
        ]
      },
      {
        "id": "vnr-field-access",
        "title": "02 · Staging access and the two login screens",
        "body": "Production is what visitors see. Staging is a separate copy for testing. Read the hostname before any write, and make sure the browser or tool can see the same authorized tab that you can.",
        "parts": [
          {
            "title": "Recognize the two gates",
            "text": "A Restricted Access popup and HTTP 401 can come from hosting before WordPress loads. A WordPress login screen is a separate gate. A signed-in dashboard confirms browser access only; it does not authorize production work."
          },
          {
            "title": "Real Vionario lesson",
            "text": "The Template Vault work hit both gates. Chrome integration did not mean the tool was reading the signed-in tab. Using the existing signed-in staging tab resolved that access blocker. Keep access controls on and sign in privately."
          },
          {
            "title": "Drill",
            "text": "Open an approved staging draft in the browser and have the reviewer confirm the exact hostname and draft status. Explain what to do if the tool sees a login screen while your browser shows a dashboard."
          },
          {
            "title": "Official reference",
            "text": "Hostinger: staging. Open the matching links at the bottom of the guide."
          }
        ]
      },
      {
        "id": "vnr-field-dns",
        "title": "03 · Domains, HTTPS and redirects",
        "body": "DNS points a hostname toward a service. HTTPS protects the connection. Redirects tell the browser to request a different address. Diagnose these separately before touching WordPress settings.",
        "parts": [
          {
            "title": "First checks",
            "text": "Write down the exact URL entered, the final URL, the observed error and whether it affects one hostname or the whole site. Check domain ownership and allow for existing DNS caches before assuming a change failed."
          },
          {
            "title": "Do not guess",
            "text": "Do not change DNS, SSL, WordPress addresses or redirect rules in production on the strength of one screenshot. Identify the relevant owner, record the intended change and rollback, and verify related hostnames."
          },
          {
            "title": "Drill",
            "text": "On a known test URL, distinguish a DNS failure, an HTTP-to-HTTPS redirect and a WordPress 404. Record what you saw instead of writing only “not working.”"
          },
          {
            "title": "Official reference",
            "text": "Hostinger: HTTPS. Open the matching links at the bottom of the guide."
          }
        ]
      },
      {
        "id": "vnr-field-wp",
        "title": "04 · WordPress: pages, roles, themes and plugins",
        "body": "A page’s title, slug, publication state and saved revision are different controls. A theme provides shared presentation; plugins can affect many pages at once.",
        "parts": [
          {
            "title": "Identify before editing",
            "text": "Confirm the page in Pages, its permalink and draft/live state. Use the minimum authorized role. Read any site-wide change proposal before touching a plugin, theme or production setting."
          },
          {
            "title": "Updates",
            "text": "Capture your baseline and recovery plan first. Test the change on staging, including navigation, the main visitor path and any approved integration check. Use Tools → Site Health to investigate clues, not as proof the public site works."
          },
          {
            "title": "Drill",
            "text": "Create a private staging draft with one heading and a link. Change the title without touching the slug of any existing page. Show the draft and its preview, then explain why neither represents a release."
          },
          {
            "title": "Official references",
            "text": "WordPress: admin screens; WordPress: updates; WordPress: Site Health. Open the matching links at the bottom of the guide."
          }
        ]
      },
      {
        "id": "vnr-field-elementor",
        "title": "05 · Elementor: build a candidate people can review",
        "body": "Begin with the reference and a defined page scope. Decide which native containers, typography, images and content carry that design, then build against that reference instead of defaulting to a generic demo.",
        "parts": [
          {
            "title": "Native build",
            "text": "Use an authorized staging page and the approved template/layout. For standalone demo previews, a Canvas layout can remove theme framing. Preserve native editability; a screenshot or runnable HTML file is not an Elementor export."
          },
          {
            "title": "Visual acceptance",
            "text": "Compare desktop and phone screenshots side by side with the design reference. Verify heading hierarchy, content usefulness, image rights, mobile crop, text and button contrast, keyboard focus, anchors and destination links."
          },
          {
            "title": "Preview is not Publish",
            "text": "Use the draft preview to review. Do not assume editing an Elementor library item updates the public page. Confirm the actual visitor URL after an authorized release."
          },
          {
            "title": "Official references",
            "text": "Elementor: preview and publish; Elementor: responsive editing. Open the matching links at the bottom of the guide."
          }
        ]
      },
      {
        "id": "vnr-field-recovery",
        "title": "06 · Backup, revision and rollback are not the same",
        "body": "A page revision can help recover a page edit. A file or database backup covers a wider scope. A layout export is useful for reuse but does not replace either recovery mechanism.",
        "parts": [
          {
            "title": "Before a change",
            "text": "Record the page scope and last good revision. Confirm the backup timestamp covers the changes you must preserve. Document what is not covered, who may restore it, and the narrower rollback you would try first."
          },
          {
            "title": "Restore safely",
            "text": "Restoring files or a database can overwrite newer site data. Rehearse with an approved isolated copy when possible; don’t restore a production database to recover a single button change without a separate decision."
          },
          {
            "title": "Drill",
            "text": "On a disposable staging draft, make a small edit, restore the prior revision and compare screenshots. Record what the revision did not restore."
          },
          {
            "title": "Official references",
            "text": "WordPress: revisions; Elementor: revision history; Hostinger: backup restoration. Open the matching links at the bottom of the guide."
          }
        ]
      },
      {
        "id": "vnr-field-diagnose",
        "title": "07 · Troubleshoot before changing settings",
        "body": "Write the symptom in a form someone can reproduce: URL, time and time zone, signed-in or signed-out state, device or width, expected result and actual result.",
        "parts": [
          {
            "title": "New version not showing",
            "text": "Check the correct URL and whether the actual page revision was published. Compare a signed-out window to a logged-in preview. If there is evidence of stale content, clear the relevant cache rather than changing every layer at once."
          },
          {
            "title": "401 and 503 are different",
            "text": "A staging 401 can be expected access control. A 503 means a service did not serve the request; it does not prove a resource limit. Record the failing action and time, stop repeated production retries, and get the relevant logs or owner help."
          },
          {
            "title": "Forms",
            "text": "Separate “it renders,” “it rejects invalid input,” and “a test reached the approved mailbox or workflow.” Don’t submit real customer data or use production routing as a test by accident."
          },
          {
            "title": "Official reference",
            "text": "Hostinger: cache troubleshooting. Open the matching links at the bottom of the guide."
          }
        ]
      },
      {
        "id": "vnr-field-release",
        "title": "08 · Release one scoped change and document it",
        "body": "Start from approved acceptance criteria. Finish when the expected result is verified on the public URL and the record says what was and was not checked.",
        "parts": [
          {
            "title": "Before",
            "text": "Confirm scope and approval. Record screenshots, approved assets, known exceptions and a recovery point. For a single page, favor a page-scoped release over replacing the whole site from staging."
          },
          {
            "title": "After",
            "text": "Check the real URL signed out at desktop and phone widths. Verify navigation, relevant links and expected copy and layout. Do not treat a signed-in editor preview as public evidence."
          },
          {
            "title": "Hub entry",
            "text": "Write the Manila date and time, change, reason, public links, checks passed, checks not run and remaining work. If you only know when a result was reported, label it that way. Keep private hostnames, credentials, customer records and recovery identifiers out of the public copy."
          }
        ]
      },
      {
        "id": "vnr-field-qualification",
        "title": "09 · Prove you can do it without the guide",
        "body": "Use an approved disposable staging page, a reviewer and a change that is easy to undo. Read the chapter once, do the task, then explain the result in your own words.",
        "parts": [
          {
            "title": "Exercise A · Find the right control",
            "text": "Given a report that a change doesn’t show for a visitor, identify whether you’re looking at the editor, a draft preview, the public page or cached output. Explain the evidence for your answer."
          },
          {
            "title": "Exercise B · Build and recover",
            "text": "Build one native hero and one content section. Capture a desktop and phone preview, test keyboard focus and navigation, then restore one earlier draft revision."
          },
          {
            "title": "Exercise C · Teach it back",
            "text": "Explain the two staging logins, the scope of a page revision vs. a hosting backup, and the difference between a draft and a published release. Hand in screenshots and a sample changelog. Pass only if another teammate can repeat the checks."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "Vionario Website",
        "route": "#/doc/vionario-website"
      },
      {
        "title": "Engineering Change Log",
        "route": "#/doc/engineering-change-log"
      },
      {
        "title": "Template Factory and Template Vault",
        "route": "#/doc/template-vault"
      },
      {
        "title": "Website redesign workflow",
        "route": "#/s/WEB-02/workflow"
      },
      {
        "title": "Hostinger: WordPress overview",
        "route": "https://www.hostinger.com/support/5609910-how-to-use-the-wordpress-overview-in-hostinger-dashboard-at-hostinger/"
      },
      {
        "title": "Hostinger: staging",
        "route": "https://www.hostinger.com/support/5720286-how-to-create-a-wordpress-staging-environment-in-hostinger/"
      },
      {
        "title": "Hostinger: backup restoration",
        "route": "https://www.hostinger.com/support/3989447-how-to-restore-a-wordpress-website-from-backups-in-hostinger/"
      },
      {
        "title": "Hostinger: cache troubleshooting",
        "route": "https://www.hostinger.com/support/1583501-how-to-clear-cache-in-hostinger/"
      },
      {
        "title": "Hostinger: HTTPS",
        "route": "https://www.hostinger.com/support/1583253-how-to-force-https-on-wordpress-websites-at-hostinger/"
      },
      {
        "title": "WordPress: admin screens",
        "route": "https://wordpress.org/documentation/article/administration-screens/"
      },
      {
        "title": "WordPress: revisions",
        "route": "https://wordpress.org/documentation/article/revisions/"
      },
      {
        "title": "WordPress: updates",
        "route": "https://wordpress.org/documentation/article/updating-wordpress/"
      },
      {
        "title": "WordPress: Site Health",
        "route": "https://wordpress.org/documentation/article/site-health-screen/"
      },
      {
        "title": "Elementor: preview and publish",
        "route": "https://elementor.com/help/preview-publish-your-page/"
      },
      {
        "title": "Elementor: responsive editing",
        "route": "https://elementor.com/help/responsive-editing/"
      },
      {
        "title": "Elementor: revision history",
        "route": "https://elementor.com/help/revision-history-undo-and-redo/"
      }
    ],
    "status": "Operator training · staging exercises"
  },
  {
    "id": "website",
    "title": "Datum WordPress/LeadAI",
    "body": "The project connects a visitor’s request on a WordPress website to an enquiry that can be followed up in LeadAI.",
    "parts": [],
    "chapters": [
      {
        "id": "setup-access",
        "title": "1. Obtain access and test inputs",
        "body": "Ask the site owner for access to the approved WordPress test site: you need to edit the Contact Us page in Elementor and inspect, configure and activate its PHP snippet in WPCode.",
        "parts": [
          {
            "title": "LeadAI administrator",
            "text": "Request the test inbound lead address <LEADAI_TEST_ENDPOINT>, its matching bearer credential <TEST_BEARER_CREDENTIAL>, and access to read enquiries in the destination test workflow. Obtain the values through the owner’s approved private channel. The placeholders identify inputs to supply."
          },
          {
            "title": "Site owner and LeadAI administrator · Confirm before setup",
            "text": "Have the owners identify the current approved bridge snippet, how it should read the test secret, the test notification mailbox, and the expected workflow and stage. Obtain an approved dummy email and phone number, and confirm the test workflow will not call a real person. The preserved snippet snapshot predates the reported phone-normalization change."
          }
        ]
      },
      {
        "id": "setup-wordpress",
        "title": "2. Open Contact Us in Elementor",
        "body": "On the test site, open Contact Us in Elementor. Locate the shortcode that renders the form and set or verify its value as [datum_leadai_form]. The Elementor page displays the form. The connection itself is configured in WPCode.",
        "parts": []
      },
      {
        "id": "submission",
        "title": "3. Configure the approved WPCode handler",
        "body": "Open the approved PHP snippet in the test site. Identify it by its registrations. The records do not verify its display name or an editor menu path.",
        "parts": [
          {
            "title": "Match the form to the handler",
            "text": "Check that the snippet registers [datum_leadai_form] and handles the datum_leadai_submit action for guests and signed-in visitors. The form must post this action to WordPress admin-post.php."
          },
          {
            "title": "Supply the private test configuration",
            "text": "Have the site owner configure the approved version with <LEADAI_TEST_ENDPOINT>, <TEST_BEARER_CREDENTIAL> and <TEST_NOTIFICATION_MAILBOX>. The last input is for the separate notification copy. Confirm before setup where the current version reads these values. Keep the credential on the server."
          }
        ]
      },
      {
        "id": "validation",
        "title": "4. Check input and consent before sending",
        "body": "Inspect the handler’s validation branch before enabling the test connection.",
        "parts": [
          {
            "title": "Submission checks",
            "text": "Verify the form security token (nonce) and that the hidden honeypot is empty. Sanitize the inputs and require the name, valid email, phone, site location, project type and brief. An absent required value or unticked consent must return the visitor to the form before a lead is sent."
          },
          {
            "title": "Phone and consent evidence",
            "text": "The retained snapshot predates phone normalization. Obtain the approved current handler to check its rules. In the snapshot, consent gates submission. It sends no consent field to LeadAI and records neither a timestamp nor a wording version."
          }
        ]
      },
      {
        "id": "setup-mapping",
        "title": "5. Map the form fields to the LeadAI payload",
        "body": "Use these mappings to review the PHP handler. They come from the implementation record. Required refers to the WordPress form; the destination names are the fields sent to LeadAI.",
        "parts": [
          {
            "title": "Required contact fields",
            "text": "full_name → firstName and lastName. The first word becomes firstName and the remaining words become lastName, which can be empty. email → email after sanitization and address validation. phone → phone. The snapshot sends the entered phone; later tests report normalization before validation. Confirm before setup: obtain the current approved normalization code."
          },
          {
            "title": "Project fields → message",
            "text": "site_location, project_type and design_brief are required. preferred_date is optional. The handler assembles these into the message field under the heading “Website enquiry from Datum Projects”, using “Not provided” for an omitted date. The documented project type choices are Extension, Renovation and New Build."
          },
          {
            "title": "Website attribution → source",
            "text": "The handler sets source to the fixed value “Datum Projects Website”. The visitor does not enter it."
          }
        ]
      },
      {
        "id": "handoff",
        "title": "6. Check the HTTPS handoff",
        "body": "Verify the approved handler sends one server-side HTTPS POST per accepted enquiry to the test inbound lead address.",
        "parts": [
          {
            "title": "Request",
            "text": "Use bearer authorization and application/json for both Content-Type and Accept. The documented request timeout is 20 seconds. Check the JSON payload against step 5."
          },
          {
            "title": "Acknowledgement",
            "text": "The handler requires both a 2xx HTTP status and a JSON reply with ok set to true. On staging, activate the approved snippet and save the Contact Us page. Reopen as a visitor and verify that the form renders before testing."
          }
        ]
      },
      {
        "id": "setup-test",
        "title": "7. Submit one dummy enquiry and verify receipt",
        "body": "On the approved test Contact Us page, enter a fictional two-word name, the approved test email and phone, a fictional site location, a listed project type and a unique test marker in the design brief. For this example, leave the preferred date blank. Tick consent for the controlled test and submit once. Note the time.",
        "parts": [
          {
            "title": "Compare the record in LeadAI",
            "text": "Search the administrator-confirmed test workflow and stage for the dummy email and submission time. Open the enquiry. Compare firstName, lastName, email, phone and source to step 5. Check the message includes the unique test marker, location, project type and the omitted-date text “Not provided”. Record the time, field comparison and result in a redacted receipt."
          }
        ]
      },
      {
        "id": "delivery-checks",
        "title": "8. Trace a failed test",
        "body": "Use the observed result to choose the next check before repeating a submission.",
        "parts": [
          {
            "title": "Returned to Contact Us",
            "text": "For a security-check error, reload the form and check for a stale cached page. For a silent return, check whether autofill populated the honeypot. For a validation error, review the required fields, email format, phone and consent."
          },
          {
            "title": "Connection or provider error",
            "text": "For a connection error, check the private test endpoint, outbound access and timeout with the site owner. Have the LeadAI administrator check the credential for an authentication rejection. For a payload rejection, compare the reported field to step 5."
          },
          {
            "title": "Thank-you page but no visible enquiry",
            "text": "Check the timestamp, email, stage and workflow filters. A notification-email failure is separate from lead creation. Close the delivery test only when the matching record is visible in LeadAI."
          }
        ]
      },
      {
        "id": "form-handoff",
        "title": "October 25, 2026 · Published form reaches LeadAI",
        "body": "A controlled submission from the published WordPress form created an enquiry in LeadAI.",
        "parts": [
          {
            "title": "What was observed",
            "text": "The integration record describes a valid submission reaching the receiving system. It also records a required-field rejection and the confirmation page. The recorded journey ends at enquiry creation. Call attempts and bookings remain unverified."
          },
          {
            "title": "Historical receiving location",
            "text": "The October 25 test identified the workflow as “1.1 New Enquiries” and the stage as “NEW LEAD - WEBSITE/OUTBOUND”. The administrator must confirm the destination for a new test."
          }
        ]
      },
      {
        "id": "integration-notes",
        "title": "December 3, 2026 · Integration walkthrough documented",
        "body": "The documentation brought the form, validation rules, phone handling and LeadAI handoff into one account.",
        "parts": [
          {
            "title": "Why the date matters",
            "text": "December 3 dates the documentation. The evidence for creating an enquiry comes from the earlier controlled submission. The later notes distinguish that observation from the unverified upgrade bottleneck and downstream call outcomes."
          }
        ]
      },
      {
        "id": "verification",
        "title": "What the evidence covers",
        "body": "The documented integration reaches enquiry creation. The upgrade bottleneck and call outcomes remain unverified.",
        "parts": [
          {
            "title": "Evidence for delivery",
            "text": "The controlled test records an enquiry created in LeadAI. That supports the handoff for that submission. It does not establish current service health or delivery of every later enquiry."
          },
          {
            "title": "Evidence still needed",
            "text": "A claim about an attempted or connected call needs an outcome recorded by the calling service. The available material supplies no such outcome. The cause of the reported upgrade bottleneck also lacks supporting evidence."
          },
          {
            "title": "Next action",
            "text": "Ask the site owner to identify the current staging handler and how it loads its secret. Ask the LeadAI administrator to confirm the test destination and safe dummy inputs. Once both confirm, follow steps 1–8 and compare the receiving record with the submitted fields."
          }
        ]
      }
    ],
    "links": [],
    "pageTitle": "Connect the WordPress Contact form to LeadAI",
    "status": "Historical delivery verified"
  },
  {
    "id": "engineering-hub",
    "title": "Engineering Knowledge Hub",
    "body": "The library helps a reader turn a description of work into a sequence of engineering and review decisions. It contains 46 scenarios and 15 core frameworks.",
    "parts": [
      {
        "title": "Start from the assignment",
        "text": "Use a scenario when you know the task but need a method. For example, a website redesign has a scenario with workflow steps, roles, deliverables and a checklist. The linked core framework explains the method shared with related assignments."
      },
      {
        "title": "Follow the evidence through delivery",
        "text": "The seven gates take an assignment from planning and design through building, checking, acceptance, launch and maintenance. The templates include a project plan, a progress and quality report, and a release and handover report. They give the reader a place to record the evidence for those decisions."
      },
      {
        "title": "How to read a checklist",
        "text": "Checklist selections are stored in the reader’s browser. A tick helps the reader resume work. The project’s own review and release records establish its approval status."
      },
      {
        "title": "Verify the review candidate",
        "text": "Open a bookmarked scenario and a project directly, reload each, and compare the visible gate effort with the scenario matrix. Record the candidate and results for Par. Publication and independent acceptance require separate evidence."
      }
    ],
    "chapters": [
      {
        "id": "framework",
        "title": "November 23, 2026 · Engineering Framework V1.1",
        "body": "The framework dated November 23 sets out seven gates for engineering work, from planning through maintenance.",
        "parts": [
          {
            "title": "How the framework is used",
            "text": "The library’s Master framework reference connects each gate to a decision, an owner and evidence. A scenario supplies the activities for a particular job, while the gates provide a common sequence for reviewing it."
          }
        ]
      },
      {
        "id": "library-candidate",
        "title": "November 27, 2026 · First library review candidate",
        "body": "The public version history dates the V1.0 local review candidate to November 27. It contained 46 scenarios and 15 core frameworks.",
        "parts": [
          {
            "title": "What the milestone establishes",
            "text": "Readers could start with the problem they faced, select a scenario and follow it into the matching framework. The version history describes a review candidate at that date. Independent QA and release approval were still open."
          }
        ]
      },
      {
        "id": "hub-release-history",
        "title": "From the review library to the bookmarked Hub",
        "body": "The November library candidate organized work by scenario and framework. The public shell later kept two destinations: the Library for repeatable work and Project Documentation for evidence about a particular initiative. The old Command Center and Timeline links redirect into those destinations.",
        "parts": [
          {
            "title": "A failure that shaped the release check",
            "text": "Desktop Safari could read the files from disk while the HTTP listener was unavailable. That left repository-relative assets and direct reload untested. A loopback server subsequently mounted the release at /vionario-engineering-knowledge-hub/. Safari loaded the same candidate under that prefix at 1440px and 390px."
          },
          {
            "title": "V7 and the local archive",
            "text": "The office image, theme controls and synthesized cues were integrated into the real application. The V7 review checked the served bytes, routes, history, 46 workflows and 322 estimates. The CTO subsequently accepted the speaker check. This archive revision is a local candidate for a new review."
          },
          {
            "title": "How to qualify the next update",
            "text": "Reload a bookmarked project, copy a gate link and open it in a fresh tab, then search by project name. Compare the served asset inventory with the intended release folder before approving a personal push."
          }
        ]
      },
      {
        "id": "hub-domain-2026-12-05",
        "title": "Dec 5, 2026 | Branded Engineering Hub address",
        "body": "The Hub was verified over HTTPS at its branded address. Engineering Knowledge Library and Project Documentation remain its two main tabs.",
        "parts": [
          {
            "title": "What to review",
            "text": "WEB-01 contains the workflow and draft hands-on estimates. Datum documents the WordPress-to-LeadAI setup; call outcomes and the cause of the upgrade bottleneck remain unverified."
          },
          {
            "title": "Public evidence",
            "text": "https://engineering-hub.vionario.com/"
          }
        ]
      }
    ],
    "links": [
      {
        "title": "Open a worked scenario",
        "route": "#/s/WEB-02"
      },
      {
        "title": "Browse templates and checklists",
        "route": "#/r/templates"
      },
      {
        "title": "Start Here and worked examples",
        "route": "#/r/getting-started"
      },
      {
        "title": "Engineering Change Log",
        "route": "#/doc/engineering-change-log"
      }
    ],
    "status": "Public Hub live · branded HTTPS address"
  },
  {
    "id": "vionario-website",
    "title": "Vionario Website",
    "body": "The public website uses WordPress and Elementor so the content owner can edit its pages. The enhancement work rebuilds layouts on staging while preserving existing page addresses, metadata and the contact form.",
    "parts": [],
    "chapters": [
      {
        "id": "website-improvement-proposal",
        "title": "Vionario Website Improvement Proposal",
        "body": "Team review · Proposed content updates, not approved for release",
        "parts": [
          {
            "title": "Start with what the customer needs",
            "text": "Hi guys, here’s my proposal to improve the content on our website. We already have a live site and three working demos. What I want to improve is what a potential customer learns when they visit: Can Vionario help me? What will I get? How do I start?\n\nI’d write the first version for Australian service businesses and start with cleaning as our first example. DeepClean gives us something concrete to show, but it doesn’t limit who we can serve. This is a content update, not a full rebuild or an online store."
          },
          {
            "title": "1. Home: show people where to start",
            "text": "I’d put two choices near the top: “I need a new or better website” and “I have a website, but customers aren’t finding it.” Each goes to the relevant service, then to an example and a way to ask for help.\n\nSample headline: “Need a better website, or help getting found online?” Under it: “We build WordPress websites for service businesses and help improve the ones they already have. Tell us what isn’t working, and we’ll help you decide what to do next.”\n\nBelow that, show one demo, one example of a search finding, common questions, and the “Tell us what you need” button. Buyers shouldn’t have to book a call to find out what we actually offer."
          },
          {
            "title": "2. Services: explain what people get",
            "text": "Website design and development: Agree on what the business needs, who provides the content, and what visitors should be able to do. Show the design and get approval before building. Build in WordPress, let the customer try a private preview, test it, then launch with their sign-off. At handover, show them how to make the edits we agreed they can do.\n\nThe build quote should include standard launch work. List what’s included or charged separately for domain, hosting, licences, renewals, and ongoing support. Don’t promise that every expense is covered or publish prices and timeframes the team hasn’t agreed on.\n\nSearch visibility: Start with a short conversation. If they want a closer look, offer a paid review. Start with public checks and ask for limited access only if necessary. Check whether key pages can be found, whether they explain the services clearly, and whether customers can take the next step. The report says what we found, why it matters, and what to fix first. Customers can act on it themselves, hire us for agreed fixes, or add monitoring separately. Explain SEO, direct answers and AI search in plain language without promising rankings, traffic or mentions."
          },
          {
            "title": "3. Work: show how we make decisions",
            "text": "Keep DeepClean, BuildCraft and Climate. Next to the gallery, add two short examples that show the problem, what we did or recommended, and how we checked it.\n\nBuild example: On DeepClean, visitors might not know if they need a standard clean or a deep clean. Show the actual side-by-side comparison and explain how it helps someone decide before asking for a quote. Label DeepClean as a demo for a fictional business, not a client case study.\n\nSearch example: When we reviewed Vionario’s Work page, it showed three demos but its browser title still said “2 Examples.” Show the mismatch, recommend a title that describes the page, and explain that we’d check the title after publishing. That’s proof of what the review can find, not proof of a ranking improvement. Add client case studies only with permission and evidence."
          },
          {
            "title": "4. Videos: show what happens if someone hires us",
            "text": "Start with a short search-review video. Open with a problem the customer recognizes: “You have a website, but you’re not sure why customers aren’t finding it.” Show one page we’d check and one sample report finding. Explain that they can use the report themselves or ask us to make the fixes. End with “Tell us what you need.”\n\nThe second video follows a website from the first conversation to an approved design, a private WordPress build, testing, launch and handover. Use our own screens and have someone from the team explain a real decision. Add captions and a written summary, don’t autoplay, and put the Contact button below each video. The two storyboards are for review; the videos aren’t made yet."
          },
          {
            "title": "5. Contact: make the first message easy to write",
            "text": "Keep the existing form and where it sends enquiries. Add this above it: “Share your website if you have one. Tell us what isn’t working, or name a demo you liked. You don’t need to know which service you need yet.”\n\nGive every service page, Work example and video a clear next step. “Try the demo” can be an intermediate step, but “Tell us what you need” should be easy to find when someone is ready. Name who replies before promising a response time. The reply should address what the person actually said, not just send a generic booking link."
          },
          {
            "title": "How it should feel for a customer",
            "text": "A cleaning business owner sees the DeepClean comparison and sends this: “People call without knowing which cleaning service they need. Can you help me make the choices clearer on my website?” We reply to that specific problem and suggest where to look first. The owner doesn’t have to diagnose it or pick a package before talking to us."
          },
          {
            "title": "Questions worth answering on the site",
            "text": "Do I need a rebuild? Not necessarily. We’ll explain whether the existing site is worth improving and why.\n\nCan I use a demo as a starting point? Yes. Tell us what you liked and we can adapt the design and content to your business.\n\nWill I have to pay before I know what the review covers? No. Start with a short conversation. We’ll explain the scope and quote before you decide.\n\nCan I edit the website myself? We’ll agree on what you want to edit and show you how at handover.\n\nCan you guarantee higher rankings? No. We can show what we reviewed, what we changed, and what we observed if we’re monitoring it."
          },
          {
            "title": "What I’m asking the team to approve",
            "text": "Start with Home, Services, Work and Contact. Agree on the first buyer group and what each offer includes, then name who writes the copy, approves the evidence and claims, builds the pages, and answers enquiries. Put the first batch on staging before publishing. Make the search video alongside the page updates so it doesn’t hold up the rest. Agency and Insights can follow once the main journey works.\n\nBefore launch, ask someone who hasn’t worked on the site to try it on their phone. Can they tell what we sell, what they get, and how to start? Check the links and make sure the Contact form hasn’t changed. After launch, compare qualified enquiries against a baseline: are the right businesses contacting us, and do they already understand what they want help with?"
          }
        ]
      },
      {
        "id": "website-design-improvement-brief",
        "title": "Home and Agency Design Improvement Brief",
        "body": "Team review · Visual updates only · Staging preview proposed; no WordPress changes approved.",
        "parts": [
          {
            "title": "Decision requested",
            "text": "Approve a staging-only preview of four visual updates. Choose a hero direction after reviewing desktop and mobile samples. A live WordPress release would be a separate decision."
          },
          {
            "title": "Agency",
            "text": "Remove the STEP 01–04 labels above Discover, Design, Deliver and Improve. Keep their headings, descriptions and order. Replace the large decorative V in the hero with a faded official Vionario logo. Leave the navigation logo alone."
          },
          {
            "title": "Home",
            "text": "Replace the posed hero image with a more natural visual. Compare a genuine, approved team photo against a screenshot of Vionario work. Refresh the three featured article thumbnails with topic-specific visuals."
          },
          {
            "title": "Scope",
            "text": "Design and imagery only. Keep page copy, article titles and links, navigation, forms and search metadata unchanged. This is separate from the broader website content proposal."
          },
          {
            "title": "Recommended direction",
            "text": "Lead with an approved work screenshot and compare it with a genuine team photo if one is available. If the work shown is a fictional demo, label it as a demo. Do not pass off stock models as staff or demos as paid client work."
          },
          {
            "title": "Review checks",
            "text": "On desktop and mobile: no visible step numbers; process order preserved; official watermark is subtle; hero text and calls to action remain readable; article crops match their topics; links still work; no horizontal overflow. Review keyboard focus, alt text and decorative image treatment."
          }
        ]
      },
      {
        "id": "template-to-page",
        "title": "From the redesign brief to a saved page",
        "body": "The redesign had to preserve six main page addresses, seven Insights articles, search metadata and the working form while making layouts editable in Elementor.",
        "parts": [
          {
            "title": "Design and staging",
            "text": "The team imported 13 review templates and checked 353 planned internal link replacements. A template stores reusable content. The public URL resolves to a WordPress page with its own saved revision. Record both identities, then compare the approved staging layout with that page."
          },
          {
            "title": "What went wrong",
            "text": "An Article Master import introduced duplicate media. The operator rolled back that import. For the next transfer, verify the backup and restore procedure first, then compare the media inventory and article links on staging."
          },
          {
            "title": "What the earlier checks covered",
            "text": "The D-23 operator record lists 39 responsive combinations and a database restore rehearsal. This tested the recorded pages and database backup. It left full-site recovery to be qualified."
          },
          {
            "title": "Which baseline was accepted",
            "text": "The historical D-23 release closed with documented exceptions for the existing six main pages and seven articles. That protected set included Home, Services, Work, Agency, Insights and Contact. The later redesign needed its own revision, test evidence and release decision for each affected page."
          }
        ]
      },
      {
        "id": "site-enhancement",
        "title": "What changed on Home and Services",
        "body": "The earlier website handoff reported six main pages and seven Insights articles published. The later enhancement record covers a different scope. It records a provisional Home deployment and an edited Services layout.",
        "parts": [
          {
            "title": "Implementation decision",
            "text": "Keep the Services design editable in Elementor. Compare the saved template with the actual page revision before transferring another layout."
          },
          {
            "title": "What the December 3 evidence covers",
            "text": "A screenshot showed the enhanced Services headline and four cards on the public page. The active navigation indicator still pointed to Home. The screenshot alone cannot establish the saved revision, signed-out behavior or independent acceptance."
          }
        ]
      },
      {
        "id": "site-release-check",
        "title": "Verify the saved page",
        "body": "Next, identify the saved Services revision and compare it with the signed-out page. Check the active navigation and all four section anchors at desktop, tablet and phone widths.",
        "parts": [
          {
            "title": "Evidence for a release decision",
            "text": "Record the page revision, tested links and form result, responsive findings and tested restore. Submit that exact candidate for independent QA, operator acceptance and a separate CTO release decision. The historical record leaves those decisions open."
          }
        ]
      },
      {
        "id": "contact-release",
        "title": "Contact and the release boundary",
        "body": "The November 30 owner handoff reported all six main pages and seven articles live. It records the native Elementor Contact page retaining its existing form, a signed-out submission and a matching notification. That is historical evidence for this version.",
        "parts": [
          {
            "title": "What still needed a decision",
            "text": "Backup availability and full-site recovery, a broader regression pass, the privacy notice and final website acceptance remained open. In the subsequent enhancement sequence, Home was provisional, Services had an observed public rendering, and Work, Agency, Insights and Contact were queued."
          },
          {
            "title": "Handoff",
            "text": "Name the page revision and form destination in the private release record. Compare the signed-out navigation, anchor targets, search metadata and phone layout. Ask the reviewer to record failed or skipped checks before an operator seeks release authorization."
          }
        ]
      },
      {
        "id": "contact-cta-2026-12-05",
        "title": "Dec 5, 2026, 7:21 p.m. Manila | Contact button update",
        "body": "The live Contact page received a frontend-only change. The submit button fills the form at 56 px high instead of appearing as a narrow pill.",
        "parts": [
          {
            "title": "Verified",
            "text": "The operator confirmed the style at desktop and 360 px widths, and found the new CSS and same seven-field form in the public response. No form configuration, page address or SEO changed."
          },
          {
            "title": "Still open",
            "text": "No enquiry was submitted; delivery was not tested. Insights article UI work is separate from the six main pages."
          },
          {
            "title": "Public evidence",
            "text": "https://vionario.com/contact/"
          }
        ]
      }
    ],
    "links": [
      {
        "title": "Website redesign workflow",
        "route": "#/s/WEB-02/workflow"
      },
      {
        "title": "Original website build",
        "route": "#/doc/website-build"
      },
      {
        "title": "Engineering Change Log",
        "route": "#/doc/engineering-change-log"
      },
      {
        "title": "Hostinger & WordPress Field Guide",
        "route": "#/doc/hostinger-wordpress-field-guide"
      }
    ],
    "status": "Six main pages live · article UI tracked separately"
  },
  {
    "id": "website-build",
    "title": "Original Vionario website",
    "body": "The original site introduced Vionario’s digital marketing and business automation services. The preserved build contains Home, Services, Blog, Contact and an automation article, shared styles and scripts, and crawler files.",
    "parts": [
      {
        "title": "What the record establishes",
        "text": "The source tree separates static pages and assets from a Python service. The V2 decisions protected the V1 baseline on main with a version tag and opened a separate worktree. This kept an experimental replacement from changing the accepted starting point."
      },
      {
        "title": "Open work and next action",
        "text": "Use the preserved page and article inventory to identify incoming links and business journeys before another rebuild. An exact first-publication receipt for this static checkout is unavailable."
      }
    ],
    "chapters": [
      {
        "id": "website-build-decisions",
        "title": "Why the stack changed",
        "body": "The V2 checkpoint describes a homepage-first Astro foundation with React interactions, an existing FastAPI backend and WordPress for editorial publishing. PostgreSQL was deferred. This was a separate development track.",
        "parts": [
          {
            "title": "Delivery decision",
            "text": "The October 26–27 company website direction selected WordPress and Elementor for the public pages. Native editing and a staging-only rebuild let the page owner review and maintain content. The later six-page and seven-article handoff belongs to this WordPress generation."
          },
          {
            "title": "Lesson for the next brief",
            "text": "Record whether the output is a static page, reusable layout or saved public page. For each visitor journey, identify who can edit it, which address must survive and what receipt would demonstrate delivery."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-01 workflow",
        "route": "#/s/WEB-01/workflow"
      },
      {
        "title": "WordPress and Elementor redesign",
        "route": "#/doc/vionario-website"
      }
    ],
    "status": "Historical build · preserved baseline"
  },
  {
    "id": "signflow",
    "title": "SignFlow",
    "body": "SignFlow tested whether staff could place fields on a PDF and guide fictional signers through a sequential signing process. The preserved S13 demonstration covered a three-page document and two signers.",
    "parts": [
      {
        "title": "What the record establishes",
        "text": "The November 21 handoff and November 23 demonstration describe completed PDFs, an evidence chain and restart persistence. The technical demo checklist passed 13 of 13 checks. Scoped engineering review passed. Real contracts and public operation remained outside the accepted scope."
      },
      {
        "title": "Open work and next action",
        "text": "Qualify a specific deployment candidate, storage, database portability, email delivery and remaining negative paths before asking for a pilot decision. A provider comparison and an isolated PostgreSQL lab did not qualify the application for public signing."
      }
    ],
    "chapters": [
      {
        "id": "signflow-editor",
        "title": "A field moved in the staff preview",
        "body": "An integer-formatting bug removed trailing zeros from displayed coordinates: 70 appeared as 7. Stored data, the signer view and the PDF retained the correct geometry.",
        "parts": [
          {
            "title": "Repair",
            "text": "The formatter now strips trailing zeros only after a decimal point. The editor gained drag, resize, keyboard and numeric placement controls. Staff could review fields against the same page geometry used for the output."
          },
          {
            "title": "Verification",
            "text": "Restoring the older formatter made nine of ten geometry/editor checks fail. The corrected editor journey passed 16 of 16 steps on a fresh run, after restart and in the rehearsal copy. Those checks give a reviewer a reproducible regression case."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      },
      {
        "title": "Earlier Datum prototype",
        "route": "#/doc/datum-signflow"
      }
    ],
    "status": "Local proof of concept · demo accepted"
  },
  {
    "id": "datum-signflow",
    "title": "Datum SignFlow V1 and V2",
    "body": "V1 preserved the visual concept and an Apps Script scaffold. V2 used a local browser editor, Python and SQLite to place signer-specific fields on actual PDF pages and produce a completed document.",
    "parts": [],
    "chapters": [
      {
        "id": "datum-signflow-evidence",
        "title": "Evidence and next action",
        "body": "In the November 12 handoff, 13 frontend checks and seven backend checks passed. One backend check was blocked by loopback binding. Source preservation passed 15 checksum comparisons.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Verify the blocked case and confirm reuse rights before adopting historical assets. The later Genesis SignFlow demonstration has a separate candidate and acceptance record."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      },
      {
        "title": "Later SignFlow demonstration",
        "route": "#/doc/signflow"
      }
    ],
    "status": "Archived local prototypes"
  },
  {
    "id": "genesis",
    "title": "Project Genesis",
    "body": "Genesis brought organization membership, roles, tickets, audit history and a dashboard into a Django modular monolith. Shared authentication and explicit tenant boundaries supported several workflows in one application.",
    "parts": [],
    "chapters": [
      {
        "id": "genesis-evidence",
        "title": "Evidence and next action",
        "body": "The historical core review recorded 204 of 204 tests and 110 of 111 browser checkpoints with findings. A November 18 consolidation identified the hardened working tree. Later CRM and signing experiments remained separate from the core acceptance baseline.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Review the hardened candidate against the earlier findings and repeat cross-organization access checks before promoting a module. The consolidation identifies source lineage, not production authorization."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-09 workflow",
        "route": "#/s/DEV-09/workflow"
      },
      {
        "title": "SignFlow local demonstration",
        "route": "#/doc/signflow"
      }
    ],
    "status": "Local platform foundation"
  },
  {
    "id": "viontrio",
    "title": "Viontrio AI",
    "body": "The Blueprint brings the Genesis platform, CRM and assistant planning into one proposed lead-to-booking journey. Consent, tenant boundaries, human handoff and an auditable decision trail are design requirements.",
    "parts": [],
    "chapters": [
      {
        "id": "viontrio-evidence",
        "title": "Evidence and next action",
        "body": "The November 30 blueprint and a subsequent synthetic frontend study describe different artifacts. The local interface illustrates navigation and a simulated sign-in journey. It provides no live identity, calling or booking service.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Await the CEO’s Blueprint review. Record requested revisions and an explicit scope decision before authorizing implementation."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Blueprint submitted · awaiting CEO review"
  },
  {
    "id": "template-vault",
    "title": "Template Factory and Template Vault",
    "body": "The factory develops fictional multi-page industry sites. The Vault concept would distribute reusable Elementor packages. The first batch selected construction, cleaning and HVAC.",
    "parts": [],
    "chapters": [
      {
        "id": "template-vault-evidence",
        "title": "Evidence and next action",
        "body": "A public concept card describes a design. A staging demo has a navigable site. A reusable template needs an export that imports cleanly and remains natively editable. Each requires its own evidence.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "For each demo, identify the export, import it into a clean staging site, edit a native section, test navigation at phone width and record independent review before distribution."
          }
        ]
      },
      {
        "id": "template-vault-2026-12-05",
        "title": "Dec 5, 2026, reported live by 7:08 p.m. Manila | Three Work demos",
        "body": "DeepClean, BuildCraft and Climate are live as editable Elementor pages. Each is linked from its Work card and marked fictional.",
        "parts": [
          {
            "title": "Verified",
            "text": "The operator confirmed all four public responses without cookies. Each demo leads back to Work and to Contact and has no form or input fields."
          },
          {
            "title": "Still open",
            "text": "Clean export and re-import for client reuse is not verified. The time above is when release was reported, not the exact publish time."
          },
          {
            "title": "Public evidence",
            "text": "https://vionario.com/work/ | https://vionario.com/deepclean-demo/ | https://vionario.com/buildcraft-demo/ | https://vionario.com/climate-demo/"
          }
        ]
      },
      {
        "id": "vault-v2-staging-2026-12-06",
        "title": "Dec 6, 2026 Manila | V2 staging checkpoint before release",
        "body": "The three published demos remain the public baseline. The V2 pass compares each original industry concept with the current demo and a revised candidate.",
        "parts": [
          {
            "title": "Staging checkpoint",
            "text": "Three private draft pages were reported created. The DeepClean layout was seen in the staging editor. Browser acceptance, final asset rights and production rollout are not yet confirmed."
          },
          {
            "title": "Release decision",
            "text": "Verify the three candidates against their design references before publishing. Record live links, release time and signed-out checks only once verified. Native draft creation does not prove reusable exports."
          },
          {
            "title": "Superseded by release",
            "text": "This is a historical staging checkpoint. See the dated V2 release entry for the public outcome."
          }
        ]
      },
      {
        "id": "template-vault-v2-outcome-2026-12-06",
        "title": "Dec 6, 2026, 10:51–10:53 a.m. Manila | Template Vault V2 released",
        "body": "DeepClean, BuildCraft and Climate were updated on their existing public WordPress URLs. The revised demos use native Elementor layouts, industry-specific content and improved mobile presentation. Work and Contact were unchanged according to the release report.",
        "parts": [
          {
            "title": "Release times · Manila",
            "text": "DeepClean 10:51:40 a.m.; BuildCraft 10:52:25 a.m.; Climate 10:53:03 a.m. Times are from the release operator’s report."
          },
          {
            "title": "What shipped",
            "text": "DeepClean shows a room-by-room checklist and a Standard versus Deep Clean comparison. BuildCraft explains the quote process and labels its generated renovation hero as fictional. Climate offers repair, maintenance and replacement paths. All three remain fictional demos and collect no form data."
          },
          {
            "title": "What was verified",
            "text": "A public browser opened the revised content at all three URLs without an admin bar. Each had one main heading, no forms and a link back to Work. The operator separately reported checks of public responses rendered at desktop and phone widths, contrast, images, anchors and live keyboard focus. A recovery copy was checked for each page before rollout."
          },
          {
            "title": "Still open",
            "text": "This release does not establish that the demos can be exported and cleanly re-imported for client reuse. The public pages show image credits and licence links; independent legal review was not part of this release."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-07 workflow",
        "route": "#/s/WEB-07/workflow"
      },
      {
        "title": "BuildCraft",
        "route": "#/doc/buildcraft"
      },
      {
        "title": "DeepClean",
        "route": "#/doc/deepclean"
      },
      {
        "title": "Climate",
        "route": "#/doc/climate"
      },
      {
        "title": "Engineering Change Log",
        "route": "#/doc/engineering-change-log"
      },
      {
        "title": "Hostinger & WordPress Field Guide",
        "route": "#/doc/hostinger-wordpress-field-guide"
      },
      {
        "title": "Live DeepClean V2",
        "route": "https://vionario.com/deepclean-demo/"
      },
      {
        "title": "Live BuildCraft V2",
        "route": "https://vionario.com/buildcraft-demo/"
      },
      {
        "title": "Live Climate V2",
        "route": "https://vionario.com/climate-demo/"
      }
    ],
    "status": "V2 live on all three demos · client reuse unverified"
  },
  {
    "id": "buildcraft",
    "title": "BuildCraft",
    "body": "A six-page construction pilot tested an industry-specific Elementor site.",
    "parts": [],
    "chapters": [
      {
        "id": "buildcraft-evidence",
        "title": "Evidence and next action",
        "body": "A migrated local workspace exists. The later first-batch direction selected a Modern Industrial design.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Match the actual export to the current design, then obtain a clean import and a staging review."
          }
        ]
      },
      {
        "id": "public-demo-2026-12-05",
        "title": "Dec 5, 2026 | Public demo available",
        "body": "This fictional demo is live as a native Elementor page linked from Work. It contains no data-entry form. A clean, reusable client export is a separate milestone.",
        "parts": [
          {
            "title": "Public demo",
            "text": "https://vionario.com/buildcraft-demo/"
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-01 workflow",
        "route": "#/s/WEB-01/workflow"
      },
      {
        "title": "Template Factory and Vault",
        "route": "#/doc/template-vault"
      },
      {
        "title": "Engineering Change Log",
        "route": "#/doc/engineering-change-log"
      },
      {
        "title": "Open live BuildCraft V2",
        "route": "https://vionario.com/buildcraft-demo/"
      },
      {
        "title": "V2 release record",
        "route": "#/doc/vault-v2-release-2026-12-06"
      }
    ],
    "status": "Fictional V2 demo live · clean export unverified"
  },
  {
    "id": "deepclean",
    "title": "DeepClean",
    "body": "Six native Elementor page drafts explored a cleaning-services demo.",
    "parts": [],
    "chapters": [
      {
        "id": "deepclean-evidence",
        "title": "Evidence and next action",
        "body": "The migrated workspace and export record support an earlier local milestone. The approved first-batch direction is Clean Scandinavian.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Verify package identity and clean-site import, then review the complete navigable demo."
          }
        ]
      },
      {
        "id": "public-demo-2026-12-05",
        "title": "Dec 5, 2026 | Public demo available",
        "body": "This fictional demo is live as a native Elementor page linked from Work. It contains no data-entry form. A clean, reusable client export is a separate milestone.",
        "parts": [
          {
            "title": "Public demo",
            "text": "https://vionario.com/deepclean-demo/"
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-07 workflow",
        "route": "#/s/WEB-07/workflow"
      },
      {
        "title": "Template Factory and Vault",
        "route": "#/doc/template-vault"
      },
      {
        "title": "Engineering Change Log",
        "route": "#/doc/engineering-change-log"
      },
      {
        "title": "Open live DeepClean V2",
        "route": "https://vionario.com/deepclean-demo/"
      },
      {
        "title": "V2 release record",
        "route": "#/doc/vault-v2-release-2026-12-06"
      }
    ],
    "status": "Fictional V2 demo live · clean export unverified"
  },
  {
    "id": "climate",
    "title": "Climate HVAC",
    "body": "Climate is the working name for the HVAC demonstration in the first batch.",
    "parts": [],
    "chapters": [
      {
        "id": "climate-evidence",
        "title": "Evidence and next action",
        "body": "The Sleek Corporate direction was selected. A complete editable site or accepted export has no supporting receipt.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Review the multi-page staging candidate when an identified export and import result exist."
          }
        ]
      },
      {
        "id": "public-demo-2026-12-05",
        "title": "Dec 5, 2026 | Public demo available",
        "body": "This fictional demo is live as a native Elementor page linked from Work. It contains no data-entry form. A clean, reusable client export is a separate milestone.",
        "parts": [
          {
            "title": "Public demo",
            "text": "https://vionario.com/climate-demo/"
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-01 workflow",
        "route": "#/s/WEB-01/workflow"
      },
      {
        "title": "Template Factory and Vault",
        "route": "#/doc/template-vault"
      },
      {
        "title": "Engineering Change Log",
        "route": "#/doc/engineering-change-log"
      },
      {
        "title": "Open live Climate V2",
        "route": "https://vionario.com/climate-demo/"
      },
      {
        "title": "V2 release record",
        "route": "#/doc/vault-v2-release-2026-12-06"
      }
    ],
    "status": "Fictional V2 demo live · clean export unverified"
  },
  {
    "id": "motion-study",
    "title": "MotionSites Elementor study",
    "body": "A native Elementor experiment explored motion for selected website sections.",
    "parts": [],
    "chapters": [
      {
        "id": "motion-study-evidence",
        "title": "Evidence and next action",
        "body": "The November 23 operator check was followed by independent findings on reduced motion and evidence of native editability.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Retest the motion preference and edit the actual native component before adopting an effect."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-11 workflow",
        "route": "#/s/WEB-11/workflow"
      }
    ],
    "status": "Local draft · review findings"
  },
  {
    "id": "site-contingency",
    "title": "Website contingency rebuild",
    "body": "An isolated rebuild preserved six page layouts and Insights articles as a fallback.",
    "parts": [],
    "chapters": [
      {
        "id": "site-contingency-evidence",
        "title": "Evidence and next action",
        "body": "The V2.2 handoff froze a locally self-verified candidate after earlier review. Its acceptance was withheld.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Reconcile the frozen version with the protected site and obtain a recovery decision before considering replacement."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "INF-05 workflow",
        "route": "#/s/INF-05/workflow"
      }
    ],
    "status": "Frozen local fallback"
  },
  {
    "id": "article-master",
    "title": "Insights publishing and Article Master",
    "body": "The publishing track sought a repeatable way to maintain article layout while preserving existing published pages.",
    "parts": [],
    "chapters": [
      {
        "id": "article-master-evidence",
        "title": "Evidence and next action",
        "body": "The Article Master import created duplicate media and was rolled back. A local template and a published article have separate identities.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Run an isolated import and compare media counts, permanent links and the article revision before another transfer."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-12 workflow",
        "route": "#/s/WEB-12/workflow"
      }
    ],
    "status": "Historical import rolled back"
  },
  {
    "id": "datum-recovery",
    "title": "Datum website recovery",
    "body": "A WordPress outage in October exposed raw Elementor markup. Runtime diagnostics recorded missing PHP extensions and a rendering error.",
    "parts": [],
    "chapters": [
      {
        "id": "datum-recovery-evidence",
        "title": "Evidence and next action",
        "body": "The operator restored an incident backup. The initiating infrastructure change was never established.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Keep the restore result separate from root-cause attribution. Verify required runtime components and representative page renders in a recovery rehearsal."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "INF-04 workflow",
        "route": "#/s/INF-04/workflow"
      }
    ],
    "status": "Historical recovery"
  },
  {
    "id": "datum-growth",
    "title": "Datum search and discovery",
    "body": "A September search assessment informed separate options for organic discovery, local Maps presence and paid search.",
    "parts": [],
    "chapters": [
      {
        "id": "datum-growth-evidence",
        "title": "Evidence and next action",
        "body": "The November reconciliation describes proposals. It supplies no campaign activation or measured acquisition outcome.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Identify the approved channel and measurement period before treating any proposal as delivery."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "SEO-01 workflow",
        "route": "#/s/SEO-01/workflow"
      }
    ],
    "status": "Assessment delivered · proposals pending"
  },
  {
    "id": "crm-pilot",
    "title": "CRM Pilot, Vinny CRM and AI Staff",
    "body": "The pilot began with an empty Leads workspace. A separate Genesis fork explored contacts, companies, opportunities and activities.",
    "parts": [],
    "chapters": [
      {
        "id": "crm-pilot-evidence",
        "title": "Evidence and next action",
        "body": "The pilot README records code creation with runtime verification pending. Vinny CRM and assistant planning fed later Viontrio requirements.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Identify the exact baseline and verify its behavior before considering reuse in the unified product."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Historical prototypes and plans"
  },
  {
    "id": "delivery-kit",
    "title": "Engineering Workflow and Delivery Kit",
    "body": "The Practical Playbook outlined seven delivery scenarios. A later local CLI tracked fictional evidence and simulated approvals across seven gates.",
    "parts": [],
    "chapters": [
      {
        "id": "delivery-kit-evidence",
        "title": "Evidence and next action",
        "body": "The November 26 static review found batch failures. A November 27 implementer report documented remediation. The independent-QA assignment requested a fresh review.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Obtain an independent verdict on the repaired candidate before adopting the CLI or changing engineering policy."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-05 workflow",
        "route": "#/s/DEV-05/workflow"
      }
    ],
    "status": "Parked local experiment"
  },
  {
    "id": "engineering-intelligence",
    "title": "Engineering Intelligence and CAO",
    "body": "The research track evaluated tools for engineering coordination. Inventory and targeted security review preceded a restricted fictional-routing lab.",
    "parts": [],
    "chapters": [
      {
        "id": "engineering-intelligence-evidence",
        "title": "Evidence and next action",
        "body": "An initial installation hold and a later authorized lab applied to different dates. The isolated pilot was reported complete within tested scope by November 29.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Review the scoped lab evidence before any adoption decision. Production orchestration remains unqualified."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Research held · scoped lab tested"
  },
  {
    "id": "cli-bridge",
    "title": "Native CLI Bridge",
    "body": "This separate experiment examined a bridge between local engineering assistants.",
    "parts": [],
    "chapters": [
      {
        "id": "cli-bridge-evidence",
        "title": "Evidence and next action",
        "body": "The recorded milestone was a dry run. The security review withheld progression to live agent execution.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Resolve the review findings in a bounded test design before seeking a new decision."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Parked after review"
  },
  {
    "id": "sentinel",
    "title": "Vionario Sentinel",
    "body": "Sentinel proposed authorized-channel monitoring and alerts with a small local store.",
    "parts": [],
    "chapters": [
      {
        "id": "sentinel-evidence",
        "title": "Evidence and next action",
        "body": "The register records the monitoring concept and a possible later Genesis integration. Neither has an implementation receipt.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Define permitted events, retention and a human alert owner before requesting a synthetic trial."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "AUT-01 workflow",
        "route": "#/s/AUT-01/workflow"
      }
    ],
    "status": "Deferred proposal"
  },
  {
    "id": "seo-tool",
    "title": "Vionario SEO Audit Tool",
    "body": "An evidence-first audit utility explored collecting findings through a local CLI.",
    "parts": [],
    "chapters": [
      {
        "id": "seo-tool-evidence",
        "title": "Evidence and next action",
        "body": "The audit tool appears in the recovery inventory. A future Genesis audit module was a separate possibility.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Identify the tested revision and an example report before resuming or integrating the utility."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "SEO-01 workflow",
        "route": "#/s/SEO-01/workflow"
      }
    ],
    "status": "Historical local experiment"
  },
  {
    "id": "academy",
    "title": "WordPress and Elementor Academy",
    "body": "The Academy organized operator exercises and workstation qualification for native website work.",
    "parts": [],
    "chapters": [
      {
        "id": "academy-evidence",
        "title": "Evidence and next action",
        "body": "Training records and workstation readiness supported supervised practice. They did not authorize publishing customer work.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Complete the outstanding qualification with evidence from an isolated exercise."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-03 workflow",
        "route": "#/s/WEB-03/workflow"
      }
    ],
    "status": "Delegated training"
  },
  {
    "id": "workstation",
    "title": "Engineering workstation readiness",
    "body": "A training workstation supported local site work and QA. Storage pressure later interrupted the QA environment.",
    "parts": [],
    "chapters": [
      {
        "id": "workstation-evidence",
        "title": "Evidence and next action",
        "body": "A temporary workaround restored the review path. The underlying storage remediation remained open.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Verify available space and repeat a representative staging check after the controlled repair."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "INF-08 workflow",
        "route": "#/s/INF-08/workflow"
      }
    ],
    "status": "Accepted with exceptions"
  },
  {
    "id": "task-training",
    "title": "Task Manager training application",
    "body": "The exercise used a task-management application to practice delivery and review.",
    "parts": [],
    "chapters": [
      {
        "id": "task-training-evidence",
        "title": "Evidence and next action",
        "body": "Fifty-two internal checks passed while four independent findings remained. The two verdicts measured different things.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Retest the four findings against the identified candidate before recording training acceptance."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-03 workflow",
        "route": "#/s/DEV-03/workflow"
      }
    ],
    "status": "Training candidate · findings open"
  },
  {
    "id": "store-training",
    "title": "Dota Market storefront exercise",
    "body": "A fictional WooCommerce storefront provided a checkout and responsive-design exercise.",
    "parts": [],
    "chapters": [
      {
        "id": "store-training-evidence",
        "title": "Evidence and next action",
        "body": "The register lists backup, checkout, mobile and independent review as outstanding.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Use fictional transactions on staging and record the checkout and recovery results for the reviewer."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "WEB-08 workflow",
        "route": "#/s/WEB-08/workflow"
      }
    ],
    "status": "Training demo"
  },
  {
    "id": "form-automation",
    "title": "Form intake automation",
    "body": "A proposed Forminator and Make workflow would route form intake to team reporting and an acknowledgement.",
    "parts": [],
    "chapters": [
      {
        "id": "form-automation-evidence",
        "title": "Evidence and next action",
        "body": "The register describes the destinations. It does not establish a running automation or permission to send customer data.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Agree field ownership and use a synthetic record in an approved test flow before activation review."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "AUT-02 workflow",
        "route": "#/s/AUT-02/workflow"
      }
    ],
    "status": "Assigned · activation unverified"
  },
  {
    "id": "notion",
    "title": "Company knowledge workspace",
    "body": "A proposed Notion workspace would organize team records alongside the technical register.",
    "parts": [],
    "chapters": [
      {
        "id": "notion-evidence",
        "title": "Evidence and next action",
        "body": "The register identifies the ownership question and the need to avoid conflicting sources.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Confirm the authoritative record for each decision and qualify permissions before adoption."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DSC-01 workflow",
        "route": "#/s/DSC-01/workflow"
      }
    ],
    "status": "Assigned · configuration unverified"
  },
  {
    "id": "lead-research",
    "title": "Lead-finder research",
    "body": "The initiative explored ways to identify potential leads for a marketing workflow.",
    "parts": [],
    "chapters": [
      {
        "id": "lead-research-evidence",
        "title": "Evidence and next action",
        "body": "Research scope is documented. No authorized automated outreach or delivery result is recorded.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Define the permitted research inputs and review sample output before proposing any downstream action."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "AUT-04 workflow",
        "route": "#/s/AUT-04/workflow"
      }
    ],
    "status": "Exploratory"
  },
  {
    "id": "acquisition",
    "title": "Client acquisition pipelines",
    "body": "Two acquisition pipelines were identified for sales and marketing coordination.",
    "parts": [],
    "chapters": [
      {
        "id": "acquisition-evidence",
        "title": "Evidence and next action",
        "body": "The register assigns planning ownership without an engineering deployment or measured conversion result.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Document pipeline stages, ownership and acceptance criteria before connecting systems."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "AUT-05 workflow",
        "route": "#/s/AUT-05/workflow"
      }
    ],
    "status": "Planned"
  },
  {
    "id": "reporting",
    "title": "Team reporting integrations",
    "body": "This initiative considered connecting team reporting with document and assistant APIs.",
    "parts": [],
    "chapters": [
      {
        "id": "reporting-evidence",
        "title": "Evidence and next action",
        "body": "Discovery is recorded. Automatic reporting and a verified integration remain unconfirmed.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Map the source fields, review step and destination using a fictional report."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "AUT-02 workflow",
        "route": "#/s/AUT-02/workflow"
      }
    ],
    "status": "Discovery"
  },
  {
    "id": "capacity",
    "title": "Delivery capacity planning",
    "body": "The capacity proposal sought a shared view of concurrent assignments, owners, QA and work in progress.",
    "parts": [],
    "chapters": [
      {
        "id": "capacity-evidence",
        "title": "Evidence and next action",
        "body": "The register describes an operating model rather than an implemented scheduling system.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Reconcile active assignments and approval waits with available hands-on capacity before adopting the model."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DSC-01 workflow",
        "route": "#/s/DSC-01/workflow"
      }
    ],
    "status": "Parked proposal"
  },
  {
    "id": "strategy",
    "title": "Engineering strategic planning",
    "body": "The planning work organized priorities and dependencies for engineering delivery.",
    "parts": [],
    "chapters": [
      {
        "id": "strategy-evidence",
        "title": "Evidence and next action",
        "body": "The December 1 closure accepted a planning scope. Execution and project release required separate decisions.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Use the approved plan to define a specific assignment and its acceptance criteria."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DSC-01 workflow",
        "route": "#/s/DSC-01/workflow"
      }
    ],
    "status": "Planning scope accepted"
  },
  {
    "id": "cco",
    "title": "Trusted engineering workspace",
    "body": "The workspace qualification established a bounded environment for engineering tasks.",
    "parts": [],
    "chapters": [
      {
        "id": "cco-evidence",
        "title": "Evidence and next action",
        "body": "The revised operational scope closed separately from the orchestration experiments and the public Hub.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Recheck the qualified environment and permissions when the assignment scope changes."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "INF-07 workflow",
        "route": "#/s/INF-07/workflow"
      }
    ],
    "status": "Scoped operational acceptance"
  },
  {
    "id": "infra",
    "title": "Infrastructure and security oversight",
    "body": "The oversight track maintains review of operating risks and controlled infrastructure changes.",
    "parts": [],
    "chapters": [
      {
        "id": "infra-evidence",
        "title": "Evidence and next action",
        "body": "The register retains this work as an ongoing responsibility without a project completion percentage.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Name the affected system and evidence owner for each pending change and verify recovery readiness."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "INF-03 workflow",
        "route": "#/s/INF-03/workflow"
      }
    ],
    "status": "Standing oversight"
  },
  {
    "id": "engineering-os",
    "title": "Engineering OS and change control",
    "body": "The research backlog proposed an engineering operating outline and an upgrade review process.",
    "parts": [],
    "chapters": [
      {
        "id": "engineering-os-evidence",
        "title": "Evidence and next action",
        "body": "Drafts were recorded without adoption. Automated intelligence briefings were not scheduled.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Review the change-control draft before requesting an operational trial."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Draft · deferred"
  },
  {
    "id": "freellm",
    "title": "FreeLLMAPI evaluation",
    "body": "The team considered an experimental model gateway for evaluation.",
    "parts": [],
    "chapters": [
      {
        "id": "freellm-evidence",
        "title": "Evidence and next action",
        "body": "No qualified installation or approved use with confidential work is recorded.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Document the evaluation boundary before a fictional-data comparison."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Parked research"
  },
  {
    "id": "zipwp",
    "title": "ZipWP evaluation",
    "body": "A site-generation evaluation examined a possible website tool outside the official production build.",
    "parts": [],
    "chapters": [
      {
        "id": "zipwp-evidence",
        "title": "Evidence and next action",
        "body": "The register distinguishes the evaluation from the Academy storefront and from a website adoption decision.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Compare an identified sample export against native editing and portability requirements."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Deferred research"
  },
  {
    "id": "hermes",
    "title": "Hermes Agent evaluation",
    "body": "An agent tooling study entered the engineering research backlog.",
    "parts": [],
    "chapters": [
      {
        "id": "hermes-evidence",
        "title": "Evidence and next action",
        "body": "The inventory records an experiment without a verified adoption decision.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Locate the evaluation report and define a bounded comparison before reopening it."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Deferred research"
  },
  {
    "id": "ux-tools",
    "title": "UI UX Pro Max evaluation",
    "body": "Design tooling was considered alongside other engineering productivity experiments.",
    "parts": [],
    "chapters": [
      {
        "id": "ux-tools-evidence",
        "title": "Evidence and next action",
        "body": "The register identifies a research item. It supplies no accepted production workflow.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Locate a dated comparison with the existing design workflow before recommending adoption."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Deferred research"
  },
  {
    "id": "layout-validator",
    "title": "SignFlow layout validator",
    "body": "A separate layout utility was considered for manual verification of fictional signing documents.",
    "parts": [],
    "chapters": [
      {
        "id": "layout-validator-evidence",
        "title": "Evidence and next action",
        "body": "The register treats it as an external review aid. Its ownership and integration authority are unresolved.",
        "parts": [
          {
            "title": "Open work and next action",
            "text": "Confirm scope and provenance before adopting it inside SignFlow."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "DEV-08 workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ],
    "status": "Limited manual review"
  },
  {
    "id": "review-cycle",
    "title": "Engineering review-cycle pilot",
    "status": "Controlled pilot",
    "body": "A November 25 trial paired a primary implementer with an independent reviewer for two bounded cycles. The aim was to measure review effort without changing the company framework.",
    "parts": [],
    "chapters": [
      {
        "id": "review-cycle-evidence",
        "title": "Evidence and next action",
        "body": "The plan recorded active work, initial verdict, remediation loops and defects reaching human QA. The directive itself supplies no measured savings.",
        "parts": [
          {
            "title": "Next action",
            "text": "Recover both cycle reports and compare like-sized assignments before changing the default workflow."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "Proof-of-concept workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ]
  },
  {
    "id": "work-research",
    "title": "Specialist research pilot",
    "status": "Scoped research assignments",
    "body": "Two bounded assignments separated SignFlow portability research from review of the engineering playbook. Their outputs were decision material for the owning projects.",
    "parts": [],
    "chapters": [
      {
        "id": "work-research-evidence",
        "title": "Evidence and next action",
        "body": "The November 24 SignFlow research result reused existing hosting comparisons and scoped local demo evidence. It did not migrate or qualify an application.",
        "parts": [
          {
            "title": "Next action",
            "text": "Review each deliverable against its assignment and keep any implementation decision in the corresponding project record."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "Proof-of-concept workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ]
  },
  {
    "id": "tool-benchmark",
    "title": "Engineering tool qualification",
    "status": "Prepared evaluation",
    "body": "A proposed benchmark would compare engineering tools on controlled fixtures before adopting them. The planned first Mac batch was limited to read-only inventory and static runner review.",
    "parts": [],
    "chapters": [
      {
        "id": "tool-benchmark-evidence",
        "title": "Evidence and next action",
        "body": "The checkpoint distinguishes inspection of manifests and task fixtures from executing a runner. A prepared evaluation alone establishes no performance or safety verdict.",
        "parts": [
          {
            "title": "Next action",
            "text": "Identify the exact runner, permitted writes and acceptance criteria before requesting execution approval."
          }
        ]
      }
    ],
    "links": [
      {
        "title": "Proof-of-concept workflow",
        "route": "#/s/DEV-08/workflow"
      }
    ]
  }
];

window.projects.push({
  id: 'job-pool-proposal',
  title: 'Job Pool',
  status: 'Proposal for planning · For the team’s approval',
  body: 'Job Pool is a proposed private website that combines public job discovery with curated feeds. Two configurable checks can attempt up to one authorized application each. No AI subscription is needed for V1. Approval moves the team into frontend design with fictional examples only.',
  parts: [],
  chapters: [],
  links: [
    {title: 'Read the full Job Pool proposal and decision diagrams', route: 'website-proposal/job-pool.html'}
  ]
});

// Standalone AI Receptionist planning proposal.
window.projects.push({
  id: 'ai-receptionist-proposal',
  title: 'AI Receptionist',
  status: 'Proposal for planning · For the team’s approval',
  body: 'A browser-first pilot for missed calls. Walk through the decisions, and try a fictional call and inbox before any phone carrier is purchased.',
  parts: [],
  chapters: [],
  links: [
    {title: 'Read the proposal and try the call simulator', route: 'website-proposal/ai-receptionist.html'}
  ]
});

// Release records, separate from the original planning documents.
window.projects.push({
  id: 'job-pool-frontend-release',
  title: 'Job Pool frontend release',
  pageTitle: 'Job Pool is live as a frontend',
  status: 'Frontend live · Backend pending · 17 December 2026',
  body: 'The approved Job Pool design is now available at its own Vionario address. The release intentionally ships an empty workspace, with no fictional jobs or real applications.',
  parts: [
    {title: 'What we shipped', text: 'The Overview puts jobs needing review first and separates confirmed applications from attempts. Jobs, History and Sources have their own views. Notifications and account controls are in the upper-right. Sources is visible without sample entries or editing controls.'},
    {title: 'From proposal to deployment', text: 'The team reviewed the Hub proposal and simulator, approved Job Pool and refined the frontend. The release removed sample records. The code is in a separate, private GitHub repository. Cloudflare Workers builds the static site from main, and its GitHub access is restricted to Job Pool. The application has its own Vionario subdomain.'},
    {title: 'What we verified', text: 'We opened the custom domain over HTTPS, loaded Overview and clicked Sources. The workspace reported Not connected. Sources opened with no records and explained that an admin account is needed.'},
    {title: 'What is not live yet', text: 'Sign-in, source storage, job scanning, matching, résumé intake, notifications and application submission are not connected. The Hub simulator is separate from the live shell. Sound and default background playback were left unchanged.'},
    {title: 'Next engineering step', text: 'Connect private sign-in and an admin-managed source catalog. Prove one permitted read-only source before enabling scheduling. Test submission separately in a sandbox and count an application as Applied only when a receipt confirms it.'}
  ],
  chapters: [],
  links: [
    {title: 'Open the live Job Pool frontend', route: 'https://job-pool-web-app.vionario.com/'},
    {title: 'Read the planning proposal and try its simulator', route: 'website-proposal/job-pool.html'}
  ]
}, {
  id: 'datum-articles-navigation-release',
  title: 'Datum articles and navigation release',
  pageTitle: 'Datum website release: two articles and clearer navigation',
  status: 'Released · 17 December 2026',
  body: 'Two owner-approved articles are live in Latest News. Inner-page navigation now includes Testimonials and Latest News on desktop, tablet and mobile. The Home header was intentionally left unchanged.',
  parts: [
    {title: 'What we published', text: 'Both articles were built as editable Elementor posts from the approved source. They use a collapsible guide on mobile, a desktop guide that stops before the bottom call to action, and native Elementor buttons. Article 2’s Inlet Road reference points to the matching project; approved wording was not rewritten during release.'},
    {title: 'Publishing checks', text: 'Both posts were found in Latest News, with the rural-block article first and the project-home comparison second at release. They are blog posts, not Project Portfolio items. Article 2’s public link, project reference and bottom calls to action were checked.'},
    {title: 'What changed in navigation', text: 'Testimonials and Latest News appear after Our Process on inner pages. Desktop spacing fits all seven items on one row, using 15px text from 1200px and 13px below that on desktop. A separate inner-page hamburger menu kept the Home menu intact. The logo, contact strip, Services and Contact Us were retained.'},
    {title: 'QA and coverage', text: 'The release handoff recorded an inner-page sweep, one-row desktop layout at 1025, 1199, 1200, 1280, 1440 and 1920px, and menu checks at 390 and 768px. These were browser viewport checks. Physical devices and a full signed-out browser sweep of the navbar were not tested.'},
    {title: 'What stayed out of scope', text: 'The Home header, shared footer, other articles and SEO settings were not changed. Home’s existing desktop wrapping is separate. The client team owns SEO follow-up and confirmation of project details not stated on the linked project page.'}
  ],
  chapters: [],
  links: [
    {title: 'Datum Latest News', route: 'https://datumprojects.com.au/latest-news/'},
    {title: 'Building a Custom Home on a Rural Block Near Tamworth? Start With the Site', route: 'https://datumprojects.com.au/building-a-custom-home-on-a-rural-block-near-tamworth-start-with-the-site/'},
    {title: 'Project Home or Custom Home? A Tamworth Homeowner’s Decision Guide', route: 'https://datumprojects.com.au/project-home-or-custom-home-a-tamworth-homeowners-decision-guide/'},
    {title: 'Datum Testimonials', route: 'https://datumprojects.com.au/testimonials/'}
  ]
});

const jobPoolProposalRecord = window.projects.find(project => project.id === 'job-pool-proposal');
jobPoolProposalRecord.status = 'Approved proposal · Frontend released';
jobPoolProposalRecord.body = 'The team approved the planning proposal. The frontend is live as an empty workspace; job discovery and submission are not connected. See the release record for what shipped and what remains.';
jobPoolProposalRecord.links.unshift({title: 'Read the Job Pool frontend release', route: '#/doc/job-pool-frontend-release'});
jobPoolProposalRecord.status = 'Assisted Apply V1 · Proposal for team review';
jobPoolProposalRecord.body = 'The public frontend is live. Assisted Apply proposes user-approved email for listings that expressly accept it, with manual portal submission for other jobs. The email rehearsal was tested locally; live sending is not connected.';
jobPoolProposalRecord.links = [
  {title: 'Read the current Assisted Apply proposal', route: 'website-proposal/job-pool-assisted-apply.html'},
  {title: 'Read the Job Pool frontend release', route: '#/doc/job-pool-frontend-release'},
  {title: 'Read the earlier planning proposal and simulator (archive)', route: 'website-proposal/job-pool.html'}
];

const engineeringReleaseLog = window.projects.find(project => project.id === 'engineering-change-log');
engineeringReleaseLog.chapters.unshift(
  {id: 'job-pool-live-2026-12-17', title: 'Dec 17, 2026 | Job Pool frontend released', body: 'The HTTPS workspace and empty Sources page were verified. Backend work remains open.', parts: []},
  {id: 'datum-website-live-2026-12-17', title: 'Dec 17, 2026 | Datum articles and inner navigation released', body: 'Both posts went live in Latest News. Inner-page navigation gained Testimonials and Latest News, with the Home header kept separate.', parts: []}
);
engineeringReleaseLog.links.unshift(
  {title: 'Job Pool frontend release', route: '#/doc/job-pool-frontend-release'},
  {title: 'Datum articles and navigation release', route: '#/doc/datum-articles-navigation-release'}
);

// Separate final Phase 1 proposal; the original planning document remains intact.
window.projects.push({
  id: 'ai-receptionist-phase-1',
  title: 'AI Receptionist: Phase 1 Inbound Pilot',
  status: 'Final proposal · For team review',
  body: 'Retell is the proposed voice layer. A browser call saved one confirmed callback ticket locally; the standalone hosted demo and real carrier/SIP routing are not yet verified.',
  parts: [],
  chapters: [],
  links: [{title: 'Open the Phase 1 proposal', route: 'website-proposal/ai-receptionist-phase-1.html'}]
});

// Add the voice comparison proposal without replacing Phase 1.
window.projects.push({id:'ai-receptionist-voice-agent-evaluation',title:'AI Receptionist: Five Voice Agent Proposals',status:'Proposal · For team review',body:'Five voice models, two call routes, one Vionario inbox. Includes deployment costs and the pilot acceptance plan.',parts:[],chapters:[],links:[{title:'Open the five-option proposal',route:'website-proposal/ai-receptionist-voice-agent-evaluation.html'}]});

// Phase 1 discussion mock: preparation and infrastructure, not release authorization.
window.projects.push({id:'ai-receptionist-phase-1-blueprint',title:'Vionario AI Receptionist Blueprint & Manuals',status:'Phase 1 · Internal training live',body:'Live release, end-to-end workflow, training and service readiness checklist, and illustrated client and admin support manuals. Real phone integration remains pending.',parts:[],chapters:[],links:[{title:'Open blueprint and preparation checklist',route:'website-proposal/ai-receptionist-phase-1-blueprint.html'},{title:'Phase 1 Readiness Checklist',route:'website-proposal/ai-receptionist-phase-1-readiness.html'},{title:'Client User Manual',route:'website-proposal/ai-receptionist-client-manual.html'},{title:'Admin & Support Manual',route:'website-proposal/ai-receptionist-admin-support-manual.html'}]});

// Interactive Phase 1 UX design preview.
window.projects.push({id:'ai-receptionist-phase-1-ux',title:'Vionario AI Receptionist — UX Design',status:'Frontend prototype · Sample data',body:'Interactive admin portal and client call inbox aligned with the Phase 1 blueprint. Simulate call-card intake, correction, review and callback completion.',parts:[],chapters:[],links:[{title:'Open the interactive UX prototype',route:'website-proposal/ai-receptionist-phase-1-ux.html'},{title:'Phase 1 blueprint',route:'website-proposal/ai-receptionist-phase-1-blueprint.html'}]});

// Dated 28 Dec 2026 release and draft handoff; historical entries remain intact.
window.projects.push({
  "id": "team-progress-2026-12-28",
  "title": "Daily Task & Progress Report — 28 December 2026",
  "status": "Team update · Internal pilots ready for review",
  "body": "Romeo Plaza Jr. | CTO. This dated record consolidates the three team updates shared on December 28. The team reports focus on working features, user workflows and remaining approvals. The final JP background-generation verification was completed after the reports were originally shared.",
  "parts": [],
  "chapters": [
    {
      "id": "team-ai-receptionist-2026-12-28",
      "title": "AI Receptionist — Phase 1",
      "body": "The application and illustrated documentation are live for internal training and review.",
      "parts": [
        {
          "title": "What already works",
          "text": "Separate Admin and Demo Client access, real browser test calls with recordings and transcripts, call review, customer cards, missed-call and callback tracking, and a training workspace. Client onboarding controls are prepared; full invitation, recovery and access-removal acceptance still needs testing."
        },
        {
          "title": "End-to-end workflow",
          "text": "In the pilot, a browser test call collects and confirms caller details. The call record, transcript and recording appear in the dashboard; staff reviews the lead, creates or links a customer card, and completes follow-up. Real Australian phone routing is not yet active."
        },
        {
          "title": "Next priorities",
          "text": "Team feedback; Australian Zadarma number verification and activation; always-on hosting budget; backups, Sentry and security/operational acceptance; real phone-call testing before customer onboarding."
        }
      ]
    },
    {
      "id": "team-job-pool-2026-12-28",
      "title": "Job Pool — Phase 1",
      "body": "The private job application assistant is live and ready for internal review. It uses public job feeds and consented AI assistance.",
      "parts": [
        {
          "title": "What already works",
          "text": "Invited user sign-in, saved profiles and work preferences, background discovery and matching, shortlist and dismiss/restore, AI job evaluation and draft preparation, application tracking, follow-up dates, notifications and aggregate Admin view."
        },
        {
          "title": "End-to-end workflow",
          "text": "Sign in and save preferences; JP discovers and matches jobs in the background. Review matches, save a job and let AI prepare requirement checks and application materials; review the draft, apply manually and track progress. The improved requirement-level structured result was verified from scheduled production processing. This confirms generation, not an applicant's qualifications or draft accuracy."
        },
        {
          "title": "Next priorities",
          "text": "Team feedback and wider account, security and operational acceptance. Review Gmail and human-approved email submission for Phase 2. No employer applications sent by JP."
        }
      ]
    },
    {
      "id": "team-daily-progress-2026-12-28",
      "title": "Daily progress and remaining priorities",
      "body": "Internal Phase 1 releases and documentation completed for both products. Jerome completed the three remaining Datum article drafts at operator level.",
      "parts": [
        {
          "title": "Datum Projects",
          "text": "Three article drafts prepared and tested in native Elementor with approved content and image ALT. Article 3 SEO score reached the agreed target; Articles 4 and 5 await SEO-owner configuration. Drafts have not been published. Independent QA, acceptance of minor design differences, and publication approval remain."
        },
        {
          "title": "Pending requirements",
          "text": "Australian number and reliable hosting, call routing, monitoring, backups and security; team feedback and readiness review; Datum independent QA and approval; Phase 2 email integration review."
        },
        {
          "title": "Release boundary",
          "text": "No new paid services purchased during this release work. No employer applications sent through JP. Core internal pilot delivery is complete, not client production acceptance."
        }
      ]
    }
  ],
  "links": [
    {
      "title": "AI Receptionist app",
      "route": "https://app.vionario.com/"
    },
    {
      "title": "AI Receptionist blueprint",
      "route": "website-proposal/ai-receptionist-phase-1-blueprint.html"
    },
    {
      "title": "AI Receptionist readiness",
      "route": "website-proposal/ai-receptionist-phase-1-readiness.html"
    },
    {
      "title": "Admin and support manual",
      "route": "website-proposal/ai-receptionist-admin-support-manual.html"
    },
    {
      "title": "Client manual",
      "route": "website-proposal/ai-receptionist-client-manual.html"
    },
    {
      "title": "Job Pool private app",
      "route": "https://job-pool-private.vionario.com/login"
    },
    {
      "title": "Job Pool blueprint",
      "route": "website-proposal/job-pool-assisted-apply.html"
    },
    {
      "title": "Job Pool readiness",
      "route": "website-proposal/job-pool-readiness.html"
    },
    {
      "title": "Job Pool user manual",
      "route": "website-proposal/job-pool-user-manual.html"
    },
    {
      "title": "Datum draft handoff",
      "route": "#/doc/datum-articles-draft-handoff-2026-12-28"
    }
  ]
},{
  "id": "datum-articles-draft-handoff-2026-12-28",
  "title": "Datum Projects — Articles 3–5 Draft Handoff",
  "status": "Draft preparation complete · Management review pending",
  "body": "December 28, 2026. Jerome completed the three assigned native Elementor drafts. This handoff records operator-reported implementation and QA, not an independently verified live publication. Existing earlier articles and unrelated content were reportedly preserved.",
  "parts": [],
  "chapters": [
    {
      "id": "datum-a3-2026-12-28",
      "title": "Article 3 — Home extension approvals",
      "body": "Does a Home Extension Need Council Approval in Tamworth? WordPress Draft #3064. The operator reported the approved content was preserved, including 1 H1, 6 H2s, 5 FAQs, 12 sources, 28 citations and six guide anchors.",
      "parts": [
        {
          "title": "What changed",
          "text": "Native editable widgets, an accessible semantic comparison table inside a Text Editor widget, corrected mobile cell padding and keyboard focus, a dedicated exact-byte hero attachment with approved ALT. Shared media was untouched. Approved SEO title and description, BlogPosting schema and slug were retained; Rank Math reached 80/100 without keyword stuffing."
        },
        {
          "title": "Open",
          "text": "Independent QA and publication approval; final canonical and indexing checks after authorized publication. Some external-source checks used cached responses."
        }
      ]
    },
    {
      "id": "datum-a4-2026-12-28",
      "title": "Article 4 — Living at home during a major extension",
      "body": "Can You Live at Home During a Major Extension? WordPress Draft #3096. Operator reported all 158 source blocks, 14 links, seven anchors and eleven editable worksheet rows present.",
      "parts": [
        {
          "title": "What changed",
          "text": "Three approved images with ALT, native Elementor content, sticky sidebar, corrected line-height and Spring Ridge image sizing. Responsive viewport checks found no horizontal overflow. Approved eyebrow contrast fix passed (5.49:1); all 21 tested text styles passed. Two external links opened in Chrome."
        },
        {
          "title": "Open",
          "text": "SEO untouched. Minor breakpoint, tablet sticky and image-crop differences remain. Physical-device, screen-reader, phone-width keyboard activation and hover contrast testing remain limited."
        }
      ]
    },
    {
      "id": "datum-a5-2026-12-28",
      "title": "Article 5 — Multigenerational custom home",
      "body": "Planning a Multigenerational Custom Home? Start With How Everyone Will Live. WordPress Draft #3123. Operator reported all 76 source text blocks, eight anchors, nine editable worksheet entries, 12 citations and six sources present.",
      "parts": [
        {
          "title": "What changed",
          "text": "Exact approved hero bytes, ALT, caption and link; five internal links returned 200. Native Elementor layout, desktop sticky sidebar and mobile guide; no measured overflow or contrast failure. The darker citation and hover colour was applied beyond the authorized eyebrow-only adjustment and awaits acceptance."
        },
        {
          "title": "Open",
          "text": "SEO untouched, verify external references and actual phone-width keyboard use. Minor breakpoint differences and physical-device/screen-reader checks remain."
        }
      ]
    },
    {
      "id": "datum-release-gates-2026-12-28",
      "title": "Review and publishing gates",
      "body": "Draft-only assignment complete. Article 1 remains Draft; Article 2 remains Published. No new articles were published, no shared templates or global styles changed per operator reports.",
      "parts": [
        {
          "title": "Evidence and limitations",
          "text": "Jerome reported screenshot and QA packages for all three drafts. The handoff was recovered from his operator reports; evidence ZIP contents and live authenticated draft states have not been independently rechecked. No independent Codex clearance was performed."
        },
        {
          "title": "Next",
          "text": "Obtain independent QA, accept Article 5 accessibility-related colour changes, finish Articles 4 and 5 SEO with the designated owner, then obtain CTO/CEO publishing approval and run post-publication checks. Draft previews remain available only via authenticated WordPress; no private preview credentials or unpublished source content are included here."
        }
      ]
    }
  ],
  "links": [
    {
      "title": "Earlier Datum release (historical)",
      "route": "#/doc/datum-articles-navigation-release"
    },
    {
      "title": "Datum Latest News",
      "route": "https://datumprojects.com.au/latest-news/"
    },
    {
      "title": "Daily consolidated team report",
      "route": "#/doc/team-progress-2026-12-28"
    }
  ]
});
jobPoolProposalRecord.status = 'Phase 1 · Private internal pilot live';
jobPoolProposalRecord.body = 'Private Job Pool is live for team review: background public-feed discovery, profile matching, AI-assisted preparation, review and tracking. Gmail is Phase 2. The earlier frontend-only release remains archived.';
jobPoolProposalRecord.links = [{title:'Open private pilot',route:'https://job-pool-private.vionario.com/login'},{title:'Phase 1 blueprint',route:'website-proposal/job-pool-assisted-apply.html'},{title:'Readiness checklist',route:'website-proposal/job-pool-readiness.html'},{title:'Illustrated user manual',route:'website-proposal/job-pool-user-manual.html'},...jobPoolProposalRecord.links.slice(1)];
window.projects.find(p=>p.id==='ai-receptionist-phase-1-blueprint').links.unshift({title:'Open live internal pilot',route:'https://app.vionario.com/'});
const datumHistorical = window.projects.find(p=>p.id==='datum-articles-navigation-release');
datumHistorical.status = 'Historical release · 17 December 2026';
datumHistorical.body += ' Subsequent status: Article 1 was returned to Draft, Article 2 remains published, and Articles 3–5 have been prepared as drafts. See the dated handoff.';
datumHistorical.links.unshift({title:'December 28 draft handoff',route:'#/doc/datum-articles-draft-handoff-2026-12-28'});
engineeringReleaseLog.chapters.unshift({id:'engineering-release-2026-12-28',title:'Dec 28, 2026 | Phase 1 pilots and Datum draft handoff',body:'AI Receptionist and Job Pool internal team releases are live; operator-reported Datum draft preparation is complete. Romeo reported all three team updates posted. The final JP structured AI generation was confirmed after the original reports.',parts:[{title:'Verified product release',text:'AI Receptionist internal training workflow and documentation verified; 41 readiness items reviewed, 431 local checks. JP private release and documentation verified; 48 automated checks, independent source-only review findings fixed, live applicant and sole Admin acceptance, and one refined structured AI result verified from the scheduled queue. Broader operational acceptance is still open.'},{title:'Drafts, not production publication',text:'Three Datum article drafts completed with operator QA. CEO/CTO review, SEO owner, independent QA and publishing gate remain.'}]});
engineeringReleaseLog.links.unshift({title:'28 December daily progress report',route:'#/doc/team-progress-2026-12-28'},{title:'28 December Datum draft handoff',route:'#/doc/datum-articles-draft-handoff-2026-12-28'});
