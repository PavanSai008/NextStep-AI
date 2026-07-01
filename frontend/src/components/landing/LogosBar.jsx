const SCHOOLS = [
  "MIT",
  "Stanford",
  "Carnegie Mellon",
  "Georgia Tech",
  "UC Berkeley",
  "UT Austin",
  "Purdue",
  "UIUC",
];

export default function LogosBar() {
  return (
    <div className="pf-logos">
      <div className="logos-label">Students from these schools trust PathForge</div>
      <div className="logos-row">
        {SCHOOLS.map((school) => (
          <div key={school} className="logo-company">
            {school}
          </div>
        ))}
      </div>
    </div>
  );
}
