# 📝 10 Sample Challenges — Based on Real Big-Tech TW Job Requirements
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
# SOURCE: Job descriptions from Google, Amazon/AWS, Microsoft, OpenAI,
# Anthropic, Stripe, Netflix, and Meta. Cross-referenced with LinkedIn
# profiles of working TWs and Write the Docs community patterns.
#
# Each challenge maps to a REAL SKILL demanded in these roles.
# ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

---

## Challenge 1: Rewrite a Bad Error Message

- **Title**: Rewrite This Error Message
- **Category**: Error Message / UI String Writing
- **Difficulty**: Easy
- **Format**: Side-by-side rewrite
- **Mapped to**: Google TW JD ("write clearly without jargon"), Stripe DevEx ("improve UI text and error messages"), Microsoft ("advocate for user experience in documentation")

**Prompt / Instructions**:
```
A cloud storage API returns this error when a user tries to upload a file
that exceeds the size limit:

  Error 413: Request entity too large. Payload exceeds
  maximum allowed content-length. Ref: storage/limits/max-body

Rewrite this error message so that:
1. A non-technical user understands what went wrong
2. The message tells them how to fix it
3. It follows Google's developer documentation style guide
   (use active voice, present tense, second person)

Maximum length: 2 sentences.
```

**Model Answer**:
```
Your file is too large to upload. Choose a file under 10 MB, or compress
it before uploading.
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Uses plain language (no HTTP codes, no internal references)
- [2 pts] Tells the user what went wrong
- [2 pts] Tells the user how to fix it
- [2 pts] Uses second person ("you/your") and active voice
- [2 pts] Under 2 sentences
Total: 10 points
```

**Hints**:
```
Hint 1: The user doesn't need to know the HTTP status code or internal reference.
Hint 2: Focus on WHAT the user should DO, not what failed internally.
Hint 3: Check Google's style guide: developers.google.com/style/errors
```

---

## Challenge 2: Write an API Endpoint Reference

- **Title**: Document This REST API Endpoint
- **Category**: API Documentation
- **Difficulty**: Medium
- **Format**: Free-text writing (structured)
- **Mapped to**: Google ("write API documentation, validate code samples"), Amazon/AWS ("author API references with parameters, examples, error codes"), OpenAI/Anthropic ("create documentation for APIs and SDKs"), Stripe ("content strategy for API references")

**Prompt / Instructions**:
```
An engineer sends you this Slack message:

"Hey, we just shipped a new endpoint. POST /v1/users/invite.
It takes a JSON body with 'email' (required, string), 'role'
(optional, string, defaults to 'viewer', can be 'viewer', 'editor',
or 'admin'), and 'team_id' (required, string). Returns 201 with the
invite object, or 400 if email is invalid, 409 if user already invited,
429 if rate limited. Auth is Bearer token. Can you doc this?"

Write a complete API reference page for this endpoint. Include:
- Endpoint title and description
- Authentication
- Request (method, URL, headers, body parameters with types)
- Response (success + all error codes)
- A cURL example request
```

**Model Answer**:
```markdown
## Invite a user

Sends an invitation to a user to join a team.

### Authentication

This endpoint requires a Bearer token in the `Authorization` header.

### Request

`POST /v1/users/invite`

#### Headers

| Header          | Value              | Required |
|-----------------|--------------------|----------|
| Authorization   | Bearer {token}     | Yes      |
| Content-Type    | application/json   | Yes      |

#### Body parameters

| Parameter | Type   | Required | Description                                      |
|-----------|--------|----------|--------------------------------------------------|
| email     | string | Yes      | Email address of the user to invite.              |
| role      | string | No       | Role to assign. One of: `viewer`, `editor`, `admin`. Defaults to `viewer`. |
| team_id   | string | Yes      | ID of the team to invite the user to.             |

### Response

#### Success (201 Created)

Returns the invite object:

​```json
{
  "id": "inv_abc123",
  "email": "dev@example.com",
  "role": "editor",
  "team_id": "team_xyz",
  "status": "pending",
  "created_at": "2026-01-15T10:30:00Z"
}
​```

#### Errors

| Status | Description                                    |
|--------|------------------------------------------------|
| 400    | Invalid email format.                          |
| 409    | User has already been invited to this team.    |
| 429    | Rate limit exceeded. Retry after 60 seconds.   |

### Example request

​```bash
curl -X POST https://api.example.com/v1/users/invite \
  -H "Authorization: Bearer sk_live_abc123" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "dev@example.com",
    "role": "editor",
    "team_id": "team_xyz"
  }'
