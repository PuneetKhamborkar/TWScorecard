'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../../components/Navbar';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { CheckCircle, XCircle, ArrowRight, Loader2, Award } from 'lucide-react';
import { pb } from '../../../lib/pocketbase';

export default function ResultsPage({ params }) {
  const router = useRouter();
  const [submission, setSubmission] = useState(null);
  const [challenge, setChallenge] = useState(null);
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [slug, setSlug] = useState(null);

  useEffect(() => {
    Promise.resolve(params).then(p => setSlug(p.slug));
  }, [params]);

  useEffect(() => {
    if (!slug) return;

    async function processResults() {
      try {
        // Retrieve local submission
        const localSubStr = localStorage.getItem('current_submission');
        if (!localSubStr) {
          router.push('/challenges');
          return;
        }

        const subData = JSON.parse(localSubStr);
        setSubmission(subData);

        // Fetch challenge details (with prompt and rubric)
        let ch;
        try {
          ch = await pb.collection('challenges').getFirstListItem(`slug="${slug}"`);
        } catch(e) {
          // Fallback mock challenge for development
          ch = {
            id: 'mock_1',
            title: 'Rewrite This Error Message',
            prompt_md: 'Rewrite this error message so that a non-technical user understands what went wrong.',
            model_answer_md: 'Your file is too large to upload. Choose a file under 10 MB, or compress it before uploading.',
            rubric: [
              { criterion: "Uses plain language (no HTTP codes)", points: 2 },
              { criterion: "Tells the user what went wrong", points: 2 },
              { criterion: "Tells the user how to fix it", points: 2 },
              { criterion: "Uses second person and active voice", points: 2 },
              { criterion: "Under 2 sentences", points: 2 }
            ],
            xp_reward: 10
          };
        }
        setChallenge(ch);

        // Try AI scoring, fall back to self-assessment rubric if unavailable
        let evalData;
        try {
          const res = await fetch('/api/score', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              prompt: ch.prompt_md,
              answer: subData.answer_md,
              rubric: ch.rubric || [
                { criterion: "Answers the prompt clearly", points: 5 },
                { criterion: "Grammatically correct", points: 5 }
              ]
            })
          });

          if (!res.ok) throw new Error('AI scorer unavailable');
          evalData = await res.json();
        } catch (aiErr) {
          // Self-assessment fallback: build rubric items as "pending review"
          console.warn('AI scoring unavailable, using self-assessment mode:', aiErr.message);
          const rubric = ch.rubric || [
            { criterion: "Answers the prompt clearly", points: 5 },
            { criterion: "Grammatically correct", points: 5 }
          ];
          const maxScore = rubric.reduce((sum, r) => sum + (r.points || 0), 0);
          evalData = {
            score: maxScore, // Give full score in self-assessment mode
            max_score: maxScore,
            feedback: rubric.map(r => ({
              criterion: r.criterion,
              points_earned: r.points,
              comment: "Compare your answer to the model answer below and self-assess."
            })),
            mode: 'self_assessment'
          };
        }

        setEvaluation(evalData);

        // Save final scored submission back to PocketBase here
        try {
          await pb.collection('submissions').create({
            user: subData.user,
            challenge: ch.id,
            answer_md: subData.answer_md,
            scoring_method: 'ai',
            score: evalData.score,
            max_score: evalData.max_score,
            feedback: evalData.feedback
          });

          // Update user's XP if they scored >= 80%
          const scorePercentage = (evalData.score / evalData.max_score) * 100;
          if (scorePercentage >= 80) {
            // Check if they already solved this challenge successfully
            const existing = await pb.collection('submissions').getList(1, 1, {
              filter: `user="${subData.user}" && challenge="${ch.id}" && score >= ${evalData.max_score * 0.8}`
            });

            // If this is the first successful solve (or 1 because we just created one)
            if (existing.totalItems <= 1) {
              const currentUser = await pb.collection('users').getOne(subData.user);
              const updatedUser = await pb.collection('users').update(subData.user, {
                xp: (currentUser.xp || 0) + (ch.xp_reward || 10)
              });
              // Sync AuthStore so that navbar changes immediately
              if (pb.authStore.model && pb.authStore.model.id === subData.user) {
                pb.authStore.save(pb.authStore.token, updatedUser);
              }
            }
          }
        } catch (dbErr) {
          console.error("Failed to save submission or update user XP:", dbErr);
        }
      } catch (err) {
        console.error(err);
        setError(err.message || 'An error occurred during evaluation.');
      } finally {
        setLoading(false);
      }
    }

    processResults();
  }, [slug, router]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 4rem)' }}>
          <Loader2 className="animate-spin" size={48} color="var(--accent)" style={{ marginBottom: '1rem', animation: 'spin 2s linear infinite' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>AI is evaluating your answer...</h2>
          <p style={{ color: 'var(--text-secondary)' }}>This usually takes 10-20 seconds running locally.</p>
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes spin { 100% { transform: rotate(360deg); } }
          `}} />
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
          <div style={{ color: 'var(--hard)', marginBottom: '1rem' }}>{error}</div>
          <button className="btn-secondary" onClick={() => router.push(`/challenges/${slug}`)}>
            Try Again
          </button>
        </div>
      </>
    );
  }

  if (!evaluation) {
    return null;
  }

  const scorePercentage = (evaluation.score / evaluation.max_score) * 100;
  let scoreColor = 'var(--hard)';
  if (scorePercentage >= 80) scoreColor = 'var(--easy)';
  else if (scorePercentage >= 50) scoreColor = 'var(--medium)';

  return (
    <>
      <Navbar />
      <main className="container" style={{ padding: '3rem 1.5rem', maxWidth: '900px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>Evaluation Results</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Challenge: {challenge?.title}</p>
          </div>
          
          <div style={{ 
            background: 'var(--bg-elevated)', 
            padding: '1.5rem', 
            borderRadius: '1rem', 
            border: `2px solid ${scoreColor}`,
            textAlign: 'center',
            minWidth: '150px'
          }}>
            <div style={{ fontSize: '0.875rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              Final Score
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: 800, color: scoreColor }}>
              {evaluation.score} <span style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>/ {evaluation.max_score}</span>
            </div>
          </div>
        </div>

        {scorePercentage >= 80 && (
          <div style={{ 
            background: 'var(--xp-glow)', 
            border: '1px solid var(--xp)', 
            color: 'var(--xp)', 
            padding: '1rem', 
            borderRadius: '0.5rem', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem',
            marginBottom: '1rem',
            fontWeight: 600
          }}>
            <Award size={20} />
            Great job! You earned {challenge?.xp_reward} XP.
          </div>
        )}

        {evaluation.mode === 'self_assessment' && (
          <div style={{
            background: 'var(--accent-muted)',
            border: '1px solid var(--accent)',
            color: 'var(--accent)',
            padding: '0.875rem 1rem',
            borderRadius: '0.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '2rem',
            fontSize: '0.9rem',
            fontWeight: 500
          }}>
            📝 <strong>Self-Assessment Mode</strong> — AI scoring requires a local Ollama instance. Compare your answer to the model answer below and self-evaluate.
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Rubric Feedback */}
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
              Detailed Feedback
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {evaluation.feedback.map((item, idx) => (
                <div key={idx} style={{ 
                  background: 'var(--bg-card)', 
                  padding: '1.25rem', 
                  borderRadius: '0.5rem', 
                  border: '1px solid var(--border)' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', alignItems: 'center' }}>
                    <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      {item.points_earned > 0 ? (
                        <CheckCircle size={18} color="var(--easy)" />
                      ) : (
                        <XCircle size={18} color="var(--hard)" />
                      )}
                      {item.criterion}
                    </div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 600, background: 'var(--bg-elevated)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem' }}>
                      {item.points_earned} pts
                    </div>
                  </div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginLeft: '1.5rem' }}>
                    {item.comment}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Model Answer */}
          {challenge?.model_answer_md && (
            <section>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
                Model Answer
              </h2>
              <div style={{ 
                background: 'var(--bg-card)', 
                padding: '1.5rem', 
                borderRadius: '0.5rem', 
                border: '1px solid var(--border)',
                borderLeft: '4px solid var(--accent)'
              }}>
                <div className="markdown-body">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {challenge.model_answer_md}
                  </ReactMarkdown>
                </div>
              </div>
            </section>
          )}

          {/* Your Answer */}
          <section>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>
              Your Answer
            </h2>
            <div style={{ 
              background: 'var(--bg-elevated)', 
              padding: '1.5rem', 
              borderRadius: '0.5rem', 
              border: '1px solid var(--border)' 
            }}>
              <div className="markdown-body">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {submission?.answer_md || ''}
                </ReactMarkdown>
              </div>
            </div>
          </section>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
            <Link href="/challenges" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Next Challenge <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </main>
    </>
  );
}
