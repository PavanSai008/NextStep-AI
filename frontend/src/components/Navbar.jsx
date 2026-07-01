import { Link } from "react-router-dom";
import Icon from "./Icon";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Roadmaps", href: "#features" },
  { label: "Success Stories", href: "#testimonials" },
];

export default function Navbar() {
  return (
    <nav className="pf-navbar">
      <Link to="/" className="logo">
        <div className="logo-icon">
          <Icon icon="lucide:zap" size={16} color="#fff" />
        </div>
        PathForge
      </Link>

      <ul className="nav-links">
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <Link to="/quiz" className="btn-ghost">
          Sign in
        </Link>
        <Link to="/quiz" className="btn-primary">
          Get started free
        </Link>
      </div>
    </nav>
  );
}
