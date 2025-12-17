import { Link, useLocation } from 'react-router';
import { BookOpen } from 'lucide-react';

export function Header() {
  const location = useLocation();
  const isDashboard = location.pathname.startsWith('/dashboard');

  return (
    <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            StudyPlanner
          </span>
        </Link>

        {isDashboard && (
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/dashboard"
              className="text-sm font-medium transition-colors hover:text-blue-600"
            >
              Planner
            </Link>
            <Link
              to="/dashboard/progress"
              className="text-sm font-medium transition-colors hover:text-blue-600"
            >
              Progress
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
