import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { getQuestions, analyzeCareer } from '../services/api';
import LoadingScreen from '../components/LoadingScreen';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

export default function Quiz() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState('');
  const [animKey, setAnimKey] = useState(0);

  // Fetch questions on mount
  useEffect(() => {
    getQuestions()
      .then((res) => {
        setQuestions(res.data.questions);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load questions. Make sure the backend is running.');
        setLoading(false);
      });
  }, []);

  const q = questions[current];
  const selectedOption = answers[q?.id];
  const progress = ((current) / (questions.length || 10)) * 100;
  const isLast = current === questions.length - 1;

  const goTo = (index) => {
    setAnimKey((k) => k + 1);
    setCurrent(index);
  };

  const handleSelect = (optionId) => {
    setAnswers((prev) => ({ ...prev, [q.id]: optionId }));
  };

  const handleNext = () => {
    if (!selectedOption) return;
    if (isLast) handleSubmit();
    else goTo(current + 1);
  };

  const handlePrev = () => {
    if (current > 0) goTo(current - 1);
  };

  // Keyboard shortcuts: 1-4 or A-D to select, Enter/→ to advance
  const handleKeyDown = useCallback(
    (e) => {
      if (!q) return;
      const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, a: 0, b: 1, c: 2, d: 3 };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined && q.options[idx]) {
        handleSelect(q.options[idx].id);
      }
      if (e.key === 'Enter' || e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    },
    [q, selectedOption, current]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const handleSubmit = async () => {
    const payload = Object.entries(answers).map(([questionId, selectedOption]) => ({
      questionId: Number(questionId),
      selectedOption
    }));

    setAnalyzing(true);
    setError('');

    try {
      const res = await analyzeCareer(payload);
      navigate('/results', { state: { careerData: res.data.data } });
    } catch (err) {
      setAnalyzing(false);
      setError(err.response?.data?.error || 'Something went wrong. Please try again.');
    }
  };

  if (analyzing) return <LoadingScreen />;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-400 text-sm">Loading questions...</div>
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="glass-card p-8 max-w-md text-center">
          <div className="text-4xl mb-4">⚠️</div>
          <p className="text-red-400 font-semibold mb-2">Connection Error</p>
          <p className="text-slate-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12 px-6 flex flex-col">
      {/* Ambient glow */}
      <div
        className="fixed top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full blur-3xl opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #7d4fff, transparent)' }}
      />

      <div className="relative z-10 max-w-2xl mx-auto w-full flex-1 flex flex-col">
        {/* Progress header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="font-display font-bold text-white text-sm">
              Question{' '}
              <span className="gradient-text text-xl font-extrabold">{current + 1}</span>
              <span className="text-slate-600"> / {questions.length}</span>
            </span>
            <span className="text-xs text-slate-500 font-semibold">{Math.round(progress)}% done</span>
          </div>

          {/* Progress track */}
          <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div className="progress-bar" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Question card */}
        <div key={animKey} className="glass-card p-7 mb-6 fade-up flex-1">
          {/* Question counter badge */}
          <div className="flex items-center gap-2 mb-6">
            <div
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: 'rgba(125,79,255,0.15)', color: '#a78bfa', border: '1px solid rgba(125,79,255,0.3)' }}
            >
              Q{current + 1}
            </div>
            <div className="text-xs text-slate-600">Press 1–4 or A–D to select quickly</div>
          </div>

          {/* Question text */}
          <h2 className="font-display font-bold text-2xl text-white leading-snug mb-7">
            {q?.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {q?.options.map((option, i) => (
              <button
                key={option.id}
                className={`option-btn ${selectedOption === option.id ? 'selected' : ''}`}
                onClick={() => handleSelect(option.id)}
                type="button"
              >
                {/* Label badge */}
                <span
                  className="text-xs font-bold w-6 h-6 min-w-6 rounded-md flex items-center justify-center shrink-0"
                  style={{
                    background: selectedOption === option.id ? '#7d4fff' : 'rgba(255,255,255,0.06)',
                    color: selectedOption === option.id ? 'white' : '#64748b',
                    border: `1px solid ${selectedOption === option.id ? '#7d4fff' : 'rgba(255,255,255,0.1)'}`
                  }}
                >
                  {OPTION_LABELS[i]}
                </span>

                {/* Radio dot */}
                <div className="radio-ring">
                  {selectedOption === option.id && <div className="radio-dot" />}
                </div>

                {/* Text */}
                <span className="flex-1">{option.text}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={handlePrev}
            disabled={current === 0}
            className="px-5 py-3 rounded-xl font-semibold text-sm transition-all"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: current === 0 ? '#334155' : '#94a3b8',
              cursor: current === 0 ? 'not-allowed' : 'pointer'
            }}
            type="button"
          >
            ← Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!selectedOption}
            className="flex-1 py-3 rounded-xl font-display font-bold text-sm transition-all duration-300"
            style={{
              background: selectedOption
                ? 'linear-gradient(135deg, #7d4fff, #00d4ff)'
                : 'rgba(255,255,255,0.05)',
              color: selectedOption ? 'white' : '#334155',
              cursor: selectedOption ? 'pointer' : 'not-allowed',
              boxShadow: selectedOption ? '0 0 20px rgba(125,79,255,0.3)' : 'none',
              border: '1px solid transparent',
              transform: selectedOption ? 'scale(1)' : 'scale(0.98)'
            }}
            type="button"
          >
            {isLast ? '🚀 Analyze My Career Path' : 'Next →'}
          </button>
        </div>

        {/* Answer tracker dots */}
        <div className="mt-5 flex justify-center gap-1 flex-wrap">
          {questions.map((q, i) => (
            <button
              key={q.id}
              onClick={() => goTo(i)}
              className="w-2 h-2 rounded-full transition-all duration-200"
              type="button"
              title={`Question ${i + 1}`}
              style={{
                background: answers[q.id]
                  ? 'linear-gradient(135deg, #7d4fff, #00d4ff)'
                  : i === current
                  ? 'rgba(125,79,255,0.5)'
                  : 'rgba(255,255,255,0.1)',
                width: i === current ? 24 : 8,
                cursor: 'pointer'
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
