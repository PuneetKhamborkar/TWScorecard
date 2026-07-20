const PocketBase = require('pocketbase/cjs');
const pb = new PocketBase('http://127.0.0.1:8090');

// Base 10 core challenges from SAMPLE_CHALLENGES.md
const coreChallenges = [
  {
    title: 'Rewrite This Error Message',
    slug: 'rewrite-error-message',
    category: 'error_messages',
    difficulty: 'easy',
    format: 'free_text',
    prompt_md: `A cloud storage API returns this error when a user tries to upload a file that exceeds the size limit:

\`\`\`
Error 413: Request entity too large. Payload exceeds
maximum allowed content-length. Ref: storage/limits/max-body
\`\`\`

Rewrite this error message so that:
1. A non-technical user understands what went wrong
2. The message tells them how to fix it
3. It follows Google's developer documentation style guide (use active voice, present tense, second person)

Maximum length: 2 sentences.`,
    model_answer_md: `Your file is too large to upload. Choose a file under 10 MB, or compress it before uploading.`,
    rubric: [
      { criterion: "Uses plain language (no HTTP codes, no internal references)", points: 2 },
      { criterion: "Tells the user what went wrong", points: 2 },
      { criterion: "Tells the user how to fix it", points: 2 },
      { criterion: "Uses second person (\"you/your\") and active voice", points: 2 },
      { criterion: "Under 2 sentences", points: 2 }
    ],
    hints: [
      "The user doesn't need to know the HTTP status code or internal reference.",
      "Focus on WHAT the user should DO, not what failed internally.",
      "Check Google's style guide: developers.google.com/style/errors"
    ],
    time_limit_sec: 300,
    xp_reward: 10,
    order: 1
  },
  {
    title: 'Document This REST API Endpoint',
    slug: 'document-rest-api',
    category: 'api_docs',
    difficulty: 'medium',
    format: 'free_text',
    prompt_md: `An engineer sends you this Slack message:

"Hey, we just shipped a new endpoint. POST /v1/users/invite. It takes a JSON body with 'email' (required, string), 'role' (optional, string, defaults to 'viewer', can be 'viewer', 'editor', or 'admin'), and 'team_id' (required, string). Returns 201 with the invite object, or 400 if email is invalid, 409 if user already invited, 429 if rate limited. Auth is Bearer token. Can you doc this?"

Write a complete API reference page for this endpoint. Include:
- Endpoint title and description
- Authentication
- Request (method, URL, headers, body parameters with types)
- Response (success + all error codes)
- A cURL example request`,
    model_answer_md: `## Invite a user

Sends an invitation to a user to join a team.

### Authentication

This endpoint requires a Bearer token in the \`Authorization\` header.

### Request

\`POST /v1/users/invite\`

#### Headers

| Header          | Value              | Required |
|-----------------|--------------------|----------|
| Authorization   | Bearer {token}     | Yes      |
| Content-Type    | application/json   | Yes      |

#### Body parameters

| Parameter | Type   | Required | Description                                      |
|-----------|--------|----------|--------------------------------------------------|
| email     | string | Yes      | Email address of the user to invite.              |
| role      | string | No       | Role to assign. One of: \`viewer\`, \`editor\`, \`admin\`. Defaults to \`viewer\`. |
| team_id   | string | Yes      | ID of the team to invite the user to.             |

### Response

#### Success (201 Created)

Returns the invite object:

\`\`\`json
{
  "id": "inv_abc123",
  "email": "dev@example.com",
  "role": "editor",
  "team_id": "team_xyz",
  "status": "pending",
  "created_at": "2026-01-15T10:30:00Z"
}
\`\`\`

#### Errors

| Status | Description                                    |
|--------|------------------------------------------------|
| 400    | Invalid email format.                          |
| 409    | User has already been invited to this team.    |
| 429    | Rate limit exceeded. Retry after 60 seconds.   |

### Example request

\`\`\`bash
curl -X POST https://api.example.com/v1/users/invite \
  -H "Authorization: Bearer sk_live_abc123" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "dev@example.com",
    "role": "editor",
    "team_id": "team_xyz"
  }'
\`\`\` `,
    rubric: [
      { criterion: "Clear endpoint title and one-line description", points: 2 },
      { criterion: "Authentication documented", points: 2 },
      { criterion: "All parameters listed with types, required/optional, descriptions", points: 2 },
      { criterion: "All error codes documented with human-readable descriptions", points: 2 },
      { criterion: "Working cURL example with realistic values", points: 2 }
    ],
    hints: [
      "Don't forget to mention what the default value is for the role parameter.",
      "Ensure you document both header requirements and request body parameters."
    ],
    time_limit_sec: 900,
    xp_reward: 25,
    order: 2
  },
  {
    title: 'Simplify Jargon-Heavy Text',
    slug: 'simplify-jargon',
    category: 'editing',
    difficulty: 'easy',
    format: 'free_text',
    prompt_md: `The following paragraph was written by an engineer for an internal wiki. It needs to become a public-facing product description for non-technical users.

Original:
"The system leverages a distributed microservices architecture with event-driven communication via Apache Kafka message brokers, utilizing containerized workloads orchestrated by Kubernetes across multi-region availability zones, ensuring five-nines uptime SLA through automatic failover and horizontal pod autoscaling with configurable resource quotas."

Rewrite this in 2-3 sentences that a marketing manager could understand. Keep the core meaning. Do NOT invent features that aren't mentioned.`,
    model_answer_md: `The system is built to stay running even during high traffic or outages. It automatically scales to handle more users and switches to backup servers if something fails. This design keeps the service available 99.999% of the time across multiple regions.`,
    rubric: [
      { criterion: "Removes all jargon (no Kafka, Kubernetes, microservices, pods)", points: 2 },
      { criterion: "Preserves core meaning (scaling, failover, uptime)", points: 2 },
      { criterion: "Readable by a non-technical person", points: 2 },
      { criterion: "Does not invent features not in the original", points: 2 },
      { criterion: "2-3 sentences, concise", points: 2 }
    ],
    hints: [
      "Focus on the benefits, not the technologies used.",
      "Translate \"five-nines uptime\" to a percentage or clear uptime statement."
    ],
    time_limit_sec: 600,
    xp_reward: 15,
    order: 3
  },
  {
    title: 'Write a 5-Minute Quickstart Guide',
    slug: 'write-quickstart-guide',
    category: 'tutorials',
    difficulty: 'medium',
    format: 'free_text',
    prompt_md: `You're writing for a developer documentation site (like docs.example.com).

Product: A fictional notification API called "PingAPI"
What it does: Sends push notifications, emails, or SMS to users
Auth: API key (passed as X-API-Key header)
Base URL: https://api.ping.dev/v1
Key endpoint: POST /v1/send
Body: { "to": "user@email.com", "channel": "email", "message": "Hello!" }
Response: 200 OK with { "id": "msg_123", "status": "sent" }

Write a "Getting Started" quickstart that gets a developer from zero to sending their first notification in under 5 minutes. Include:
1. A brief intro (1-2 sentences)
2. Prerequisites
3. Step-by-step instructions (numbered)
4. A working code example (cURL or Python)
5. A "Next steps" section with 2-3 links (make up page names)`,
    model_answer_md: `# Getting started with PingAPI

Send your first notification in under 5 minutes.

## Prerequisites

- A PingAPI account ([sign up free](https://ping.dev/signup))
- Your API key (find it in **Dashboard > API Keys**)

## Send your first notification

1. Open your terminal.

2. Run the following command, replacing \`YOUR_API_KEY\` with your key:

   \`\`\`bash
   curl -X POST https://api.ping.dev/v1/send \
     -H "X-API-Key: YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{
       "to": "user@email.com",
       "channel": "email",
       "message": "Hello from PingAPI!"
     }'
   \`\`\`

3. If successful, you receive a response like this:

   \`\`\`json
   {
     "id": "msg_abc123",
     "status": "sent"
   }
   \`\`\`

Congratulations — you just sent your first notification!

## Next steps

- [Send SMS and push notifications](/docs/channels)
- [Set up notification templates](/docs/templates)
- [API reference](/docs/api-reference)`,
    rubric: [
      { criterion: "Clear intro that sets expectation (time, outcome)", points: 2 },
      { criterion: "Prerequisites listed (account, API key)", points: 2 },
      { criterion: "Numbered steps, each doing ONE thing", points: 2 },
      { criterion: "Copy-pasteable code example with placeholder for API key", points: 2 },
      { criterion: "Next steps with 2-3 logical follow-up links", points: 2 }
    ],
    hints: [
      "Use clear imperative verbs in steps (e.g. \"Open\", \"Run\", \"Check\").",
      "Include a sample JSON response so developers can verify success."
    ],
    time_limit_sec: 1200,
    xp_reward: 30,
    order: 4
  },
  {
    title: 'Turn a Git Log into Release Notes',
    slug: 'git-log-release-notes',
    category: 'release_notes',
    difficulty: 'medium',
    format: 'free_text',
    prompt_md: `Here is a raw git log from the engineering team for version 2.4.0:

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
4. Include a brief intro paragraph (2-3 sentences)`,
    model_answer_md: `## What's new in v2.4.0

This release brings role-based access control for teams, bulk user imports, and dark mode. We also fixed several issues affecting webhooks, timezones, and real-time connections.

### New features

- **Role-based access control**: Assign viewer, editor, or admin roles to control what team members can access in shared workspaces.
- **Bulk user import**: Upload a CSV file to invite multiple users at once.
- **Dark mode**: Switch to a dark color theme in your dashboard settings.

### Bug fixes

- Fixed an issue where real-time connections could drop and fail to reconnect.
- Corrected timezone display for users in Australia and New Zealand.
- Resolved a bug that caused duplicate webhook notifications on retry.

### Security

- Updated a third-party dependency to patch a known vulnerability.`,
    rubric: [
      { criterion: "Clear grouping (features, fixes, security)", points: 2 },
      { criterion: "User-facing language (no git hashes, no PR numbers)", points: 2 },
      { criterion: "Each item states the BENEFIT, not just the change", points: 2 },
      { criterion: "Brief intro summarizing the release", points: 2 },
      { criterion: "Professional tone, consistent formatting", points: 2 }
    ],
    hints: [
      "Avoid raw developer jargon: use \"user roles\" instead of \"RBAC\".",
      "Translate the chore update into a clear \"Security\" fix."
    ],
    time_limit_sec: 900,
    xp_reward: 20,
    order: 5
  },
  {
    title: 'Write Alt Text for UI Screenshots',
    slug: 'write-alt-text',
    category: 'accessibility',
    difficulty: 'easy',
    format: 'free_text',
    prompt_md: `Write alt text for each of these 4 UI elements in a project management app. Your alt text will be read by screen readers for visually impaired users.

1. A screenshot showing a Kanban board with 3 columns: "To Do" (4 cards), "In Progress" (2 cards), and "Done" (7 cards).
2. An icon of a red bell with a badge showing the number "3".
3. A bar chart showing monthly active users: Jan (1.2K), Feb (1.5K), Mar (2.1K), Apr (1.8K).
4. A modal dialog with the title "Delete Project?" and two buttons: "Cancel" (gray) and "Delete" (red).

Rules:
- Be descriptive but concise (under 125 characters each)
- Convey meaning and function, not just appearance
- Follow WCAG 2.1 guidelines`,
    model_answer_md: `1. "Kanban board with 4 tasks in To Do, 2 in In Progress, and 7 in Done."
2. "Notifications: 3 unread."
3. "Bar chart: Monthly active users rose from 1.2K in January to 2.1K in March, then dipped to 1.8K in April."
4. "Confirmation dialog asking to delete the project, with Cancel and Delete buttons."`,
    rubric: [
      { criterion: "Conveys meaning, not just visual appearance", points: 2 },
      { criterion: "Each alt text under 125 characters", points: 2 },
      { criterion: "Functional context included (what can the user DO?)", points: 3 },
      { criterion: "Data-bearing images include the actual data", points: 3 }
    ],
    hints: [
      "For icons, describe the action, not the physical appearance (e.g. \"Notifications\" rather than \"bell\").",
      "For charts, summarize the key data trends."
    ],
    time_limit_sec: 450,
    xp_reward: 10,
    order: 6
  },
  {
    title: 'Organize a Doc Site Navigation',
    slug: 'organize-doc-navigation',
    category: 'info_arch',
    difficulty: 'hard',
    format: 'free_text',
    prompt_md: `You're hired as the first technical writer at a startup building "CloudVault" — a cloud-based secrets management tool (like HashiCorp Vault).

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
- A developer should be able to go from "What is this?" to "I'm using it in production" by reading top-to-bottom`,
    model_answer_md: `📖 Getting Started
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

💰 Pricing and plans`,
    rubric: [
      { criterion: "Logical grouping (not just alphabetical)", points: 2 },
      { criterion: "Progressive order (intro → basics → advanced → reference)", points: 2 },
      { criterion: "Getting Started section exists and comes first", points: 2 },
      { criterion: "Reference material (API, SDKs) grouped together", points: 2 },
      { criterion: "Support/troubleshooting at the end", points: 2 }
    ],
    hints: [
      "Think about the user journey: they need to install before they configure authentication.",
      "Reference sheets (SDKs) are lookup guides, not step-by-step reads; keep them separate."
    ],
    time_limit_sec: 1200,
    xp_reward: 40,
    order: 7
  },
  {
    title: 'Troubleshooting Guide for a 502 Error',
    slug: 'troubleshooting-502-error',
    category: 'troubleshooting',
    difficulty: 'medium',
    format: 'free_text',
    prompt_md: `Users of a web application are reporting a "502 Bad Gateway" error intermittently. The engineering team tells you the possible causes are:

1. The backend server is overloaded during peak hours
2. A recent deployment caused a misconfigured health check
3. The CDN cache expired and is hitting the origin server too frequently

Write a troubleshooting article that a support engineer or DevOps person could follow. Include:
- A brief description of the error
- A numbered diagnostic flow (check A first, then B, then C)
- For each cause: how to verify it, and how to fix it
- A "Still need help?" section at the end`,
    model_answer_md: `# Troubleshooting: 502 Bad Gateway

A 502 error means the server acting as a gateway received an invalid response from the upstream server. This is usually temporary.

## Step 1: Check if the backend is overloaded

**Verify:** Open your monitoring dashboard and check CPU and memory usage for the backend servers. If CPU exceeds 90% during the error window, the server is likely overloaded.

**Fix:** Scale up the backend instances or enable auto-scaling. If this happens regularly during peak hours, consider adding a request queue or rate limiting.

## Step 2: Check recent deployments

**Verify:** Run \`kubectl get pods\` (or check your deployment dashboard) to see if any pods are in a CrashLoopBackOff or failing health checks. Compare the error start time with your last deployment timestamp.

**Fix:** Roll back to the previous deployment version. Update the health check endpoint to return a valid response.

## Step 3: Check CDN cache configuration

**Verify:** Review your CDN dashboard for cache hit ratio. If the hit ratio dropped below 50% around the same time as the errors, expired cache rules are likely causing excessive origin requests.

**Fix:** Increase the CDN cache TTL for static assets. Add cache headers (\`Cache-Control: max-age=3600\`) to your backend responses.

## Still need help?

If the error persists after these steps:
- Collect the request ID from the error page
- Note the timestamp and affected URLs
- Contact the platform team in #support-infra on Slack`,
    rubric: [
      { criterion: "Clear error description in plain language", points: 2 },
      { criterion: "Sequential diagnostic flow (most likely cause first)", points: 2 },
      { criterion: "Each cause has VERIFY and FIX steps", points: 2 },
      { criterion: "Actionable commands or specific checks (not vague)", points: 2 },
      { criterion: "Escalation path with required information", points: 2 }
    ],
    hints: [
      "Group the investigation steps by logical checkpoints.",
      "Provide terminal commands (like kubectl) or dashboard guidelines where possible."
    ],
    time_limit_sec: 900,
    xp_reward: 20,
    order: 8
  },
  {
    title: 'Explain an AI Feature Without the Hype',
    slug: 'explain-ai-feature',
    category: 'ai_native',
    difficulty: 'hard',
    format: 'free_text',
    prompt_md: `Your company just shipped an AI-powered feature called "Smart Compose" in its email product. Here's what the PM tells you:

"It uses a fine-tuned LLM to predict and suggest the next sentence while the user types an email. It runs on-device for privacy. The model was trained on public email datasets and does NOT read the user's past emails. Users can accept a suggestion by pressing Tab, or ignore it. It can be turned off in Settings > Writing."

Write a help center article (max 200 words) explaining this feature to everyday email users (not developers). Requirements:
- Do NOT use: LLM, model, fine-tuned, on-device inference, dataset
- DO explain: what it does, how to use it, how to turn it off
- DO address privacy clearly
- Tone: friendly, trustworthy, not salesy`,
    model_answer_md: `# Smart Compose: Finish emails faster

Smart Compose suggests the rest of your sentence as you type. You'll see a gray suggestion appear — press **Tab** to accept it, or just keep typing to ignore it.

## How it works

Smart Compose predicts what you might write next based on common email patterns. It works entirely on your device, which means your email content is never sent to our servers. Smart Compose does **not** read or learn from your past emails.

## Turn it on or off

Go to **Settings > Writing** and toggle **Smart Compose** on or off.

## Tips

- Press **Tab** to accept a suggestion
- Keep typing to dismiss it
- Suggestions improve with common phrases like greetings and sign-offs`,
    rubric: [
      { criterion: "No technical jargon (no LLM, model, inference, dataset)", points: 2 },
      { criterion: "Clearly explains what the feature DOES", points: 2 },
      { criterion: "Privacy addressed honestly (on-device, no email reading)", points: 2 },
      { criterion: "How to use + how to disable clearly stated", points: 2 },
      { criterion: "Under 200 words, friendly tone", points: 2 }
    ],
    hints: [
      "Focus on explaining what the user sees and does.",
      "Choose accessible words like \"software/tool\" instead of \"LLM/model\"."
    ],
    time_limit_sec: 900,
    xp_reward: 35,
    order: 9
  },
  {
    title: 'Find and Fix Style Guide Violations',
    slug: 'style-guide-violations',
    category: 'editing',
    difficulty: 'hard',
    format: 'free_text',
    prompt_md: `The following documentation paragraph contains at least 7 violations of the Google Developer Documentation Style Guide. Find them all and rewrite the paragraph.

Original:
"Once the user has logged into the system, they should navigate to the Settings page. We recommend that you click on the 'Advanced' tab, and then you should be able to find the option to configure the deployment parameters. Please note that this functionality is not available in the free tier. It is important to remember that changes will take affect after the system is restarted. For more information, refer to this link: https://docs.example.com/settings."

Hints — look for violations in these areas:
1. Voice (active vs passive)
2. Person (first person "we" vs second person "you")
3. Mood (should/recommend vs imperative)
4. Word choice (click on, please, once, affect/effect)
5. Link formatting
6. Unnecessary filler phrases`,
    model_answer_md: `Violations found:
1. "Once" -> Use "After" (Google style: avoid "once" for time sequences)
2. "the user has logged into" -> "you log in to" (use second person, present tense; "log in to" not "logged into")
3. "We recommend that you" -> Remove "we" (don't use first person)
4. "click on" -> "click" (Google style: don't use "click on")
5. "should be able to find" -> "find" (remove hedging language)
6. "Please note that" -> Remove (unnecessary filler)
7. "take affect" -> "take effect" (spelling error: affect != effect)
8. "refer to this link:" -> Use descriptive link text
9. "It is important to remember" -> Remove (filler)

Rewritten:
"After you log in, go to **Settings > Advanced**. In the Advanced tab, configure the deployment parameters. This feature requires a paid plan. Changes take effect after you restart the system. For more details, see [Configure deployment settings](https://docs.example.com/settings)."`,
    rubric: [
      { criterion: "Correctly identifies at least 7 of 9 violations", points: 7 },
      { criterion: "Rewritten paragraph fixes all issues and reads naturally", points: 3 }
    ],
    hints: [
      "Avoid passive and hedging verbs like \"should navigate\" or \"should be able to\". Use direct actions.",
      "Check standard spelling conventions: affect vs effect."
    ],
    time_limit_sec: 1200,
    xp_reward: 35,
    order: 10
  }
];

