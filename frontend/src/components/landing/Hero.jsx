import { Link } from "react-router-dom";
import Icon from "../Icon";

const STATS = [
  { number: "47K+", label: "Students guided" },
  { number: "94%", label: "Internship rate" },
  { number: "320+", label: "Company placements" },
  { number: "4.9★", label: "Student satisfaction" },
];

export default function Hero() {
  return (
    <section className="pf-hero">
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />
      <div className="hero-glow-3" />

      <div className="hero-badge">
        <div className="dot" />
        Built for CS students, by engineers at FAANG
      </div>

      <h1>
        Your CS Career,
        <br />
        <span className="hero-gradient-text">Engineered for Success</span>
      </h1>

      <p className="hero-desc">
        PathForge maps your first-year potential to a FAANG-ready career.
        AI-powered guidance, personal roadmaps, and a community that actually
        gets you.
      </p>

      <div className="hero-cta-group">
        <Link to="/quiz" className="btn-hero-primary">
          Start your path — it&apos;s free
          <Icon icon="lucide:arrow-right" size={18} color="#fff" />
        </Link>
        <a href="#how-it-works" className="btn-hero-secondary">
          <Icon icon="lucide:play" size={16} color="var(--secondary-foreground)" />
          See how it works
        </a>
      </div>

      <div className="hero-stats">
        {STATS.map((stat, i) => (
          <div key={stat.label} style={{ display: "contents" }}>
            {i > 0 && <div className="hero-divider" />}
            <div className="hero-stat">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="hero-mockup">
        <img
          src="https://storage.googleapis.com/banani-generated-images/generated-images/1cd3e055-6ea4-453e-84c5-2e3d737c3e7d.jpg"
          alt="PathForge dashboard preview showing personalized roadmaps and progress charts"
        />
        <div className="mockup-glow" />
      </div>
    </section>
  );
}
