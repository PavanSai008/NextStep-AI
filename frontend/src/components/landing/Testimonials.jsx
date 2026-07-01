import Icon from "../Icon";

const TESTIMONIALS = [
  {
    text: "I started PathForge as a total beginner in my first semester. Within 8 months, I had a Google SWE internship offer. The roadmap was like having a personal coach — it just knew what I needed next.",
    name: "Yuna Kim",
    role: "SWE Intern @ Google · CS Freshman, MIT",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F18-25%2FEast%20Asian%2F3",
  },
  {
    text: "The skill gap analysis hit different. I always felt lost comparing myself to others. PathForge showed me exactly what I was missing and gave me a no-nonsense plan to fix it. Landed Meta after sophomore year.",
    name: "Marco Reyes",
    role: "SWE Intern @ Meta · CS Year 2, UT Austin",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar%2Fmale%2F18-25%2FHispanic%2F1",
  },
  {
    text: "The mentor I got through PathForge literally helped me craft my Amazon cover letter and did 3 mock interviews with me. I got the offer on my first application cycle. Unreal value for free.",
    name: "Priya Nair",
    role: "SDE Intern @ Amazon · CS Freshman, Georgia Tech",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F18-25%2FSouth%20Asian%2F5",
  },
];

function Stars() {
  return (
    <div className="stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon key={i} icon="lucide:star" size={13} color="var(--warning)" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="pf-testimonials">
      <div className="section-label">
        <Icon icon="lucide:message-square-quote" size={14} />
        Success Stories
      </div>
      <h2 className="section-title">Students who forged their path</h2>

      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="testimonial-card">
            <Stars />
            <div className="quote-icon">&ldquo;</div>
            <div className="testimonial-text">{t.text}</div>
            <div className="testimonial-author">
              <img src={t.avatar} alt={t.name} />
              <div>
                <div className="author-name">{t.name}</div>
                <div className="author-role">{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
