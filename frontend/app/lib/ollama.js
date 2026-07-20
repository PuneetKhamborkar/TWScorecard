export async function evaluateWithOllama(prompt, answer, rubric) {
  const ollamaUrl = process.env.OLLAMA_URL || 'http://127.0.0.1:11434';
  const modelName = process.env.OLLAMA_MODEL || 'llama3';

  // Format the rubric for the prompt
  const rubricText = rubric.map(r => `- [${r.points} pts] ${r.criterion}`).join('\n');

  const systemPrompt = `You are an expert technical writing evaluator. 
Your job is to evaluate a user's answer against a specific challenge and rubric.
Be objective and strict but fair.

CHALLENGE PROMPT:
${prompt}

RUBRIC CRITERIA:
${rubricText}

You MUST return your evaluation in ONLY valid JSON format with no markdown wrappers or extra text.
The JSON must follow this exact schema:
{
  "score": <total points earned, number>,
  "max_score": <total possible points, number>,
  "feedback": [
    {
      "criterion": "<the text of the criterion>",
      "points_earned": <number of points earned for this criterion>,
      "comment": "<under 15 words explanation of why points were awarded or deducted>"
    }
  ]
}`;

  try {
    const response = await fetch(`${ollamaUrl}/api/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: modelName,
        system: systemPrompt,
        prompt: `Here is the user's answer:\n\n${answer}\n\nEvaluate it now and return only JSON.`,
        stream: false,
        format: 'json',
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama request failed with status ${response.status}`);
    }

    const data = await response.json();
    return JSON.parse(data.response);
  } catch (error) {
    console.error("Error communicating with Ollama:", error);
    throw new Error("Failed to evaluate answer using AI. Make sure Ollama is running locally.");
  }
}
