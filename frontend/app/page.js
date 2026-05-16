'use client';
import Link from 'next/link';
import Navbar from './components/Navbar';
import { Code, BookOpen, CheckCircle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section style={{
          padding: '6rem 0',
          textAlign: 'center',
          borderBottom: '1px solid var(--border)',
          background: 'radial-gradient(circle at center, var(--bg-secondary) 0%, var(--bg-primary) 100%)'
        }}>
          <div className="container">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              style={{
                fontSize: '3.5rem',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '1.5rem',
                letterSpacing: '-0.02em'
              }}
            >
              Write great docs,<br />
              <span style={{ color: 'var(--accent)' }}>one challenge at a time.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              style={{
                fontSize: '1.25rem',
                color: 'var(--text-secondary)',
                maxWidth: '600px',
                margin: '0 auto 2.5rem',
                lineHeight: 1.6
              }}
            >
              The first practice platform for technical writers. Sharpen your skills with real-world scenarios, get instant AI feedback, and build your portfolio.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'center'
              }}
            >
              <Link href="/challenges" className="btn-primary" style={{ fontSize: '1.125rem' }}>
                Start Practicing
              </Link>
              <Link href="#features" className="btn-secondary" style={{ fontSize: '1.125rem' }}>
                How it works
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" style={{ padding: '5rem 0' }}>
          <div className="container">
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem'
            }}>
              
              <FeatureCard 
                icon={<Code size={24} color="var(--accent)" />}
                title="Real-World Scenarios"
                description="Document APIs, rewrite error messages, and structure complex guides based on actual Big Tech requirements."
              />
              
              <FeatureCard 
                icon={<Zap size={24} color="var(--xp)" />}
                title="Instant AI Feedback"
                description="Get your writing scored instantly by our local LLM evaluator based on industry-standard style guides."
              />
              
              <FeatureCard 
                icon={<BookOpen size={24} color="var(--easy)" />}
                title="Learn by Doing"
                description="Stop reading about technical writing and start practicing. Compare your solutions with expert model answers."
              />
              
              <FeatureCard 
                icon={<CheckCircle size={24} color="#a78bfa" />}
                title="Build Your Portfolio"
                description="Track your progress, earn badges, and prove your skills to employers with a verified history of completed challenges."
              />

            </div>
          </div>
        </section>
      </main>
    </>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <motion.div 
      whileHover={{ y: -4, borderColor: 'var(--border-hover)' }}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: '1rem',
        padding: '2rem',
        cursor: 'default'
      }}
    >
      <div style={{
        background: 'var(--bg-elevated)',
        width: '3rem',
        height: '3rem',
        borderRadius: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.5rem'
      }}>
        {icon}
      </div>
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: 600,
        marginBottom: '0.75rem',
        color: 'var(--text-primary)'
      }}>
        {title}
      </h3>
      <p style={{
        color: 'var(--text-secondary)',
        lineHeight: 1.6
      }}>
        {description}
      </p>
    </motion.div>
  );
}
