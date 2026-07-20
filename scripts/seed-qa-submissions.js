const PocketBase = require('pocketbase/cjs');
const pb = new PocketBase('http://127.0.0.1:8090');

async function seedQA() {
  try {
    let qaUser;
    try {
      // Try to login directly
      await pb.collection('users').authWithPassword('qa@twscorecard.io', 'password1234');
      qaUser = pb.authStore.model;
      console.log('Authenticated as existing QA user:', qaUser.id);
    } catch (e) {
      try {
        // If login fails, create the user
        qaUser = await pb.collection('users').create({
          email: 'qa@twscorecard.io',
          password: 'password1234',
          passwordConfirm: 'password1234',
          name: 'QA Tester',
          xp: 0
        });
        await pb.collection('users').authWithPassword('qa@twscorecard.io', 'password1234');
        console.log('Created and authenticated QA user:', qaUser.id);
      } catch (err) {
        console.error('Error creating QA user. Please check PocketBase rules.', err.message);
        return;
      }
    }

    const challenges = await pb.collection('challenges').getList(1, 10, {
      sort: 'order'
    });

    console.log(`Found ${challenges.items.length} challenges to seed submissions for.`);

    for (const challenge of challenges.items) {
      let maxScore = 0;
      let feedback = [];

      if (Array.isArray(challenge.rubric)) {
        for (const r of challenge.rubric) {
          const pts = r.points || 0;
          maxScore += pts;
          feedback.push({
            criterion: r.criterion,
            points_earned: pts,
            comment: "Perfect! You nailed this requirement."
          });
        }
      }

      const existingSub = await pb.collection('submissions').getList(1, 1, {
        filter: `user="${qaUser.id}" && challenge="${challenge.id}"`
      });

      if (existingSub.totalItems === 0) {
        await pb.collection('submissions').create({
          user: qaUser.id,
          challenge: challenge.id,
          answer_md: challenge.model_answer_md,
          scoring_method: 'ai_precomputed',
          score: maxScore,
          max_score: maxScore,
          feedback: feedback
        });
        console.log(`Created perfect submission for challenge: ${challenge.title}`);
      } else {
        console.log(`Submission already exists for challenge: ${challenge.title}`);
      }
    }

    console.log('✅ QA Submissions seeding complete!');

  } catch (err) {
    console.error('Failed to seed QA submissions:', err);
  }
}

seedQA();