​```
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Clear endpoint title and one-line description
- [2 pts] Authentication documented
- [2 pts] All parameters listed with types, required/optional, descriptions
- [2 pts] All error codes documented with human-readable descriptions
- [2 pts] Working cURL example with realistic values
Total: 10 points
```

---

## Challenge 3: Simplify Jargon-Heavy Text

- **Title**: Make This Paragraph Human-Readable
- **Category**: Editing & Rewriting
- **Difficulty**: Easy
- **Format**: Side-by-side rewrite
- **Mapped to**: Google ("write clearly without relying on jargon"), Microsoft ("translate complex jargon into clear English"), Amazon ("customer advocacy — make content accessible")

**Prompt / Instructions**:
```
The following paragraph was written by an engineer for an internal wiki.
It needs to become a public-facing product description for non-technical users.

Original:
"The system leverages a distributed microservices architecture with
event-driven communication via Apache Kafka message brokers, utilizing
containerized workloads orchestrated by Kubernetes across multi-region
availability zones, ensuring five-nines uptime SLA through automatic
failover and horizontal pod autoscaling with configurable resource quotas."

Rewrite this in 2-3 sentences that a marketing manager could understand.
Keep the core meaning. Do NOT invent features that aren't mentioned.
```

**Model Answer**:
```
The system is built to stay running even during high traffic or outages.
It automatically scales to handle more users and switches to backup
servers if something fails. This design keeps the service available
99.999% of the time across multiple regions.
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Removes all jargon (no Kafka, Kubernetes, microservices, pods)
- [2 pts] Preserves core meaning (scaling, failover, uptime)
- [2 pts] Readable by a non-technical person
- [2 pts] Does not invent features not in the original
- [2 pts] 2-3 sentences, concise
Total: 10 points
```

---

## Challenge 4: Write a Getting Started Quickstart

- **Title**: Write a 5-Minute Quickstart Guide
- **Category**: Tutorial / How-to Writing
- **Difficulty**: Medium
- **Format**: Free-text writing
- **Mapped to**: OpenAI/Anthropic ("create quickstart guides and tutorials"), Google ("write tutorials guiding developers from understanding to implementation"), Microsoft ("develop quickstarts and tutorials"), AWS ("author developer guides")

**Prompt / Instructions**:
```
You're writing for a developer documentation site (like docs.example.com).

Product: A fictional notification API called "PingAPI"
What it does: Sends push notifications, emails, or SMS to users
Auth: API key (passed as X-API-Key header)
Base URL: https://api.ping.dev/v1
Key endpoint: POST /v1/send
Body: { "to": "user@email.com", "channel": "email", "message": "Hello!" }
Response: 200 OK with { "id": "msg_123", "status": "sent" }

Write a "Getting Started" quickstart that gets a developer from zero
to sending their first notification in under 5 minutes. Include:
1. A brief intro (1-2 sentences)
2. Prerequisites
3. Step-by-step instructions (numbered)
4. A working code example (cURL or Python)
5. A "Next steps" section with 2-3 links (make up page names)
```

