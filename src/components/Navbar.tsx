import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { INSTITUTE_INFO, INSTITUTE_LOGO_URL } from '../data/courses';

interface NavbarProps {
  onRegisterClick: () => void;
  onNavigateSection?: (sectionId?: string) => void;
}

const NAV_LINKS = [
  { href: '#about', id: 'about', label: 'About' },
  { href: '#courses', id: 'courses', label: 'Courses' },
  { href: '#faculty', id: 'faculty', label: 'Faculty' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
  { href: '#contact', id: 'contact', label: 'Contact' },
];

export function Navbar({ onRegisterClick, onNavigateSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e)}
          className="flex items-center gap-2.5 text-slate-900 font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <img
            src={INSTITUTE_LOGO_URL}
            alt="South Bangla Polytechnic Institute emblem"
            className="h-10 w-10 rounded-full object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="truncate max-w-[205px] sm:max-w-none">{INSTITUTE_INFO.shortName}</span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="hover:text-sky-600 transition-colors duration-150 whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-sky-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onRegisterClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
          >
            Register Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={`/${link.href}`}
              onClick={(e) => {
                setMobileOpen(false);
                handleLinkClick(e, link.id);
              }}
              className="block py-2.5 px-2 text-sm font-medium text-slate-700 hover:text-sky-600 hover:bg-sky-50 rounded-md"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRegisterClick();
            }}
            className="mt-2 w-full py-2.5 px-4 text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 rounded-lg transition-colors cursor-pointer"
          >
            Register Now
          </button>
        </div>
      )}
    </header>
  );
}
