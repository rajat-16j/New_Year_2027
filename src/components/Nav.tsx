import { Link, useLocation } from 'react-router-dom';
import { Heart, Home, Mail, type LucideIcon } from 'lucide-react';
import { PAGES } from '../lib/memories';

interface NavLink {
  to: string;
  label: string;
  short: string;
  icon?: LucideIcon;
  emoji?: string;
}

export function Nav() {
  const { pathname } = useLocation();

  const links: NavLink[] = [
    { to: '/', label: 'Home', short: 'Home', icon: Home },
    ...PAGES.map((p) => ({
      to: `/${p.id}`,
      label: p.heading,
      short: p.heading === 'The Day We Met' ? 'We Met' : p.heading === 'Our Favorite Moments' ? 'Moments' : p.heading === 'Cutest Videos of You' ? 'Videos' : 'Little Things',
      emoji: p.emoji,
    })),
    { to: '/letter', label: 'Letter', short: 'Letter', icon: Mail },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <Link to="/" className="font-script text-3xl text-blush-200 drop-shadow sm:text-4xl">
            For You <Heart className="mb-1 inline h-5 w-5 fill-blush-300 text-blush-300" />
          </Link>
          <nav className="hidden gap-1 rounded-full border border-white/10 bg-midnight-900/70 px-2 py-1.5 backdrop-blur-md lg:flex">
            {links.map(({ to, label, short, icon: Icon, emoji }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  pathname === to ? 'bg-blush-500 text-white' : 'text-blush-100 hover:bg-white/10'
                }`}
              >
                {Icon ? <Icon className="h-4 w-4" /> : <span>{emoji}</span>}
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <nav className="fixed inset-x-3 bottom-3 z-30 flex justify-around rounded-2xl border border-white/10 bg-midnight-900/85 py-1.5 backdrop-blur-md lg:hidden">
        {links.map(({ to, label, short, icon: Icon, emoji }) => (
          <Link
            key={to}
            to={to}
            className={`flex flex-col items-center gap-0.5 rounded-xl px-2 py-1 text-[10px] transition-colors ${
              pathname === to ? 'text-blush-300' : 'text-blush-100/70'
            }`}
          >
            {Icon ? <Icon className="h-5 w-5" /> : <span className="text-base leading-5">{emoji}</span>}
            {short}
          </Link>
        ))}
      </nav>
    </>
  );
}