**Model Answer**:
```markdown
# Getting started with PingAPI

Send your first notification in under 5 minutes.

## Prerequisites

- A PingAPI account ([sign up free](https://ping.dev/signup))
- Your API key (find it in **Dashboard > API Keys**)

## Send your first notification

1. Open your terminal.

2. Run the following command, replacing `YOUR_API_KEY` with your key:

   ​```bash
   curl -X POST https://api.ping.dev/v1/send \
     -H "X-API-Key: YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "to": "user@email.com",
       "channel": "email",
       "message": "Hello from PingAPI!"
     }'
   ​```

3. If successful, you receive a response like this:

   ​```json
   {
     "id": "msg_abc123",
     "status": "sent"
   }
   ​```

Congratulations — you just sent your first notification!

## Next steps

- [Send SMS and push notifications](/docs/channels)
- [Set up notification templates](/docs/templates)
- [API reference](/docs/api-reference)
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Clear intro that sets expectation (time, outcome)
- [2 pts] Prerequisites listed (account, API key)
- [2 pts] Numbered steps, each doing ONE thing
- [2 pts] Copy-pasteable code example with placeholder for API key
- [2 pts] Next steps with 2-3 logical follow-up links
Total: 10 points
```

---

## Challenge 5: Write Release Notes

- **Title**: Turn a Git Log into Release Notes
- **Category**: Release Notes / Changelog
- **Difficulty**: Medium
- **Format**: Free-text writing
- **Mapped to**: Amazon ("develop content plans aligned with product launches"), Microsoft ("documentation aligned with feature releases"), Netflix TechBlog (communicating engineering changes)

**Prompt / Instructions**:
```
Here is a raw git log from the engineering team for version 2.4.0:

- fix: resolve race condition in websocket reconnection handler (#1842)
- feat: add support for bulk user import via CSV (#1810)
- fix: correct timezone offset calculation for AU/NZ regions (#1835)
- feat: new role-based access control (RBAC) for team workspaces (#1801)
- chore: upgrade lodash to 4.17.21 (security patch) (#1839)
- fix: prevent duplicate webhook deliveries on retry (#1828)
- feat: add dark mode support to dashboard (#1815)
- docs: update API rate limit documentation (#1830)

Write user-facing release notes for version 2.4.0. Requirements:
1. Group by: New Features, Improvements, Bug Fixes
2. Write for end users (not developers) — no PR numbers, no internal terms
3. Each item: 1 sentence, clear benefit to the user
4. Include a brief intro paragraph (2-3 sentences)
```

**Model Answer**:
```markdown
## What's new in v2.4.0

This release brings role-based access control for teams, bulk user imports,
and dark mode. We also fixed several issues affecting webhooks, timezones,
and real-time connections.

### New features

- **Role-based access control**: Assign viewer, editor, or admin roles to
  control what team members can access in shared workspaces.
- **Bulk user import**: Upload a CSV file to invite multiple users at once.
- **Dark mode**: Switch to a dark color theme in your dashboard settings.

### Bug fixes

- Fixed an issue where real-time connections could drop and fail to reconnect.
- Corrected timezone display for users in Australia and New Zealand.
- Resolved a bug that caused duplicate webhook notifications on retry.

### Security

- Updated a third-party dependency to patch a known vulnerability.
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Clear grouping (features, fixes, security)
- [2 pts] User-facing language (no git hashes, no PR numbers)
- [2 pts] Each item states the BENEFIT, not just the change
- [2 pts] Brief intro summarizing the release
- [2 pts] Professional tone, consistent formatting
Total: 10 points
```

---

## Challenge 6: Write an Accessibility Alt Text Set

- **Title**: Write Alt Text for UI Screenshots
- **Category**: Accessibility Writing
- **Difficulty**: Easy
- **Format**: Free-text writing
- **Mapped to**: Microsoft ("user experience advocacy"), Google ("accessible documentation"), Amazon ("customer advocacy, inclusive content")

