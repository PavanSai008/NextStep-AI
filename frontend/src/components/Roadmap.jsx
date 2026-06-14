const PHASE_CLASSES = {
  violet: 'phase-violet',
  blue: 'phase-blue',
  cyan: 'phase-cyan',
  green: 'phase-green',
  gold: 'phase-gold'
};

const PHASE_DOT_COLORS = {
  violet: '#7d4fff',
  blue: '#5b6af7',
  cyan: '#00d4ff',
  green: '#10b981',
  gold: '#fbbf24'
};

function PhaseCard({ phase, switchPaths }) {
  const colorKey = phase.colorKey || 'violet';
  const phaseClass = PHASE_CLASSES[colorKey] || PHASE_CLASSES.violet;
  const dotColor = PHASE_DOT_COLORS[colorKey] || '#7d4fff';

  // Switch paths that branch FROM this phase
  const branches = (switchPaths || []).filter((sp) => sp.fromPhase === phase.phase);

  return (
    <div className="relative">
      {/* Phase card */}
      <div className={`glass-card p-5 w-full ${phaseClass}`} style={{ borderColor: `${dotColor}30` }}>
        {/* Header row */}
        <div className="flex items-start gap-4 mb-4">
          {/* Phase number badge */}
          <div
            className="w-10 h-10 min-w-10 rounded-full flex items-center justify-center text-sm font-bold font-display shrink-0"
            style={{ background: `${dotColor}25`, color: dotColor, border: `1.5px solid ${dotColor}` }}
          >
            {phase.phase}
          </div>

          <div className="flex-1">
            <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
              <h3 className="font-display font-bold text-white text-lg leading-tight">{phase.title}</h3>
              <span
                className="text-xs font-semibold px-2.5 py-1 rounded-full"
                style={{ background: `${dotColor}15`, color: dotColor, border: `1px solid ${dotColor}40` }}
              >
                {phase.duration}
              </span>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {phase.skills.map((skill) => (
                <span key={skill} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Milestone */}
        <div
          className="flex items-start gap-2.5 p-3 rounded-xl mb-3"
          style={{ background: `${dotColor}10`, border: `1px solid ${dotColor}20` }}
        >
          <span className="text-base mt-0.5">🎯</span>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">Milestone</p>
            <p className="text-sm text-slate-200">{phase.milestone}</p>
          </div>
        </div>

        {/* Resources */}
        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Resources</p>
          <div className="flex flex-wrap gap-1.5">
            {phase.resources.map((r) => (
              <span
                key={r}
                className="text-xs px-2 py-0.5 rounded-md text-slate-300"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                {r}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Switch path branches */}
      {branches.length > 0 && (
        <div className="mt-3 ml-10 space-y-2">
          {branches.map((sp) => (
            <SwitchPathBranch key={sp.role} switchPath={sp} />
          ))}
        </div>
      )}
    </div>
  );
}

function SwitchPathBranch({ switchPath }) {
  return (
    <div className="flex items-start gap-3">
      {/* Horizontal branch line */}
      <div className="flex flex-col items-center mt-4">
        <div className="h-px w-8 bg-gradient-to-r from-red-400/60 to-transparent" />
      </div>

      {/* Switch card */}
      <div
        className="flex-1 rounded-xl p-3 border"
        style={{
          background: 'rgba(248, 113, 113, 0.06)',
          borderColor: 'rgba(248, 113, 113, 0.25)'
        }}
      >
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-base">{switchPath.emoji}</span>
          <span className="text-sm font-bold text-red-300">Switch → {switchPath.role}</span>
        </div>
        <p className="text-xs text-slate-400 mb-2">{switchPath.description}</p>
        <div className="flex flex-wrap gap-1">
          {switchPath.additionalSkills.map((s) => (
            <span
              key={s}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.25)', color: '#fca5a5' }}
            >
              + {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhaseConnector({ colorKey }) {
  const dotColor = PHASE_DOT_COLORS[colorKey] || '#7d4fff';
  return (
    <div
      className="phase-connector"
      style={{ background: `linear-gradient(to bottom, ${dotColor}80, transparent)` }}
    >
      <style>{`
        .dynamic-connector::after {
          border-color: ${dotColor} !important;
        }
      `}</style>
    </div>
  );
}

export default function Roadmap({ roadmap, switchPaths }) {
  if (!roadmap || roadmap.length === 0) return null;

  return (
    <div className="relative max-w-3xl mx-auto">
      {/* Legend */}
      <div className="flex items-center gap-6 mb-6 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-violet-500" />
          <span>Main Path</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <span>Career Switch Option</span>
        </div>
      </div>

      {roadmap.map((phase, index) => (
        <div key={phase.phase}>
          <PhaseCard phase={phase} switchPaths={switchPaths} />
          {index < roadmap.length - 1 && (
            <PhaseConnector colorKey={roadmap[index + 1]?.colorKey || 'violet'} />
          )}
        </div>
      ))}

      {/* Finish node */}
      <div
        className="mt-6 flex items-center justify-center gap-3 p-4 rounded-2xl border"
        style={{ background: 'rgba(251,191,36,0.06)', borderColor: 'rgba(251,191,36,0.3)' }}
      >
        <span className="text-2xl">🏆</span>
        <div>
          <p className="font-display font-bold text-amber-300 text-lg">Goal Unlocked</p>
          <p className="text-sm text-slate-400">You're job-ready. Start applying!</p>
        </div>
      </div>
    </div>
  );
}
