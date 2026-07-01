import { Link } from "react-router-dom";
import Icon from "../Icon";

export default function CallToAction() {
  return (
    <section id="cta" className="pf-cta">
      <div className="cta-grid-bg" />
      <div className="cta-glow" />
      <h2>
        The best CS careers
        <br />
        <span className="hero-gradient-text">start with one step</span>
      </h2>
      <p className="cta-desc">
        Join 47,000+ students already building their path. Sign up free — no credit card, no
        commitment.
      </p>
      <div className="cta-actions">
        <Link to="/quiz" className="btn-hero-primary">
          Start forging your path
          <Icon icon="lucide:arrow-right" size={18} color="#fff" />
        </Link>
        <button type="button" className="btn-hero-secondary">
          Talk to a mentor
        </button>
      </div>
      <div className="cta-note">
        Free forever plan available · No credit card required · Cancel anytime
      </div>
    </section>
  );
}