**Prompt / Instructions**:
```
Write alt text for each of these 4 UI elements in a project management app.
Your alt text will be read by screen readers for visually impaired users.

1. A screenshot showing a Kanban board with 3 columns: "To Do" (4 cards),
   "In Progress" (2 cards), and "Done" (7 cards).

2. An icon of a red bell with a badge showing the number "3".

3. A bar chart showing monthly active users: Jan (1.2K), Feb (1.5K),
   Mar (2.1K), Apr (1.8K).

4. A modal dialog with the title "Delete Project?" and two buttons:
   "Cancel" (gray) and "Delete" (red).

Rules:
- Be descriptive but concise (under 125 characters each)
- Convey meaning and function, not just appearance
- Follow WCAG 2.1 guidelines
```

**Model Answer**:
```
1. "Kanban board with 4 tasks in To Do, 2 in In Progress, and 7 in Done."
2. "Notifications: 3 unread."
3. "Bar chart: Monthly active users rose from 1.2K in January to 2.1K in March, then dipped to 1.8K in April."
4. "Confirmation dialog asking to delete the project, with Cancel and Delete buttons."
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Conveys meaning, not just visual appearance
- [2 pts] Each alt text under 125 characters
- [3 pts] Functional context included (what can the user DO?)
- [3 pts] Data-bearing images include the actual data
Total: 10 points
```

---

## Challenge 7: Structure an Information Architecture

- **Title**: Organize a Doc Site Navigation
- **Category**: Information Architecture
- **Difficulty**: Hard
- **Format**: Drag-and-drop ordering / Free-text
- **Mapped to**: Anthropic/OpenAI ("information architecture and governance"), Microsoft ("content discoverability"), Amazon ("documentation roadmaps and content strategy"), Google ("manage large documentation sets")

**Prompt / Instructions**:
```
You're hired as the first technical writer at a startup building
"CloudVault" — a cloud-based secrets management tool (like HashiCorp Vault).

The engineering team has dumped these 15 doc pages on you in no order:

1. API rate limits
2. Rotating secrets automatically
3. What is CloudVault?
4. Python SDK reference
5. Audit logging
6. Installing the CLI
7. Authentication methods (API key, OAuth, SSO)
8. Creating your first secret
9. Managing team permissions
10. Migrating from HashiCorp Vault
11. Troubleshooting common errors
12. Architecture overview
13. Node.js SDK reference
14. Pricing and plans
15. Changelog

Organize these into a doc site sidebar navigation.
- Create logical sections/groups
- Order them in the sequence a new user would need them
- A developer should be able to go from "What is this?" to
  "I'm using it in production" by reading top-to-bottom
```

**Model Answer**:
```
📖 Getting Started
  ├── What is CloudVault?
  ├── Architecture overview
  ├── Installing the CLI
  └── Creating your first secret

🔐 Core Concepts
  ├── Authentication methods (API key, OAuth, SSO)
  ├── Managing team permissions
  ├── Rotating secrets automatically
  └── Audit logging

📚 API & SDKs
  ├── API rate limits
  ├── Python SDK reference
  └── Node.js SDK reference

🔄 Migrating
  └── Migrating from HashiCorp Vault

🛠️ Support
  ├── Troubleshooting common errors
  └── Changelog

💰 Pricing and plans
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Logical grouping (not just alphabetical)
- [2 pts] Progressive order (intro → basics → advanced → reference)
- [2 pts] Getting Started section exists and comes first
- [2 pts] Reference material (API, SDKs) grouped together
- [2 pts] Support/troubleshooting at the end
Total: 10 points
```

---

## Challenge 8: Write a Troubleshooting Article

- **Title**: Write a Troubleshooting Guide for a 502 Error
- **Category**: Knowledge Base / Troubleshooting
- **Difficulty**: Medium
- **Format**: Free-text writing
- **Mapped to**: Microsoft ("create troubleshooting guides"), AWS ("triage customer feedback, improve underperforming content"), Google ("develop solutions to improve processes")

