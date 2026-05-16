const PocketBase = require('pocketbase/cjs');

const pb = new PocketBase('http://127.0.0.1:8090');

const challenges = [
  {
    title: 'Rewrite This Error Message',
    slug: 'rewrite-error-message',
    category: 'error_message',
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
3. It follows Google's developer documentation style guide

Maximum length: 2 sentences.`,
    model_answer_md: 'Your file is too large to upload. Choose a file under 10 MB, or compress it before uploading.',
    rubric: [
      { criterion: "Uses plain language (no HTTP codes)", points: 2 },
      { criterion: "Tells the user what went wrong", points: 2 },
      { criterion: "Tells the user how to fix it", points: 2 },
      { criterion: "Uses second person and active voice", points: 2 },
      { criterion: "Under 2 sentences", points: 2 }
    ],
    hints: [
      "The user doesn't need to know the HTTP status code or internal reference.",
      "Focus on WHAT the user should DO, not what failed internally."
    ],
    time_limit_sec: 300,
    xp_reward: 10,
    order: 1,
    is_published: true
  },
  {
    title: 'Document This REST API Endpoint',
    slug: 'document-rest-api',
    category: 'api_docs',
    difficulty: 'medium',
    format: 'free_text',
    prompt_md: `An engineer sends you this Slack message:

"Hey, we just shipped a new endpoint. POST /v1/users/invite. It takes a JSON body with 'email' (required, string), 'role' (optional, string, defaults to 'viewer'), and 'team_id' (required, string). Returns 201 with the invite object, or 400 if email is invalid, 409 if user already invited, 429 if rate limited. Auth is Bearer token. Can you doc this?"

Write a complete API reference page for this endpoint. Include Endpoint description, Authentication, Request, Response, and a cURL example.`,
    model_answer_md: `## Invite a user
Sends an invitation to a user to join a team.

### Authentication
This endpoint requires a Bearer token in the \`Authorization\` header.`,
    rubric: [
      { criterion: "Clear endpoint title and description", points: 2 },
      { criterion: "Authentication documented", points: 2 },
      { criterion: "All parameters listed with types and descriptions", points: 2 },
      { criterion: "All error codes documented", points: 2 },
      { criterion: "Working cURL example provided", points: 2 }
    ],
    hints: [
      "Don't forget to mention what the default value is for the role parameter."
    ],
    time_limit_sec: 900,
    xp_reward: 20,
    order: 2,
    is_published: true
  },
  {
    title: 'Simplify Jargon-Heavy Text',
    slug: 'simplify-jargon',
    category: 'editing',
    difficulty: 'easy',
    format: 'free_text',
    prompt_md: `The following paragraph was written by an engineer for an internal wiki. It needs to become a public-facing product description for non-technical users.

Original:
"The system leverages a distributed microservices architecture with event-driven communication via Apache Kafka message brokers, utilizing containerized workloads orchestrated by Kubernetes across multi-region availability zones, ensuring five-nines uptime SLA through automatic failover."

Rewrite this in 2-3 sentences that a marketing manager could understand. Keep the core meaning.`,
    model_answer_md: 'The system is built to stay running even during high traffic or outages. It automatically scales to handle more users and switches to backup servers if something fails.',
    rubric: [
      { criterion: "Removes all jargon (Kafka, Kubernetes, etc.)", points: 2 },
      { criterion: "Preserves core meaning (scaling, failover, uptime)", points: 2 },
      { criterion: "Readable by a non-technical person", points: 2 },
      { criterion: "Does not invent features not in the original", points: 2 },
      { criterion: "2-3 sentences, concise", points: 2 }
    ],
    hints: [
      "Focus on the benefits, not the technologies used."
    ],
    time_limit_sec: 420,
    xp_reward: 15,
    order: 3,
    is_published: true
  }
];

async function seed() {
  console.log("Seeding challenges...");
  
  // Login as admin - we will assume user creates an admin at admin@example.com / password123 
  // or we can just try to authenticate. For the script, we might need to instruct the user.
  // Alternatively, if API rules allow creating challenges for anyone, we can just insert them.
  // Assuming PocketBase API rules for "challenges" allow create for now, or we'll bypass.
  
  try {
    for (const challenge of challenges) {
      await pb.collection('challenges').create(challenge);
      console.log(`Created: ${challenge.title}`);
    }
    console.log("Seeding complete!");
  } catch (error) {
    console.error("Failed to seed. Ensure PocketBase is running and API rules allow creation:", error.message);
  }
}

seed();