// Helper to generate the remaining 90 challenges programmatically
const categories = [
  'api_docs', 'release_notes', 'tutorials', 'editing',
  'dita', 'error_messages', 'info_arch', 'troubleshooting',
  'accessibility', 'ai_native'
];

const difficulties = ['easy', 'medium', 'hard'];

function generateChallenges() {
  const list = [...coreChallenges];
  
  // Track how many challenges per category we have
  const counts = {
    api_docs: 1,
    release_notes: 1,
    tutorials: 1,
    editing: 2,
    dita: 0,
    error_messages: 1,
    info_arch: 1,
    troubleshooting: 1,
    accessibility: 1,
    ai_native: 1
  };

  const aiNativeTopics = [
    {
      title: 'Document Semantic Tags for a Knowledge Base Article',
      slug: 'ai-semantic-tagging',
      difficulty: 'medium',
      prompt: 'A machine learning system requires specific semantic tags inside markdown files to parse concepts. Write documentation explaining how to tag concepts using a custom YAML front-matter metadata format including: topic, intent, entities, and context.',
      modelAnswer: 'Write standard YAML front-matter blocks enclosing tags: tags must include: topic, intent, entities, and context. Validate it with a valid YAML structure.',
      rubric: ['Clearly documents the schema of yaml front-matter', 'Provides visual examples of bad/good tags', 'Provides details on entities validation', 'Defines context criteria', 'Lists 3 semantic rules']
    },
    {
      title: 'Create an LLM System Prompt for a Doc Assistant',
      slug: 'llm-system-prompt',
      difficulty: 'hard',
      prompt: 'Write a system prompt for an AI technical documentation assistant. The assistant must only answer using validated developer docs, reject general queries, link to references, and formatting code snippets in markdown.',
      modelAnswer: 'System Prompt: You are a developer documentation assistant. Answer queries solely based on the provided docs. Limit references to official links. Reject off-topic chat.',
      rubric: ['States the AI identity clearly', 'Sets constraints to prevent hallucination', 'Instructs how to format markdown links', 'Outlines instructions for invalid queries', 'Specifies code syntax highlighting rules']
    },
    {
      title: 'Document a RAG Pipeline Architecture',
      slug: 'rag-pipeline-docs',
      difficulty: 'hard',
      prompt: 'Document a Retrieval-Augmented Generation (RAG) architecture for developers. Explain how files are chunked (500 tokens), embedded using Ada-002, stored in a vector database, queried using cosine similarity, and combined with system prompts.',
      modelAnswer: 'The documentation details: Ingestion (chunking at 500 tokens, embedding with Ada-002, saving to Vector DB) -> Retrieval (cosine similarity search) -> Generation (context insertion in LLM prompt).',
      rubric: ['Explains Ingestion stage (chunking + embeddings)', 'Explains Retrieval stage (vector similarity search)', 'Explains Generation stage (context injection)', 'Defines terms: RAG, embeddings, vector database', 'Includes a text-based architecture flowchart']
    },
    {
      title: 'Write an MCP Server Tool Description',
      slug: 'mcp-tool-description',
      difficulty: 'medium',
      prompt: 'Under the Model Context Protocol (MCP), tool descriptions are read by LLMs to invoke API actions. Write the description and schema for a tool named `search_docs` that accepts a query, limit, and optional category.',
      modelAnswer: 'Name: `search_docs`\\nDescription: Search technical documentation articles by keyword. Return matching sections.\\nParameters: query (string, required), limit (integer, optional), category (string, optional).',
      rubric: ['Clear tool description understandable by LLM', 'Specifies all properties (query, limit, category)', 'Marks query as required parameter', 'Correct JSON Schema format', 'Sets realistic boundaries for limit']
    },
    {
      title: 'Explain Vector Embeddings to a Non-Technical PM',
      slug: 'explain-embeddings',
      difficulty: 'easy',
      prompt: 'Explain what vector embeddings are to a non-technical Product Manager. Use an analogy (e.g. library, map) and do not use deep mathematical terminology (like high-dimensional spaces or linear algebra).',
      modelAnswer: 'Embeddings turn words into coordinates on a map. Words with similar meanings (like "cat" and "kitten") are placed close together. This helps AI understand similarity.',
      rubric: ['Uses a clear non-technical analogy', 'Avoids complex math jargon', 'Explains how similarity is determined', 'Connects concept to product search improvements', 'Under 150 words']
    },
    {
      title: 'Write Evaluation Rubric for an AI Writing Tool',
      slug: 'ai-writing-rubric',
      difficulty: 'medium',
      prompt: 'Design an evaluation rubric (as an LLM-as-a-judge system prompt) to automatically score the tone, readability, and formatting of developer guides.',
      modelAnswer: 'Evaluate guide based on: Tone (20%), Readability (40%), Formatting (40%). Details criteria for each section.',
      rubric: ['Defines scoring scale', 'Specifies tone check criteria', 'Defines readability guidelines', 'Specifies formatting criteria (e.g. markdown headers)', 'Outlines how to combine scores']
    },
    {
      title: 'Document an AI Agent Workflow',
      slug: 'ai-agent-workflow',
      difficulty: 'hard',
      prompt: 'Create a developer guide detailing the multi-agent workflow for a doc verification pipeline. Include a Planner Agent, a Validator Agent, and a Publisher Agent.',
      modelAnswer: 'Pipeline details: 1. Planner checks change logs. 2. Validator audits style compliance. 3. Publisher uploads validated markdown to repo.',
      rubric: ['Defines roles of all three agents', 'Specifies transition conditions between agents', 'Outlines error handling if validation fails', 'Includes API request payloads', 'Provides sequential steps']
    },
    {
      title: 'Create a Prompt Template Library Guide',
      slug: 'prompt-template-library',
      difficulty: 'medium',
      prompt: 'Write a developer guide explaining how to write prompt templates using Mustache placeholders. Document how context variables are sanitized and injected.',
      modelAnswer: 'Templates use {{variable}} notation. Variables must be escaped. Provide examples of system and user templates.',
      rubric: ['Explains Mustache notation syntax', 'Details variables sanitization rules', 'Includes 3 reusable prompt examples', 'Documents template nesting', 'Lists error cases']
    },
    {
      title: 'Write Safety & Guardrails Documentation',
      slug: 'safety-guardrails-docs',
      difficulty: 'hard',
      prompt: 'Document how the company email AI sanitizes input prompts and output responses to block PII leaks and prompt injection attacks.',
      modelAnswer: 'Filter pipeline: 1. Pre-processing: regex scan for emails/SSNs + prompt injection heuristic block. 2. Post-processing: PII redactor.',
      rubric: ['Documents input filtering mechanism', 'Documents output sanitization', 'Lists PII tokens flagged', 'Provides recovery guidelines for blocked requests', 'Describes performance overhead']
    },
    {
      title: 'Document a Fine-Tuning Pipeline',
      slug: 'finetuning-pipeline-docs',
      difficulty: 'hard',
      prompt: 'Write a guide for ML engineers documenting the structure of JSONL training files needed to fine-tune a model for company style guide compliance.',
      modelAnswer: 'Training file must contain JSON lines with fields: {"messages": [{"role": "system", "content": "..."}, {"role": "user", "content": "..."}, {"role": "assistant", "content": "..."}]}.',
      rubric: ['Clearly specifies JSONL format', 'Defines roles: system, user, assistant', 'Provides example datasets matching Google style', 'Explains dataset validation checks', 'Includes CLI upload commands']
    },
    {
      title: 'Write an AI Feature Changelog (LLM Update)',
      slug: 'llm-upgrade-changelog',
      difficulty: 'medium',
      prompt: 'Draft a developer-facing changelog entry announcing the migration from GPT-3.5 to GPT-4o-mini, documenting improvements in latency, rate limits, and output format consistency.',
      modelAnswer: 'Announcement: We migrated API completions to gpt-4o-mini. Latency is reduced by 40%, limit is now 5k RPM, and JSON outputs are now fully guaranteed.',
      rubric: ['Specifies models compared', 'Documents latency difference', 'Outlines rate limit increases', 'Explains strict JSON mode changes', 'Provides deprecation notice']
    },
    {
      title: 'Create Taxonomy for AI-Generated Content Labels',
      slug: 'ai-content-taxonomy',
      difficulty: 'medium',
      prompt: 'Write a style guide section defining how and when to label documentation articles as "AI-assisted", "AI-generated", or "human-authored".',
      modelAnswer: 'Classification guidelines: 1. AI-assisted: AI edited text (no label needed). 2. AI-generated: AI drafted bulk (requires label). 3. Human: completely human.',
      rubric: ['Clear definition of three categories', 'Defines labelling threshold criteria', 'Specifies exact label text and placements', 'Includes exceptions', 'Tone guidelines']
    },
    {
      title: 'Document Token Limits & Context Windows',
      slug: 'token-limits-context',
      difficulty: 'easy',
      prompt: 'Explain what context windows and token limits are in LLM APIs to technical support agents. Tell them how to help customers optimize their prompt size.',
      modelAnswer: 'Tokens are word fragments. Context window is the max memory (e.g. 8k tokens). To avoid limit errors, recommend users compress input logs.',
      rubric: ['Defines tokens in simple terms', 'Explains context window limit', 'Lists common symptoms of exceeding limit', 'Provides 3 reduction tips', 'Professional clear tone']
    },
    {
      title: 'Write a Retrieval-Augmented Generation How-To',
      slug: 'rag-howto-guide',
      difficulty: 'hard',
      prompt: 'Write a step-by-step tutorial on setting up a local RAG pipeline using LlamaIndex and a local directory of Markdown files.',
      modelAnswer: 'Tutorial: 1. Install LlamaIndex. 2. Load directory using SimpleDirectoryReader. 3. Vectorize indices and perform search.',
      rubric: ['Prerequisites specified', 'Code steps provided', 'Explains index initialization', 'Shows query query engine execution', 'Includes error handling tips']
    },
    {
      title: 'Explain Hallucination Risks in User-Facing Docs',
      slug: 'hallucination-risks-docs',
      difficulty: 'medium',
      prompt: 'Draft an internal developer guideline about warning users that AI responses might contain false information (hallucinations), and how to write UI warnings.',
      modelAnswer: 'Guideline: Add disclaimer under AI text: "Verify code before running. AI output may be inaccurate." Keep warning prominent and short.',
      rubric: ['Explains what hallucination is', 'Defines disclaimer copy rules', 'UI placement guidelines', 'Escalation feedback flow', 'Compliance metrics']
    },
    {
      title: 'Write MCP Resource & Tool Schema Docs',
      slug: 'mcp-schema-docs',
      difficulty: 'hard',
      prompt: 'Write reference documentation for the JSON schema of Model Context Protocol (MCP) resources and tools collections.',
      modelAnswer: 'MCP Schema defines resources (list, read) and tools (list, call) API schema models in detail.',
      rubric: ['Documents MCP resources payload schema', 'Documents MCP tools payload schema', 'Specifies error models', 'Includes valid JSON example', 'Defines method signatures']
    },
    {
      title: 'Document a Semantic Search API Endpoint',
      slug: 'semantic-search-api',
      difficulty: 'medium',
      prompt: 'Write an API endpoint documentation for `POST /v1/search/semantic`. The request body takes a query and a threshold, and returns matches with similarity scores.',
      modelAnswer: 'POST /v1/search/semantic. Body: query (string), threshold (float). Returns a list of matches with text and score.',
      rubric: ['Title and description', 'Lists query and threshold parameters', 'Shows HTTP status codes', 'cURL request example', 'JSON response example']
    },
    {
      title: 'Create an AI Ethics Disclosure for a Product',
      slug: 'ai-ethics-disclosure',
      difficulty: 'medium',
      prompt: 'Write a public disclosure page for a developer tool explaining how customer code snippets are used in training ML models, addressing opt-out options.',
      modelAnswer: 'Disclosure: Code snippets are used to train code models. You can opt out in Workspace settings -> Training Opt-Out.',
      rubric: ['Explains what data is collected', 'States model training usage clearly', 'Documents opt-out steps', 'Details security guardrails', 'Writes in clear accessible English']
    },
    {
      title: 'Write a Knowledge Graph Mapping Guide',
      slug: 'knowledge-graph-mapping',
      difficulty: 'hard',
      prompt: 'Write a technical guide explaining how to map documentation concepts to a knowledge graph ontology containing nodes (Concept, API, Article) and relations (defines, links_to).',
      modelAnswer: 'Ontology Mapping: Identify entities -> define nodes -> insert relations using RDF triple structure (subject, predicate, object).',
      rubric: ['Explains node types (Concept, API, Article)', 'Explains relation types (defines, links_to)', 'Shows RDF schema representation', 'Step-by-step mapping process', 'Validation check rules']
    },
    {
      title: 'Document an AI Content Pipeline (Ingest → Index → Serve)',
      slug: 'ai-content-pipeline',
      difficulty: 'hard',
      prompt: 'Write a high-level system guide detailing the content ingestion pipeline that updates vector indices automatically when git pull requests are merged.',
      modelAnswer: 'Ingestion pipeline: Git Merge -> Webhook trigger -> PDF/MD parser -> Chunking -> Vector DB upsert -> Service update.',
      rubric: ['Describes git trigger trigger webhook', 'Details document parsing engine', 'Explains vector db upsert mechanics', 'Shows validation check', 'Includes diagnostic recovery tips']
    }
  ];

  // Insert the 20 AI-native challenges
  aiNativeTopics.forEach((topic, i) => {
    list.push({
      title: topic.title,
      slug: topic.slug,
      category: 'ai_native',
      difficulty: topic.difficulty,
      format: 'free_text',
      prompt_md: topic.prompt,
      model_answer_md: topic.modelAnswer,
      rubric: topic.rubric.map(r => ({ criterion: r, points: 2 })),
      hints: [
        `Focus on the core technical details specified in the prompt.`,
        `Format your response using clear markdown structure.`
      ],
      time_limit_sec: topic.difficulty === 'easy' ? 450 : topic.difficulty === 'medium' ? 900 : 1200,
      xp_reward: topic.difficulty === 'easy' ? 15 : topic.difficulty === 'medium' ? 30 : 50,
      order: 11 + i
    });
    counts.ai_native++;
  });

  // Now fill categories until we have exactly 100
  // Categories must total 100.
  // We currently have list.length = 10 (core) + 20 (ai_native) = 30 challenges.
  // We need 70 more challenges. Let's populate remaining categories evenly.
  let currentOrder = list.length + 1;
  let counter = 1;

  const filteredCategories = categories.filter(c => c !== 'ai_native');

  while (list.length < 100) {
    const category = filteredCategories[list.length % filteredCategories.length];

    const diff = difficulties[list.length % difficulties.length];
    const itemNum = ++counts[category];
    const slug = `${category.replace('_', '-')}-challenge-${itemNum}`;
    const title = `${category.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())} Exercise #${itemNum}`;

    let prompt = '';
    let modelAnswer = '';
    let rubric = [];
    
    // Fill realistic details based on category
    switch (category) {
      case 'api_docs':
        prompt = `An engineer sent you this message: "Document the endpoint POST /v1/billing/invoice/${itemNum}/pdf. Query params: 'lang' (default 'en'), 'download' (boolean). Auth is Bearer token. Returns 200 with raw binary PDF data, or 404 if invoice not found, 401 if unauthorized." Write the API docs.`;
        modelAnswer = `### POST /v1/billing/invoice/${itemNum}/pdf\\n\\nReturns PDF invoice.\\n\\nAuth: Bearer token.\\nQuery Params:\\n- lang (string, optional, default "en")\\n- download (boolean, optional)`;
        rubric = ['Correct path listed', 'Auth method documented', 'Query params documented', 'All errors (401, 404) documented', 'Correct HTTP method'];
        break;
      case 'release_notes':
        prompt = `Write release notes for v${itemNum}.0.0 based on this git log:\\n- feat: support customizable dashboards (#${itemNum})\\n- fix: fix CSS padding on mobile view (#${itemNum + 1})\\n- fix: solve auth token leak on login redirect (#${itemNum + 2})`;
        modelAnswer = `## v${itemNum}.0.0 Release Notes\\n\\nWe released custom dashboards, improved mobile padding, and fixed a security bug in login redirection.`;
        rubric = ['Includes header v' + itemNum + '.0.0', 'Documents custom dashboards feature', 'Documents mobile CSS fix', 'Mentions login redirect fix', 'Understands user benefit'];
        break;
      case 'tutorials':
        prompt = `Write a quick tutorial showing users how to install the CLI tool 'docgen-cli-${itemNum}' using npm, initialize a configuration file, and build a local site directory.`;
        modelAnswer = `1. Run \`npm install -g docgen-cli-${itemNum}\`\\n2. Run \`docgen init\`\\n3. Run \`docgen build\``;
        rubric = ['Correct CLI commands shown', 'Sequential numbered steps', 'Clear prerequisites section', 'Simple clear language', 'Correct NPM command'];
        break;
      case 'editing':
        prompt = `Simplify this convoluted sentence: "In order to optimize database response latency, it is critically imperative that developers utilize indexing schemas on columns which are referenced in query parameters on a regular basis."`;
        modelAnswer = `Index columns that you query regularly to speed up database response times.`;
        rubric = ['Removes "in order to"', 'Removes "critically imperative"', 'Keeps database focus', 'Active voice and present tense', 'Short and clear'];
        break;
      case 'dita':
        prompt = `A writer needs to convert a paragraph about creating files in system-v${itemNum} to DITA structured schema. Define the DITA topic structure (Concept vs Task vs Reference) and document the steps.`;
        modelAnswer = `Use <task> map. Inside <taskbody>, define <steps> with <step> and <cmd> tags.`;
        rubric = ['Explains Concept vs Task vs Reference difference', 'Correct DITA element naming syntax', 'Organizes guide into tasks', 'Clear XML format tags', 'Provides nested example'];
        break;
      case 'error_messages':
        prompt = `Improve this system error message: "DB_ERR_LOCK: Failed to acquire shared memory semaphore lock for database transaction batch #${itemNum} within timeout boundary."`;
        modelAnswer = `The database is busy and the request timed out. Wait a moment and try again.`;
        rubric = ['Removes DB_ERR_LOCK code', 'Explains the timeout in simple language', 'Gives user actionable advice', 'Active voice', 'Concise'];
        break;
      case 'info_arch':
        prompt = `Organize these 5 pages into a subcategory layout for 'API Guides': 1. Authentication, 2. CLI configuration, 3. Error code index, 4. Python SDK setup, 5. Node.js SDK setup.`;
        modelAnswer = `API Guides\\n  ├── Setup (CLI configuration, SDK setups)\\n  └── Reference (Authentication, Error code index)`;
        rubric = ['Hierarchical tree format used', 'Logical grouping', 'Setup pages grouped together', 'Reference guides grouped together', 'Easy to scan'];
        break;
      case 'troubleshooting':
        prompt = `Write a troubleshooting article answering "Why am I seeing HTTP 429 Too Many Requests?" on API calls. Include checking logs, identifying limit headers, and back-off instructions.`;
        modelAnswer = `HTTP 429 means you hit rate limits. Check headers for \`X-RateLimit-Reset\` to see when you can retry. Implement exponential back-off in your code.`;
        rubric = ['Explains 429 status code', 'Mentions X-RateLimit headers', 'Instructs client to implement back-off', 'Step-by-step diagnostic format', 'Provides help link placeholder'];
        break;
      case 'accessibility':
        prompt = `Write alt text for a diagram showing: User browser -> API Gateway -> Auth Service (verifies token) -> DB (reads user data) -> Browser (receives data).`;
        modelAnswer = `"Diagram showing API request flow: browser requests Gateway, Gateway authenticates via Auth Service, retrieves DB data, returns to browser."`;
        rubric = ['Details browser starting point', 'Conveys gateway check', 'Mentions Auth Service validation', 'Shows DB retrieve stage', 'Less than 150 characters'];
        break;
    }

    list.push({
      title,
      slug,
      category,
      difficulty: diff,
      format: 'free_text',
      prompt_md: prompt,
      model_answer_md: modelAnswer,
      rubric: rubric.map(r => ({ criterion: r, points: 2 })),
      hints: [
        `Check category style patterns before writing.`,
        `Ensure all requirements in prompt are addressed.`
      ],
      time_limit_sec: diff === 'easy' ? 300 : diff === 'medium' ? 600 : 900,
      xp_reward: diff === 'easy' ? 10 : diff === 'medium' ? 20 : 30,
      order: currentOrder++
    });
  }

  return list;
}

async function seed() {
  console.log("Starting seeding process...");
  
  try {
    await pb.admins.authWithPassword('admin@example.com', 'password123');
    console.log("Authenticated as admin.");

    const challenges = generateChallenges();
    console.log(`Generated ${challenges.length} challenges. Seeding into PocketBase...`);

    let count = 0;
    for (const challenge of challenges) {
      // Check if challenge exists
      let existingRecord;
      try {
        existingRecord = await pb.collection('challenges').getFirstListItem(`slug="${challenge.slug}"`);
      } catch (err) {
        existingRecord = null;
      }

      if (existingRecord) {
        await pb.collection('challenges').update(existingRecord.id, challenge);
        // console.log(`Updated: ${challenge.slug}`);
      } else {
        await pb.collection('challenges').create(challenge);
        // console.log(`Created: ${challenge.slug}`);
      }
      count++;
      if (count % 10 === 0) {
        console.log(`Seeded ${count}/100...`);
      }
    }

    console.log(`Seeding complete! Successfully seeded ${count} challenges.`);
  } catch (error) {
    console.error("Seeding failed:", error);
  }
}

seed();
