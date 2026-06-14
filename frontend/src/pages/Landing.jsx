import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  duration: `${Math.random() * 4 + 2}s`,
  delay: `${Math.random() * 4}s`
}));

const FEATURES = [
  { emoji: '🎯', title: '10 Smart Questions', desc: 'Carefully crafted questions that reveal your real strengths and working style.' },
  { emoji: '🤖', title: 'AI Career Matching', desc: 'Claude AI analyzes your answers and matches you to the best-fit tech role.' },
  { emoji: '🗺️', title: '24-Month Roadmap', desc: 'A clear, phase-by-phase plan from beginner to job-ready with real resources.' },
  { emoji: '🔀', title: 'Switch Path Nodes', desc: 'See where you can pivot to related roles as your interests evolve.' }
];

const STATS = [
  { value: '10+', label: 'Career Paths' },
  { value: '24', label: 'Month Roadmaps' },
  { value: '5', label: 'Phases per Path' },
  { value: '100%', label: 'Free to Use' }
];

const SAMPLE_ROLES = [
  { emoji: '💻', role: 'Full Stack Dev' },
  { emoji: '🧠', role: 'ML Engineer' },
  { emoji: '☁️', role: 'DevOps Engineer' },
  { emoji: '🛡️', role: 'Cyber Security' },
  { emoji: '📱', role: 'Mobile Dev' },
  { emoji: '🎨', role: 'UI/UX Designer' },
  { emoji: '📊', role: 'Data Scientist' },
  { emoji: '⛓️', role: 'Blockchain Dev' }
];

export default function Landing() {
  return (
    <div className="relative">
      {/* Starfield */}
      <div className="starfield">
        {STARS.map((s) => (
          <div
            key={s.id}
            className="star"
            style={{
              left: `${s.x}%`,
              top: `${s.y}%`,
              width: s.size,
              height: s.size,
              '--duration': s.duration,
              '--delay': s.delay
            }}
          />
        ))}
      </div>

      {/* Ambient glow blobs */}
      <div
        className="fixed top-20 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7d4fff, transparent)' }}
      />
      <div
        className="fixed bottom-20 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }}
      />

      {/* Hero Section */}
      <section className="relative z-10 pt-36 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-semibold tracking-wide mb-8 fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse-slow" />
            POWERED BY ANTHROPIC AI
          </div>

          {/* Headline */}
          <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-none mb-6 fade-up stagger-1">
            Find Your
            <br />
            <span className="gradient-text">Tech Career Path</span>
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed fade-up stagger-2">
            Answer 10 questions. Get your personalized career role, a 24-month roadmap, and multiple paths to pivot — all powered by AI.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 fade-up stagger-3">
            <Link
              to="/quiz"
              className="px-8 py-4 rounded-2xl font-display font-bold text-white text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                background: 'linear-gradient(135deg, #7d4fff, #00d4ff)',
                boxShadow: '0 0 30px rgba(125, 79, 255, 0.4)'
              }}
            >
              Start the Quiz →
            </Link>
            <div className="text-slate-500 text-sm">Takes ~3 minutes · Completely free</div>
          </div>
        </div>
      </section>

      {/* Floating role chips */}
      <section className="relative z-10 pb-16 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-center text-xs text-slate-600 uppercase tracking-widest mb-5">Discover paths like</p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {SAMPLE_ROLES.map((r, i) => (
              <div
                key={r.role}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium fade-up"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  borderColor: 'rgba(255,255,255,0.08)',
                  color: '#94a3b8',
                  animationDelay: `${i * 0.05}s`
                }}
              >
                <span>{r.emoji}</span>
                <span>{r.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 py-14 px-6 border-y border-white/5">
        <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div key={stat.label} className={`text-center fade-up stagger-${i + 1}`}>
              <p className="font-display font-extrabold text-4xl gradient-text mb-1">{stat.value}</p>
              <p className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display font-bold text-3xl text-center text-white mb-2">How It Works</h2>
          <p className="text-center text-slate-500 mb-12 text-sm">From quiz to career map in under a minute</p>

          <div className="grid md:grid-cols-2 gap-5">
            {FEATURES.map((f, i) => (
              <div
                key={f.title}
                className={`glass-card p-6 fade-up stagger-${i + 1}`}
              >
                <div className="text-3xl mb-3">{f.emoji}</div>
                <h3 className="font-display font-bold text-white text-lg mb-1.5">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative z-10 py-20 px-6 text-center">
        <div className="max-w-xl mx-auto glass-card p-10">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="font-display font-bold text-3xl text-white mb-3">Ready to find your path?</h2>
          <p className="text-slate-400 text-sm mb-7">No signup required. Just honest answers.</p>
          <Link
            to="/quiz"
            className="inline-block px-8 py-4 rounded-2xl font-display font-bold text-white text-lg transition-all duration-300 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #7d4fff, #00d4ff)' }}
          >
            Let's Go →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 pb-8 text-center text-slate-600 text-xs border-t border-white/5 pt-6">
        Career Compass · Built for first-year CS students · Powered by Anthropic Claude AI
      </footer>
    </div>
  );
}
