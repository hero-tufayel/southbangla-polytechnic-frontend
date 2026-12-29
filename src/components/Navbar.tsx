import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ChevronDown,
  GraduationCap,
  LayoutGrid,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { INSTITUTE_INFO, INSTITUTE_LOGO_URL } from '../data/courses';
import { DEPARTMENTS, type DepartmentSlug } from '../data/departments';

interface NavbarProps {
  onRegisterClick: () => void;
  onPortalClick: () => void;
  onNavigateSection?: (sectionId?: string) => void;
  onSelectDepartment?: (slug: DepartmentSlug) => void;
}

export function Navbar({
  onRegisterClick,
  onPortalClick,
  onNavigateSection,
  onSelectDepartment,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  const aboutRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: globalThis.MouseEvent) => {
      if (aboutRef.current && !aboutRef.current.contains(event.target as Node)) {
        setAboutOpen(false);
      }
      if (coursesRef.current && !coursesRef.current.contains(event.target as Node)) {
        setCoursesOpen(false);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setAboutOpen(false);
        setCoursesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    setAboutOpen(false);
    setCoursesOpen(false);
    setMobileOpen(false);
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  const handleDeptClick = (e: MouseEvent<HTMLAnchorElement>, slug: DepartmentSlug) => {
    setCoursesOpen(false);
    setMobileOpen(false);
    if (onSelectDepartment) {
      e.preventDefault();
      onSelectDepartment(slug);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white shadow-xs">
      {/* Tier 1: PeopleNTech Dark Navy Utility Top Bar (desktop) */}
      <div className="hidden md:block bg-[#0b192c] text-white text-xs border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[#04a9ff] font-medium whitespace-nowrap">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Building Technical Talent Since {INSTITUTE_INFO.established}
            </span>
            <span className="text-slate-500" aria-hidden="true">
              |
            </span>
            <span className="text-slate-300 truncate">
              {INSTITUTE_INFO.addressDisplay}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${INSTITUTE_INFO.hotline}`}
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#04a9ff] transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#04a9ff]" aria-hidden="true" />
              <span>{INSTITUTE_INFO.hotlineDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onPortalClick}
              className="inline-flex items-center gap-1.5 bg-[#070f1e] border border-white/20 hover:bg-[#04a9ff] hover:border-[#04a9ff] text-white px-3 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Student Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Main White Navigation Bar matching PeopleNTech */}
      <div className="border-b border-[#d6dae7] bg-white/95 backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e)}
            className="flex items-center gap-2.5 text-[#0b192c] font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
          >
            <img
              src={INSTITUTE_LOGO_URL}
              alt="South Bangla Polytechnic Institute emblem"
              className="h-10 w-10 rounded-full object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="truncate max-w-[190px] sm:max-w-none">{INSTITUTE_INFO.shortName}</span>
          </a>

          {/* Center Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-semibold text-[#0b192c]"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e)}
              className="hover:text-[#04a9ff] transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </a>

            {/* About Us Dropdown */}
            <div ref={aboutRef} className="relative">
              <button
                type="button"
                aria-expanded={aboutOpen}
                onClick={() => {
                  setAboutOpen((prev) => !prev);
                  setCoursesOpen(false);
                }}
                className="inline-flex items-center gap-1 hover:text-[#04a9ff] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-2"
              >
                <span>About Us</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${aboutOpen ? 'rotate-180 text-[#04a9ff]' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {aboutOpen && (
                <div className="absolute left-0 top-full mt-1 w-56 bg-white border border-[#d6dae7] rounded-xl shadow-xl py-2 z-50">
                  <a
                    href="/#about"
                    onClick={(e) => handleLinkClick(e, 'about')}
                    className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#eaf6ff] hover:text-[#0093e0]"
                  >
                    About SBPI
                  </a>
                  <a
                    href="/#collaboration"
                    onClick={(e) => handleLinkClick(e, 'collaboration')}
                    className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#eaf6ff] hover:text-[#0093e0]"
                  >
                    Industrial Collaboration
                  </a>
                  <a
                    href="/#faculty"
                    onClick={(e) => handleLinkClick(e, 'faculty')}
                    className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#eaf6ff] hover:text-[#0093e0]"
                  >
                    Our Mentors &amp; Faculty
                  </a>
                  <a
                    href="/#faq"
                    onClick={(e) => handleLinkClick(e, 'faq')}
                    className="block px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#eaf6ff] hover:text-[#0093e0]"
                  >
                    FAQ
                  </a>
                </div>
              )}
            </div>

            <a
              href="/#batches"
              onClick={(e) => handleLinkClick(e, 'batches')}
              className="hover:text-[#04a9ff] transition-colors whitespace-nowrap shrink-0"
            >
              Upcoming Batches
            </a>

            <a
              href="/#admissions"
              onClick={(e) => {
                e.preventDefault();
                setAboutOpen(false);
                setCoursesOpen(false);
                onRegisterClick();
              }}
              className="hover:text-[#04a9ff] transition-colors whitespace-nowrap shrink-0"
            >
              Seminars
            </a>

            <a
              href="/#diplomas"
              onClick={(e) => handleLinkClick(e, 'diplomas')}
              className="hover:text-[#04a9ff] transition-colors whitespace-nowrap shrink-0"
            >
              Diplomas
            </a>

            <a
              href="/#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="hover:text-[#04a9ff] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Right Browse Courses Dropdown Button + Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <div ref={coursesRef} className="relative hidden sm:block">
              <button
                type="button"
                aria-expanded={coursesOpen}
                onClick={() => {
                  setCoursesOpen((prev) => !prev);
                  setAboutOpen(false);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-white bg-[#04a9ff] hover:bg-[#0093e0] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                <LayoutGrid className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Browse Courses</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${coursesOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {coursesOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white border border-[#d6dae7] rounded-2xl shadow-2xl p-2 z-50">
                  <p className="px-3 pt-2 pb-1.5 text-[11px] font-semibold text-slate-500">
                    Departments
                  </p>
                  {DEPARTMENTS.map(({ slug, name, shortDesc, Icon }) => (
                    <a
                      key={slug}
                      href={`/departments/${slug}`}
                      onClick={(e) => handleDeptClick(e, slug)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#eaf6ff] transition-colors group"
                    >
                      <div className="h-9 w-9 shrink-0 rounded-lg bg-[#eaf6ff] text-[#04a9ff] group-hover:bg-[#04a9ff] group-hover:text-white flex items-center justify-center transition-colors">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#0b192c] truncate">{name}</p>
                        <p className="text-[11px] text-slate-500 truncate">{shortDesc}</p>
                      </div>
                    </a>
                  ))}
                  <div className="mt-1 pt-1.5 border-t border-slate-100">
                    <a
                      href="/#courses"
                      onClick={(e) => handleLinkClick(e, 'courses')}
                      className="block w-full text-center py-2 text-xs font-bold text-[#0093e0] hover:bg-[#eaf6ff] rounded-lg transition-colors"
                    >
                      View All 18 Courses →
                    </a>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-lg text-[#0b192c] hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#d6dae7] bg-white px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto shadow-lg">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e)}
            className="block py-2.5 px-3 text-sm font-semibold text-[#0b192c] hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
          >
            Home
          </a>
          <a
            href="/#about"
            onClick={(e) => handleLinkClick(e, 'about')}
            className="block py-2.5 px-3 text-sm font-semibold text-[#0b192c] hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
          >
            About Us
          </a>
          <a
            href="/#batches"
            onClick={(e) => handleLinkClick(e, 'batches')}
            className="block py-2.5 px-3 text-sm font-semibold text-[#0b192c] hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
          >
            Upcoming Batches
          </a>
          <a
            href="/#courses"
            onClick={(e) => handleLinkClick(e, 'courses')}
            className="block py-2.5 px-3 text-sm font-semibold text-[#0b192c] hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
          >
            All Courses
          </a>
          <a
            href="/#diplomas"
            onClick={(e) => handleLinkClick(e, 'diplomas')}
            className="block py-2.5 px-3 text-sm font-semibold text-[#0b192c] hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
          >
            Diplomas
          </a>
          <a
            href="/#faculty"
            onClick={(e) => handleLinkClick(e, 'faculty')}
            className="block py-2.5 px-3 text-sm font-semibold text-[#0b192c] hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
          >
            Faculty
          </a>
          <a
            href="/#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="block py-2.5 px-3 text-sm font-semibold text-[#0b192c] hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
          >
            Contact
          </a>

          <div className="pt-2 mt-2 border-t border-slate-100">
            <p className="px-3 pb-1.5 text-xs font-semibold text-slate-500">Departments</p>
            <div className="grid grid-cols-1 gap-1">
              {DEPARTMENTS.map(({ slug, name, Icon }) => (
                <a
                  key={slug}
                  href={`/departments/${slug}`}
                  onClick={(e) => handleDeptClick(e, slug)}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 hover:bg-[#eaf6ff] hover:text-[#0093e0] rounded-lg"
                >
                  <Icon className="h-4 w-4 text-[#04a9ff] shrink-0" aria-hidden="true" />
                  <span>{name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRegisterClick();
              }}
              className="w-full py-2.5 px-4 text-sm font-bold text-white bg-[#04a9ff] hover:bg-[#0093e0] rounded-lg transition-colors cursor-pointer"
            >
              Join Free Seminar
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onPortalClick();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#0b192c] border border-[#d6dae7] rounded-lg transition-colors cursor-pointer"
            >
              Student Portal / Slips
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
