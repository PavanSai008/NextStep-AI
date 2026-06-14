import { useEffect, useState } from 'react';

const STEPS = [
  'Analyzing your responses...',
  'Matching your profile to career paths...',
  'Building your personalized roadmap...',
  'Adding future switch paths...',
  'Almost ready!'
];

export default function LoadingScreen() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s < STEPS.length - 1 ? s + 1 : s));
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="fixed inset-0 bg-night z-50 flex flex-col items-center justify-center">
      {/* Animated rings */}
      <div className="relative w-40 h-40 flex items-center justify-center mb-10">
        <div
          className="orbit-ring"
          style={{ width: 160, height: 160, animationDuration: '8s' }}
        />
        <div
          className="orbit-ring"
          style={{ width: 120, height: 120, animationDuration: '5s', animationDirection: 'reverse', borderColor: 'rgba(0,212,255,0.15)' }}
        />
        <div
          className="orbit-ring"
          style={{ width: 80, height: 80, animationDuration: '12s', borderColor: 'rgba(16,185,129,0.15)' }}
        />
        {/* Core pulse */}
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 loading-pulse flex items-center justify-center text-2xl">
          🧭
        </div>
      </div>

      <p className="font-display text-2xl font-bold text-white mb-3">Mapping Your Future</p>
      <p className="text-slate-400 text-sm font-body mb-8 h-5 transition-all">
        {STEPS[step]}
      </p>

      {/* Step dots */}
      <div className="flex gap-2">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className="h-1.5 rounded-full transition-all duration-500"
            style={{
              width: i === step ? 24 : 6,
              background: i <= step ? 'linear-gradient(to right, #7d4fff, #00d4ff)' : 'rgba(255,255,255,0.1)'
            }}
          />
        ))}
      </div>
    </div>
  );
}
