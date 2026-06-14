import { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import Roadmap from '../components/Roadmap';

// Animated circular match score
function MatchScoreRing({ score }) {
  const r = 46;
  const circ = 2 * Math.PI * r;
  const filled = (score / 100) * circ;

  return (
    <div className="relative w-28 h-28 flex items-center justify-center">
      <svg className="absolute inset-0 -rotate-90" width="112" height="112" viewBox="0 0 112 112">
        {/* Track */}
        <circle cx="56" cy="56" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
        {/* Progress */}
        <circle
          cx="56"
          cy="56"
          r={r}
          fill="none"
          stroke="url(#scoreGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${filled} ${circ - filled}`}
          style={{ transition: 'stroke-dasharray 1s ease' }}
        />
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7d4fff" />
            <stop offset="100%" stopColor="#00d4ff" />
          </linearGradient>
        </defs>
      </svg>
      <div className="text-center">
        <p className="font-display font-extrabold text-2xl gradient-text">{score}%</p>
        <p className="text-slate-500 text-xs">match</p>
      </div>
    </div>
  );
}

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const careerData = location.state?.careerData;

  // Redirect if no data
  useEffect(() => {
    if (!careerData) navigate('/');
  }, [careerData, navigate]);

  if (!careerData) return null;

  const {
    careerRole,
    tagline,
    matchScore,
    emoji,
    whyThisFits,
    personalityType,
    traits = [],
    roadmap = [],
    switchPaths = [],
    topCompanies = [],
    salaryRange,
    certifications = []
  } = careerData;

  return (
    <div className="relative min-h-screen pt-20 pb-16 px-6">
      {/* Ambient background */}
      <div
        className="fixed top-20 right-0 w-96 h-96 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7d4fff, transparent)' }}
      />
      <div
        className="fixed bottom-20 left-0 w-96 h-96 rounded-full blur-3xl opacity-6 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00d4ff, transparent)' }}
      />

      <div className="relative z-10 max-w-3xl mx-auto">

        {/* Career Role Hero */}
        <div className="glass-card p-7 mb-6 fade-up">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {/* Emoji + role */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-5xl">{emoji}</span>
                <div>
                  <p className="text-slate-400 text-xs uppercase tracking-widest font-semibold mb-0.5">Your Career Match</p>
                  <h1 className="font-display font-extrabold text-3xl text-white leading-tight">{careerRole}</h1>
                </div>
              </div>
              <p className="text-slate-400 text-sm mt-1">{tagline}</p>

              {/* Traits */}
              <div className="flex flex-wrap gap-2 mt-4">
                {traits.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1 rounded-full font-semibold"
                    style={{ background: 'rgba(125,79,255,0.12)', border: '1px solid rgba(125,79,255,0.3)', color: '#c4b5fd' }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Match score */}
            <div className="flex flex-col items-center gap-2 shrink-0">
              <MatchScoreRing score={matchScore || 85} />
              {personalityType && (
                <span
                  className="text-xs font-bold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(0,212,255,0.1)', color: '#67e8f9', border: '1px solid rgba(0,212,255,0.25)' }}
                >
                  {personalityType}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Why This Fits */}
        <div className="glass-card p-6 mb-6 fade-up stagger-1">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-lg">💡</span>
            <h2 className="font-display font-bold text-white text-lg">Why This Fits You</h2>
          </div>
          <p className="text-slate-300 leading-relaxed text-sm">{whyThisFits}</p>
        </div>

        {/* Salary + Companies inline */}
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {/* Salary */}
          <div className="glass-card p-5 fade-up stagger-2">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-1.5">💰 Salary Range</p>
            <p className="font-display font-bold text-xl text-white">{salaryRange}</p>
            <p className="text-xs text-slate-600 mt-1">India market (fresher–5yr)</p>
          </div>

          {/* Companies */}
          <div className="glass-card p-5 fade-up stagger-3">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2.5">🏢 Top Hiring Companies</p>
            <div className="flex flex-wrap gap-1.5">
              {topCompanies.map((c) => (
                <span
                  key={c}
                  className="text-xs px-2.5 py-1 rounded-lg font-semibold"
                  style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)', color: '#6ee7b7' }}
                >
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="glass-card p-5 mb-8 fade-up stagger-4">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2.5">🎓 Recommended Certifications</p>
            <div className="flex flex-wrap gap-2">
              {certifications.map((c) => (
                <span
                  key={c}
                  className="text-xs px-3 py-1.5 rounded-lg"
                  style={{ background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.25)', color: '#fde68a' }}
                >
                  📜 {c}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Roadmap Section */}
        <div className="mb-4">
          <div className="text-center mb-8">
            <div
              className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest mb-4"
              style={{ background: 'rgba(125,79,255,0.15)', color: '#a78bfa', border: '1px solid rgba(125,79,255,0.3)' }}
            >
              YOUR 24-MONTH ROADMAP
            </div>
            <h2 className="font-display font-extrabold text-3xl text-white mb-2">Step-by-Step Path</h2>
            <p className="text-slate-500 text-sm max-w-lg mx-auto">
              Follow these phases in order. Career switch nodes (in red) show where you can pivot if your interests change.
            </p>
          </div>

          <Roadmap roadmap={roadmap} switchPaths={switchPaths} />
        </div>

        {/* Switch Paths Summary Grid */}
        {switchPaths.length > 0 && (
          <div className="mt-10">
            <h2 className="font-display font-bold text-xl text-white mb-4 text-center">
              🔀 Future Career Switches
            </h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {switchPaths.map((sp) => (
                <div
                  key={sp.role}
                  className="rounded-xl p-4 border"
                  style={{ background: 'rgba(248,113,113,0.06)', borderColor: 'rgba(248,113,113,0.2)' }}
                >
                  <div className="text-2xl mb-2">{sp.emoji}</div>
                  <p className="font-display font-bold text-red-300 text-sm mb-1">{sp.role}</p>
                  <p className="text-slate-500 text-xs mb-3">{sp.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {sp.additionalSkills.slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="text-xs px-1.5 py-0.5 rounded"
                        style={{ background: 'rgba(248,113,113,0.08)', color: '#fca5a5', border: '1px solid rgba(248,113,113,0.2)' }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/quiz"
            className="px-7 py-3.5 rounded-xl font-display font-bold text-sm transition-all hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8' }}
          >
            ← Retake the Quiz
          </Link>
          <button
            onClick={() => window.print()}
            className="px-7 py-3.5 rounded-xl font-display font-bold text-sm transition-all hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #7d4fff, #00d4ff)',
              color: 'white',
              boxShadow: '0 0 20px rgba(125,79,255,0.3)'
            }}
            type="button"
          >
            🖨️ Save / Print Roadmap
          </button>
        </div>
      </div>
    </div>
  );
}