**Prompt / Instructions**:
```
Users of a web application are reporting a "502 Bad Gateway" error
intermittently. The engineering team tells you the possible causes are:

1. The backend server is overloaded during peak hours
2. A recent deployment caused a misconfigured health check
3. The CDN cache expired and is hitting the origin server too frequently

Write a troubleshooting article that a support engineer or DevOps
person could follow. Include:
- A brief description of the error
- A numbered diagnostic flow (check A first, then B, then C)
- For each cause: how to verify it, and how to fix it
- A "Still need help?" section at the end
```

**Model Answer**:
```markdown
# Troubleshooting: 502 Bad Gateway

A 502 error means the server acting as a gateway received an invalid
response from the upstream server. This is usually temporary.

## Step 1: Check if the backend is overloaded

**Verify:** Open your monitoring dashboard and check CPU and memory
usage for the backend servers. If CPU exceeds 90% during the error
window, the server is likely overloaded.

**Fix:** Scale up the backend instances or enable auto-scaling. If
this happens regularly during peak hours, consider adding a request
queue or rate limiting.

## Step 2: Check recent deployments

**Verify:** Run `kubectl get pods` (or check your deployment dashboard)
to see if any pods are in a CrashLoopBackOff or failing health checks.
Compare the error start time with your last deployment timestamp.

**Fix:** Roll back to the previous deployment version. Update the
health check endpoint to return a valid response.

## Step 3: Check CDN cache configuration

**Verify:** Review your CDN dashboard for cache hit ratio. If the hit
ratio dropped below 50% around the same time as the errors, expired
cache rules are likely causing excessive origin requests.

**Fix:** Increase the CDN cache TTL for static assets. Add cache
headers (`Cache-Control: max-age=3600`) to your backend responses.

## Still need help?

If the error persists after these steps:
- Collect the request ID from the error page
- Note the timestamp and affected URLs
- Contact the platform team in #support-infra on Slack
```

**Rubric / Scoring Criteria**:
```
- [2 pts] Clear error description in plain language
- [2 pts] Sequential diagnostic flow (most likely cause first)
- [2 pts] Each cause has VERIFY and FIX steps
- [2 pts] Actionable commands or specific checks (not vague)
- [2 pts] Escalation path with required information
Total: 10 points
```

---

## Challenge 9: Document an AI Feature for End Users

- **Title**: Explain an AI Feature Without the Hype
- **Category**: Product Documentation / AI Writing
- **Difficulty**: Hard
- **Format**: Free-text writing
- **Mapped to**: OpenAI/Anthropic ("distill ML concepts into accessible tutorials"), Google ("write about AI/ML products for developers"), Microsoft ("AI-focused documentation, AI agents"), Amazon ("leverage AI tools, document emerging tech")

**Prompt / Instructions**:
```
Your company just shipped an AI-powered feature called "Smart Compose"
in its email product. Here's what the PM tells you:

"It uses a fine-tuned LLM to predict and suggest the next sentence
while the user types an email. It runs on-device for privacy.
The model was trained on public email datasets and does NOT read
the user's past emails. Users can accept a suggestion by pressing
Tab, or ignore it. It can be turned off in Settings > Writing."

Write a help center article (max 200 words) explaining this feature
to everyday email users (not developers). Requirements:
- Do NOT use: LLM, model, fine-tuned, on-device inference, dataset
- DO explain: what it does, how to use it, how to turn it off
- DO address privacy clearly
- Tone: friendly, trustworthy, not salesy
```

**Model Answer**:
```markdown
# Smart Compose: Finish emails faster

Smart Compose suggests the rest of your sentence as you type. You'll
see a gray suggestion appear — press **Tab** to accept it, or just
keep typing to ignore it.

## How it works

Smart Compose predicts what you might write next based on common email
patterns. It works entirely on your device, which means your email
content is never sent to our servers. Smart Compose does **not** read
or learn from your past emails.

## Turn it on or off

Go to **Settings > Writing** and toggle **Smart Compose** on or off.

## Tips

- Press **Tab** to accept a suggestion
- Keep typing to dismiss it
- Suggestions improve with common phrases like greetings and sign-offs
```

