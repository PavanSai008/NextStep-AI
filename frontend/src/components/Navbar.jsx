import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 backdrop-blur-md bg-night/80">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-lg font-bold font-display gradient-text tracking-wide">
            Career Compass
          </span>
        </Link>
        <Link
          to="/quiz"
          className="text-sm font-semibold text-violet-400 hover:text-violet-300 transition-colors"
        >
          Take the Quiz →
        </Link>
      </div>
    </nav>
  );
}
