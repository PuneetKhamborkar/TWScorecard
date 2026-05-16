import { NextResponse } from 'next/server';
import { evaluateWithOllama } from '../../lib/ollama';

export async function POST(request) {
  try {
    const body = await request.json();
    const { prompt, answer, rubric } = body;

    if (!prompt || !answer || !rubric) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Call local Ollama
    const evaluation = await evaluateWithOllama(prompt, answer, rubric);

    return NextResponse.json(evaluation);

  } catch (error) {
    console.error("Scoring error:", error);
    return NextResponse.json(
      { error: error.message || 'Failed to score answer' }, 
      { status: 500 }
    );
  }
}
