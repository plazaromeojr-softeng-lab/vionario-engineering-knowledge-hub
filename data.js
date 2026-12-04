window.projects = [
  {
    "id": "website",
    "title": "Datum WordPress/LeadAI",
    "body": "The project connects a visitor’s request on a WordPress website to an enquiry that can be followed up in LeadAI.",
    "parts": [],
    "chapters": [
      {
        "id": "setup-access",
        "title": "1. Get the approved test connection",
        "body": "Ask the site owner for access to the approved WordPress test site: you need to edit the Contact Us page in Elementor and inspect, configure and activate its PHP snippet in WPCode.",
        "parts": [
          {
            "title": "From the LeadAI administrator",
            "text": "Request the test inbound lead address <LEADAI_TEST_ENDPOINT>, its matching bearer credential <TEST_BEARER_CREDENTIAL>, and access to read enquiries in the destination test workflow. Obtain the values through the owner’s approved private channel. The placeholders identify inputs to supply."
          },
          {
            "title": "Confirm before setup",
            "text": "Have the owners identify the current approved bridge snippet, how it should read the test secret, the test notification mailbox, and the expected workflow and stage. Obtain an approved dummy email and phone number, and confirm the test workflow will not call a real person. The preserved snippet snapshot predates the reported phone-normalization change."
          }
        ]
      },
      {
        "id": "setup-wordpress",
        "title": "2. Connect the shortcode and its submission handler",
        "body": "On the test site, open Contact Us in Elementor. Locate the shortcode that renders the form and set or verify its value as [datum_leadai_form]. The Elementor page displays the form. The connection itself is configured in WPCode.",
        "parts": [
          {
            "title": "Select the bridge in WPCode",
            "text": "Open the approved PHP snippet that registers both the datum_leadai_form shortcode and the datum_leadai_submit action. Its display name and editor menu path are unverified. Use the registrations to identify it. The form posts to WordPress admin-post.php, with action set to datum_leadai_submit. The snippet handles this action for signed-in visitors and guests."
          },
          {
            "title": "Set the three connection inputs",
            "text": "In the private test configuration used by the snippet, supply <LEADAI_TEST_ENDPOINT> as the inbound address, <TEST_BEARER_CREDENTIAL> for bearer authorization, and <TEST_NOTIFICATION_MAILBOX> for the separate email copy. The historical snippet kept all three near the top of the PHP handler. Confirm before setup: the owner-approved storage location for the current version. Never place the bearer credential in Elementor or the browser form."
          },
          {
            "title": "Check the outgoing action and enable the test copy",
            "text": "Verify that the handler makes one server-side HTTPS POST to the inbound address after validation. The Authorization header uses the Bearer scheme. Content-Type and Accept are application/json, and the recorded timeout is 20 seconds. Save and activate the approved snippet in the test site, then save the Contact Us page and reopen it as a visitor. You should see the rendered form rather than the literal shortcode."
          }
        ]
      },
      {
        "id": "setup-mapping",
        "title": "3. Check the WordPress-to-LeadAI mapping",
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
          },
          {
            "title": "Consent and form checks",
            "text": "The visitor must tick consent. The handler checks the form security token, drops filled honeypot submissions, sanitizes the entries and enforces required fields. The snapshot sends no consent field to LeadAI and records neither a consent timestamp nor a wording version. A created enquiry alone cannot establish permission for automated calling."
          }
        ]
      },
      {
        "id": "setup-test",
        "title": "4. Submit one dummy enquiry and verify receipt",
        "body": "On the approved test Contact Us page, enter a fictional two-word name, the approved test email and phone, a fictional site location, a listed project type and a unique test marker in the design brief. For this example, leave the preferred date blank. Tick consent for the controlled test and submit once. Note the time.",
        "parts": [
          {
            "title": "Check the receiving record",
            "text": "In the approved LeadAI test workflow, search for the test email and submission time. The October 25 controlled test recorded a deal in “1.1 New Enquiries” at “NEW LEAD - WEBSITE/OUTBOUND”. Confirm before setup: the equivalent destination in your test account. Open the enquiry and compare both name fields, email, phone and source to step 3. Check that message contains the marker, location, project type and “Not provided” for the date."
          },
          {
            "title": "If the enquiry is missing",
            "text": "For a security-check error, reload the form and check for a cached copy. A silent return can indicate the hidden honeypot was filled. For a validation error, check the required entries, phone, email and consent. For a connection error, check the test endpoint, outbound connectivity and timeout. For a LeadAI error, check the response status: verify the test credential for an authentication failure and the field mapping for a payload rejection."
          },
          {
            "title": "Decide what passed",
            "text": "The handler expects both an HTTP 2xx status and a JSON response with ok set to true. If you see a thank-you page but cannot find the enquiry, check the workflow, stage and filters. A notification-mail failure is separate from lead creation. Record the test time and redacted field comparison. A matching enquiry confirms delivery for that test only. Automated call attempts and outcomes, and the cause of the reported upgrade bottleneck, remain unverified."
          }
        ]
      },
      {
        "id": "submission",
        "title": "Submit the website enquiry",
        "body": "A visitor uses the WordPress contact form to request follow-up and describe the work they have in mind.",
        "parts": [
          {
            "title": "What the visitor supplies",
            "text": "The form asks for contact details, the type and location of the project, and a short brief. A preferred start date is optional. The visitor also chooses whether to consent to contact."
          },
          {
            "title": "Where the submission goes",
            "text": "WordPress receives the form first. Its submission handler checks the entries before sending an enquiry to LeadAI."
          }
        ]
      },
      {
        "id": "validation",
        "title": "Validate the request and check consent",
        "body": "WordPress checks the required fields, email format and consent choice before handing the enquiry to LeadAI.",
        "parts": [
          {
            "title": "An incomplete request",
            "text": "A visitor who leaves out required information or consent returns to the form. The October test record describes a submission rejected for a missing required field."
          },
          {
            "title": "What consent establishes",
            "text": "The checkbox is a condition for submitting the form. Evidence of how the receiving service records consent or uses it for a later call remains unverified."
          },
          {
            "title": "Phone-number handling",
            "text": "A later test report describes rejection of an invalid number and delivery of an international number with its country code. The available code snapshot predates that change. Its exact deployed rules remain unverified."
          }
        ]
      },
      {
        "id": "handoff",
        "title": "Hand the enquiry to LeadAI",
        "body": "After validation, WordPress sends the contact fields and a message containing the project details to LeadAI.",
        "parts": [
          {
            "title": "How WordPress decides the handoff succeeded",
            "text": "The documented handler checks both the response status and the acknowledgement from LeadAI. A connection failure or an unsuccessful reply returns the visitor to the form. The success path leads to the confirmation page."
          },
          {
            "title": "What happened in the controlled test",
            "text": "The October 25 record says the published form created an enquiry in LeadAI. This gives evidence from the receiving system as well as from the form. Follow-up takes place separately inside LeadAI."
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
      }
    ],
    "links": [],
    "pageTitle": "Connect the WordPress Contact form to LeadAI"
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
      }
    ]
  }
];
