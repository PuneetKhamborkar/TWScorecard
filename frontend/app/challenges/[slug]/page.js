'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Navbar from '../../components/Navbar';
import Editor from '../../components/Editor';
import Timer from '../../components/Timer';
import { pb } from '../../lib/pocketbase';
import { useAuth } from '../../lib/AuthContext';

export default function ChallengeWorkspace({ params }) {
  const router = useRouter();
  const { user } = useAuth();
  const [challenge, setChallenge] = useState(null);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [timeExpired, setTimeExpired] = useState(false);

  // We need to unwrap params in Next.js 15
  const [slug, setSlug] = useState(null);

  useEffect(() => {
    // In Next 15, params is a promise
    Promise.resolve(params).then(p => setSlug(p.slug));
  }, [params]);

  useEffect(() => {
    if (!slug) return;
    
    async function loadChallenge() {
      try {
        const record = await pb.collection('challenges').getFirstListItem(`slug="${slug}"`);
        setChallenge(record);
      } catch (err) {
        console.error("Error loading challenge:", err);
        // Fallback mock data for development
        setChallenge({
          id: 'mock_1',
          title: 'Rewrite This Error Message',
          prompt_md: `A cloud storage API returns this error when a user tries to upload a file that exceeds the size limit:
\`\`\`
Error 413: Request entity too large. Payload exceeds
maximum allowed content-length. Ref: storage/limits/max-body
\`\`\`
Rewrite this error message so that a non-technical user understands what went wrong.`,
          time_limit_sec: 300,
          xp_reward: 10
        });
      } finally {
        setLoading(false);
      }
    }
    loadChallenge();
  }, [slug]);

  const handleSubmit = async () => {
    if (!user) {
      alert('You must be logged in to submit.');
      router.push('/login');
      return;
    }
    if (!answer.trim()) {
      alert('Answer cannot be empty.');
      return;
    }

    setSubmitting(true);
    try {
      // In Day 4 we will integrate real scoring. 
      // For now, we save the submission and navigate to results.
      const submissionData = {
        user: user.id,
        challenge: challenge.id,
        answer_md: answer,
        scoring_method: 'ai',
        score: 0,
        max_score: 10,
        feedback: {}
      };
      
      // Save locally for the results page to read if backend isn't ready
      localStorage.setItem('current_submission', JSON.stringify(submissionData));
      
      // Push to results page
      router.push(`/challenges/${slug}/results`);
    } catch (err) {
      console.error(err);
      alert('Failed to submit');
      setSubmitting(false);
    }
  };

  const handleTimeExpire = () => {
    setTimeExpired(true);
    alert("Time is up! Submitting your current answer.");
    handleSubmit();
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          Loading workspace...
        </div>
      </>
    );
  }

  if (!challenge) {
    return (
      <>
        <Navbar />
        <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--hard)' }}>
          Challenge not found.
        </div>
      </>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden' }}>
      <Navbar />
      
      {/* Workspace Header */}
      <div style={{
        padding: '1rem 1.5rem',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-secondary)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>{challenge.title}</h1>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Earn {challenge.xp_reward} XP
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {challenge.time_limit_sec > 0 && !timeExpired && (
            <Timer initialSeconds={challenge.time_limit_sec} onExpire={handleTimeExpire} />
          )}
          <button 
            className="btn-primary"
            onClick={handleSubmit}
            disabled={submitting || timeExpired}
          >
            {submitting ? 'Submitting...' : 'Submit Answer'}
          </button>
        </div>
      </div>

      {/* Split Pane Layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        
        {/* Left Pane: Prompt */}
        <div style={{
          flex: '1 1 50%',
          borderRight: '1px solid var(--border)',
          background: 'var(--bg-primary)',
          overflowY: 'auto',
          padding: '2rem'
        }}>
          <h2 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Instructions
          </h2>
          <div className="markdown-body" style={{
            lineHeight: 1.6,
            color: 'var(--text-primary)',
            fontSize: '1rem'
          }}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {challenge.prompt_md}
            </ReactMarkdown>
          </div>
        </div>

        {/* Right Pane: Editor */}
        <div style={{
          flex: '1 1 50%',
          background: 'var(--bg-secondary)',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            padding: '1rem 1.5rem',
            borderBottom: '1px solid var(--border)',
            background: 'var(--bg-elevated)',
            fontSize: '0.875rem',
            fontWeight: 500,
            color: 'var(--text-secondary)',
            display: 'flex',
            justifyContent: 'space-between'
          }}>
            <span>Your Answer (Markdown supported)</span>
            <span>{answer.length} chars</span>
          </div>
          
          <div style={{ flex: 1 }}>
            <Editor 
              value={answer} 
              onChange={(val) => setAnswer(val || '')} 
              height="100%"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