**Rubric / Scoring Criteria**:
```
- [2 pts] No technical jargon (no LLM, model, inference, dataset)
- [2 pts] Clearly explains what the feature DOES
- [2 pts] Privacy addressed honestly (on-device, no email reading)
- [2 pts] How to use + how to disable clearly stated
- [2 pts] Under 200 words, friendly tone
Total: 10 points
```

---

## Challenge 10: Write a Style Guide Compliance Review

- **Title**: Find and Fix the Style Guide Violations
- **Category**: Style Guide Compliance / Editing
- **Difficulty**: Hard
- **Format**: Spot-the-error + rewrite
- **Mapped to**: Google ("adhere to style guides, maintain consistency"), Microsoft ("maintain style guides, conduct content audits"), Anthropic ("information governance, style consistency"), Amazon ("align with style guides and publishing standards")

**Prompt / Instructions**:
```
The following documentation paragraph contains at least 7 violations
of the Google Developer Documentation Style Guide. Find them all and
rewrite the paragraph.

Original:
"Once the user has logged into the system, they should navigate to
the Settings page. We recommend that you click on the 'Advanced'
tab, and then you should be able to find the option to configure
the deployment parameters. Please note that this functionality is
not available in the free tier. It is important to remember that
changes will take affect after the system is restarted. For more
information, refer to this link: https://docs.example.com/settings."

Hints — look for violations in these areas:
1. Voice (active vs passive)
2. Person (first person "we" vs second person "you")
3. Mood (should/recommend vs imperative)
4. Word choice (click on, please, once, affect/effect)
5. Link formatting
6. Unnecessary filler phrases
```

**Model Answer**:
```
Violations found:
1. "Once" → Use "After" (Google style: avoid "once" for time sequences)
2. "the user has logged into" → "you log in to" (use second person, present tense; "log in to" not "logged into")
3. "We recommend that you" → Remove "we" (don't use first person)
4. "click on" → "click" (Google style: don't use "click on")
5. "should be able to find" → "find" (remove hedging language)
6. "Please note that" → Remove (unnecessary filler)
7. "take affect" → "take effect" (spelling error: affect ≠ effect)
8. "refer to this link:" → Use descriptive link text
9. "It is important to remember" → Remove (filler)

Rewritten:
"After you log in, go to **Settings > Advanced**. In the Advanced tab,
configure the deployment parameters. This feature requires a paid plan.
Changes take effect after you restart the system. For more details, see
[Configure deployment settings](https://docs.example.com/settings)."
```

**Rubric / Scoring Criteria**:
```
- [1 pt each] Correctly identifies at least 7 of 9 violations (max 7 pts)
- [3 pts] Rewritten paragraph fixes all issues and reads naturally
Total: 10 points
```

---

# SKILL COVERAGE MATRIX

| # | Challenge | Skill Tested | Companies That Test This |
|---|-----------|-------------|--------------------------|
| 1 | Rewrite Error Message | Clarity, user empathy | Google, Stripe, Microsoft |
| 2 | API Endpoint Reference | API documentation | Google, AWS, OpenAI, Stripe |
| 3 | Simplify Jargon | Plain language, audience awareness | Google, Microsoft, Amazon |
| 4 | Quickstart Guide | Tutorial writing | OpenAI, Anthropic, Google, Microsoft |
| 5 | Release Notes | Changelog, product communication | Amazon, Microsoft, Netflix |
| 6 | Accessibility Alt Text | Inclusive writing, WCAG | Microsoft, Google, Amazon |
| 7 | Information Architecture | Content structure, navigation | Anthropic, Microsoft, Amazon |
| 8 | Troubleshooting Article | Knowledge base, diagnostics | Microsoft, AWS, Google |
| 9 | Document AI Feature | Non-technical AI explanation | OpenAI, Anthropic, Google, Microsoft |
| 10 | Style Guide Compliance | Editing, style enforcement | Google, Microsoft, Anthropic |
