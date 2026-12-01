import { NavLink, Outlet } from 'react-router-dom';
import { navItems } from '../navigation/navItems';
import { buttonClasses } from '../components/ui';

const mobileItems = [
  { label: 'Home', path: '/' },
  { label: 'Matches', path: '/matches' },
  { label: 'Scoring', path: '/live-scoring/1' },
  { label: 'Players', path: '/players' },
  { label: 'Profile', path: '/profile' },
];

const sidebarLink = ({ isActive }) =>
  `block rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
    isActive ? 'bg-brand-50 text-brand-700' : 'text-muted hover:bg-canvas hover:text-ink'
  }`;

const mobileLink = ({ isActive }) =>
  `flex flex-1 flex-col items-center py-3 text-xs font-semibold ${isActive ? 'text-brand-700' : 'text-muted'}`;

export default function MainLayout() {
  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-line bg-surface p-6 lg:flex">
        <NavLink to="/" className="mb-8 text-lg font-extrabold tracking-tight text-ink">
          Cricket <span className="text-gold-600">Platform</span>
        </NavLink>
        <nav aria-label="Main" className="flex flex-col gap-1">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} end={item.path === '/'} className={sidebarLink}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur">
          <div className="flex items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
            <input
              type="search"
              aria-label="Search"
              placeholder="Search players, matches, teams…"
              className="w-full max-w-md rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            <NavLink to="/login" className={buttonClasses('primary', 'ml-auto shrink-0')}>
              Log in
            </NavLink>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-8 pb-28 sm:px-6 lg:px-8 lg:pb-8">
          <Outlet />
        </main>
      </div>

      <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-20 flex border-t border-line bg-surface lg:hidden">
        {mobileItems.map((item) => (
          <NavLink key={item.path} to={item.path} end={item.path === '/'} className={mobileLink}>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}