// Calea fisierului: src/components/Header.tsx
// Contine titlul site-ului si meniul principal de navigare.

import { Link, NavLink } from 'react-router-dom';
import { ThemeSwitcher } from './ThemeSwitcher';

const navLinks = [
  { to: '/', label: 'Acasă' },
  { to: '/calendar', label: 'Calendar' },
  { to: '/rugaciuni', label: 'Rugăciuni' },
  { to: '/scriptura', label: 'Scriptură' },
  { to: '/radio', label: 'Radio' },
  { to: '/carti-audio', label: 'Cărți Audio' },
  { to: '/vietile-sfintilor', label: 'Viețile Sfinților' },
  { to: '/randuiala-bisericeasca', label: 'Rânduială' },
  { to: '/anuar-2025', label: 'Anuar 2025' },
  { to: '/harta', label: 'Hartă' },
  { to: '/pentru-sectanti', label: 'Apologetică' },
];

export const Header = () => {
  const activeLinkClass = "border-b-2 border-light-accent dark:border-dark-accent text-light-accent dark:text-dark-accent";
  const inactiveLinkClass = "border-b-2 border-transparent";

  return (
    <header className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center">
        <Link to="/" className="font-serif text-2xl font-bold text-light-text dark:text-dark-text">
          OrtodoxMD
        </Link>
        <ThemeSwitcher />
      </div>
      <nav className="mt-4 overflow-x-auto pb-2">
        <div className="flex space-x-4">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => 
                `whitespace-nowrap pb-1 font-medium text-light-text dark:text-dark-text transition-colors duration-200 ${isActive ? activeLinkClass : inactiveLinkClass}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
};
