import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Search, LogOut, Bookmark, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const q = params.get('q') || '';
    if (location.pathname === '/search') {
      setQuery(q);
      setSearchOpen(true);
    }
  }, [location]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/search');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#141414]/95 backdrop-blur-md shadow-lg'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 sm:px-8">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="text-2xl font-black tracking-tighter text-[#E50914] sm:text-3xl"
          >
            NETLIFY
          </Link>

          {user && (
            <nav className="hidden items-center gap-6 md:flex">
              <NavLink to="/" end className={navLinkClass}>
                Home
              </NavLink>
              <NavLink to="/search" className={navLinkClass}>
                Browse &amp; Search
              </NavLink>
              <NavLink to="/watchlist" className={navLinkClass}>
                My List
              </NavLink>
            </nav>
          )}
        </div>

        {user ? (
          <div className="flex items-center gap-3 sm:gap-4">
            {searchOpen ? (
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded border border-zinc-600 bg-black/80 px-2.5 py-1"
              >
                <Search className="h-4 w-4 text-zinc-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Titles, genres, cast..."
                  autoFocus
                  className="ml-2 w-36 bg-transparent text-sm text-white placeholder-zinc-400 focus:outline-none sm:w-56"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery('');
                  }}
                  className="ml-1 text-zinc-400 hover:text-white"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="rounded-full p-1.5 text-zinc-200 transition hover:bg-white/10 hover:text-white"
                aria-label="Open search"
              >
                <Search className="h-5 w-5" />
              </button>
            )}

            <Link
              to="/watchlist"
              className="rounded-full p-1.5 text-zinc-200 transition hover:bg-white/10 hover:text-white md:hidden"
              aria-label="My List"
            >
              <Bookmark className="h-5 w-5" />
            </Link>

            <div className="flex items-center gap-2.5">
              <div
                className="flex h-8 w-8 items-center justify-center rounded text-sm font-bold text-white shadow"
                style={{ backgroundColor: user.avatarColor || '#E50914' }}
                title={user.name}
              >
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="hidden text-sm font-medium text-zinc-200 lg:inline">
                {user.name}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 rounded bg-zinc-800/90 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-[#E50914] hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded bg-[#E50914] px-4 py-1.5 text-sm font-semibold text-white transition hover:bg-[#F40612]"
            >
              Sign In
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
