const PocketBase = require('pocketbase/cjs');

const pb = new PocketBase('http://127.0.0.1:8090');

async function run() {
  console.log("Starting DB setup...");
  try {
    // 1. Authenticate as admin
    await pb.admins.authWithPassword('admin@example.com', 'password123');
    console.log("Authenticated as admin.");

    // 2. Update 'users' collection schema (add xp, streak)
    console.log("Configuring 'users' collection...");
    const usersCollection = await pb.collections.getOne('users');
    
    let schemaUpdated = false;
    if (!usersCollection.fields.some(f => f.name === 'xp')) {
      usersCollection.fields.push({
        name: 'xp',
        type: 'number',
        required: false,
        options: { min: 0 }
      });
      schemaUpdated = true;
    }
    if (!usersCollection.fields.some(f => f.name === 'streak')) {
      usersCollection.fields.push({
        name: 'streak',
        type: 'number',
        required: false,
        options: { min: 0 }
      });
      schemaUpdated = true;
    }
    
    if (usersCollection.listRule !== '@request.auth.id != ""') {
      usersCollection.listRule = '@request.auth.id != ""';
      schemaUpdated = true;
    }
    if (usersCollection.viewRule !== '@request.auth.id != ""') {
      usersCollection.viewRule = '@request.auth.id != ""';
      schemaUpdated = true;
    }
    
    if (schemaUpdated) {
      await pb.collections.update(usersCollection.id, usersCollection);
      console.log("Updated 'users' fields and API rules with xp, streak, listRule, and viewRule.");
    } else {
      console.log("'users' fields and rules are already configured.");
    }

    // 3. Create or update 'challenges' collection
    console.log("Configuring 'challenges' collection...");
    let challengesCollection;
    try {
      challengesCollection = await pb.collections.getOne('challenges');
      console.log("'challenges' collection already exists.");
    } catch (err) {
      // Create 'challenges' collection
      challengesCollection = await pb.collections.create({
        name: 'challenges',
        type: 'base',
        fields: [
          { name: 'title', type: 'text', required: true },
          { name: 'slug', type: 'text', required: true, options: { pattern: '^[a-z0-9-]+$' } },
          { name: 'category', type: 'text', required: true },
          { name: 'difficulty', type: 'text', required: true },
          { name: 'format', type: 'text', required: true },
          { name: 'prompt_md', type: 'text', required: true },
          { name: 'model_answer_md', type: 'text', required: true },
          { name: 'rubric', type: 'json', required: true },
          { name: 'hints', type: 'json', required: false },
          { name: 'time_limit_sec', type: 'number', required: true, options: { min: 0 } },
          { name: 'xp_reward', type: 'number', required: true, options: { min: 0 } },
          { name: 'order', type: 'number', required: true },
          { name: 'is_published', type: 'bool', required: false }
        ],
        listRule: "",
        viewRule: "",
        createRule: null,
        updateRule: null,
        deleteRule: null
      });
      console.log("Created 'challenges' collection.");
    }

    // 4. Create or update 'submissions' collection
    console.log("Configuring 'submissions' collection...");
    let submissionsCollection;
    try {
      submissionsCollection = await pb.collections.getOne('submissions');
      console.log("'submissions' collection already exists.");
    } catch (err) {
      // Create 'submissions' collection
      submissionsCollection = await pb.collections.create({
        name: 'submissions',
        type: 'base',
        fields: [
          {
            name: 'user',
            type: 'relation',
            required: true,
            collectionId: usersCollection.id,
            cascadeDelete: true,
            maxSelect: 1
          },
          {
            name: 'challenge',
            type: 'relation',
            required: true,
            collectionId: challengesCollection.id,
            cascadeDelete: true,
            maxSelect: 1
          },
          { name: 'answer_md', type: 'text', required: true },
          { name: 'scoring_method', type: 'text', required: true },
          { name: 'score', type: 'number', required: true, options: { min: 0 } },
          { name: 'max_score', type: 'number', required: true, options: { min: 0 } },
          { name: 'feedback', type: 'json', required: true }
        ],
        listRule: "@request.auth.id = user.id",
        viewRule: "@request.auth.id = user.id",
        createRule: "@request.auth.id != ''",
        updateRule: "@request.auth.id = user.id",
        deleteRule: "@request.auth.id = user.id"
      });
      console.log("Created 'submissions' collection.");
    }

    // 5. Create test user account if it doesn't exist
    console.log("Checking test user account...");
    const testEmail = 'test@twscorecard.io';
    const testPassword = 'TW$corecard2026!';
    try {
      const existingUser = await pb.collection('users').getFirstListItem(`email="${testEmail}"`);
      console.log(`Test user already exists (ID: ${existingUser.id}).`);
    } catch (err) {
      // Create user
      const newUser = await pb.collection('users').create({
        email: testEmail,
        emailVisibility: true,
        password: testPassword,
        passwordConfirm: testPassword,
        name: 'Test Writer',
        xp: 0,
        streak: 0
      });
      console.log(`Created test user: ${testEmail} / ${testPassword} (ID: ${newUser.id})`);
    }

    console.log("DB setup completed successfully!");
  } catch (error) {
    console.error("DB setup failed:", error);
  }
}

run();
