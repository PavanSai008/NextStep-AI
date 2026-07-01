import Icon from "../Icon";

const STEPS = [
  {
    num: "01",
    title: "Tell us your goals",
    description:
      "Answer a short onboarding quiz about your interests, experience, and dream role. Takes under 3 minutes.",
  },
  {
    num: "02",
    title: "Get your roadmap",
    description:
      "Our AI builds a tailored week-by-week plan with curated resources, projects, and milestones just for you.",
  },
  {
    num: "03",
    title: "Learn and build",
    description:
      "Follow your path, complete challenges, build real projects, and track your growth in real time.",
  },
  {
    num: "04",
    title: "Land the offer",
    description:
      "Apply with confidence, nail interviews with our prep tools, and accept the offer you've been working toward.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="pf-how-it-works">
      <div className="inner">
        <div style={{ textAlign: "center" }}>
          <div className="section-label" style={{ justifyContent: "center" }}>
            <Icon icon="lucide:map" size={14} />
            How it works
          </div>
          <h2
            className="section-title"
            style={{ maxWidth: "100%", textAlign: "center", margin: "0 auto 16px" }}
          >
            Four steps to career clarity
          </h2>
          <p
            className="section-sub"
            style={{ maxWidth: 480, textAlign: "center", margin: "0 auto", marginBottom: 0 }}
          >
            No fluff, no confusion — just a clear path from where you are to where you want to be.
          </p>
        </div>

        <div className="steps-grid">
          {STEPS.map((step) => (
            <div key={step.num} className="step">
              <div className="step-num">{step.num}</div>
              <h4>{step.title}</h4>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
