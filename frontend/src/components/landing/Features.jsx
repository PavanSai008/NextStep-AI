import Icon from "../Icon";

const FEATURES = [
  {
    featured: true,
    tag: "AI-Powered",
    icon: "lucide:brain-circuit",
    iconBg: "rgba(124, 111, 255, 0.15)",
    iconColor: "var(--primary)",
    title: "Adaptive Career Roadmaps",
    description:
      "Our AI analyzes your skills, interests, and goals to build a hyper-personalized learning path. Dynamically adjusts as you grow, tracking your progress and recommending the next best step — whether it's a project, a certification, or the perfect internship to apply for.",
    checks: ["Personalized to your pace", "Updates in real time", "Backed by industry data"],
  },
  {
    icon: "lucide:bar-chart-3",
    iconBg: "rgba(168, 85, 247, 0.12)",
    iconColor: "var(--accent)",
    title: "Skill Gap Analysis",
    description:
      "Compare your current skills against what top companies actually look for. Get a clear visual breakdown and targeted exercises to close the gaps fast.",
  },
  {
    icon: "lucide:code-2",
    iconBg: "rgba(16, 185, 129, 0.1)",
    iconColor: "var(--success)",
    title: "Interview Prep Engine",
    description:
      "Practice real LeetCode-style problems curated for your target companies. AI mock interviews with instant feedback on your problem-solving approach.",
  },
  {
    icon: "lucide:users",
    iconBg: "rgba(245, 158, 11, 0.1)",
    iconColor: "var(--warning)",
    title: "Mentor Network",
    description:
      "Connect 1-on-1 with verified engineers at Google, Meta, Amazon, and more. Schedule sessions, get resume reviews, and get your foot in the door.",
  },
  {
    icon: "lucide:radar",
    iconBg: "rgba(124, 111, 255, 0.12)",
    iconColor: "var(--primary)",
    title: "Opportunity Radar",
    description:
      "Never miss the right internship. PathForge scans thousands of listings and surfaces the perfect match for your skills and timeline.",
  },
  {
    icon: "lucide:layout-template",
    iconBg: "rgba(168, 85, 247, 0.12)",
    iconColor: "var(--accent)",
    title: "Portfolio Builder",
    description:
      "Generate a stunning developer portfolio in minutes. Showcase your projects, contributions, and learning trajectory to impress recruiters instantly.",
  },
];

export default function Features() {
  return (
    <section id="features" className="pf-features">
      <div className="section-label">
        <Icon icon="lucide:sparkles" size={14} />
        Features
      </div>
      <h2 className="section-title">Everything you need to accelerate your CS journey</h2>
      <p className="section-sub">
        From your very first semester to landing your dream offer — PathForge has you covered at every step.
      </p>

      <div className="features-grid">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className={`feature-card${feature.featured ? " featured" : ""}`}
          >
            {feature.tag && <div className="feature-tag">{feature.tag}</div>}
            <div className="feature-icon" style={{ background: feature.iconBg }}>
              <Icon icon={feature.icon} size={24} color={feature.iconColor} />
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
            {feature.checks && (
              <div className="feature-checks">
                {feature.checks.map((check) => (
                  <div key={check} className="feature-check">
                    <Icon icon="lucide:check-circle" size={14} color="var(--success)" />
                    {check}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
