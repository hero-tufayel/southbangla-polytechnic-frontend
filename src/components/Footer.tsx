import type { MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, GraduationCap } from 'lucide-react';
import { INSTITUTE_INFO, INSTITUTE_LOGO_URL } from '../data/courses';
import { DEPARTMENTS, type DepartmentSlug } from '../data/departments';

interface FooterProps {
  onNavigateSection?: (sectionId?: string) => void;
  onSelectDepartment?: (slug: DepartmentSlug) => void;
  onOpenSeminar?: () => void;
}

export function Footer({ onNavigateSection, onSelectDepartment, onOpenSeminar }: FooterProps) {
  const handleSectionClick = (e: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  return (
    <>
      {/* Pre-Footer Conversion Band matching PeopleNTech */}
      <section className="w-full bg-[#0b192c] text-white py-16 sm:py-20 border-t border-slate-800">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold text-[#04a9ff] mb-3">
              Career Advancement &amp; Placement Support
            </p>
            <h2
              className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Ready to Build In-Demand Tech Skills and Advance Your Career?
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Join thousands of students who launched careers in web engineering, networking, cyber
              security, digital marketing, and office administration with {INSTITUTE_INFO.name}.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href="/#courses"
                onClick={(e) => handleSectionClick(e, 'courses')}
                className="h-12 px-7 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                Explore All Courses
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  if (onOpenSeminar) {
                    onOpenSeminar();
                  } else if (onNavigateSection) {
                    onNavigateSection('admissions');
                  }
                }}
                className="h-12 px-7 border border-slate-600 hover:border-[#04a9ff] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="h-4 w-4 text-[#04a9ff]" aria-hidden="true" />
                Join Free Seminar
              </button>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-2xl font-bold font-mono tabular-nums text-white">20,000+</p>
                <p className="text-xs text-slate-400 mt-1">Graduates &amp; Alumni</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-mono tabular-nums text-white">50+</p>
                <p className="text-xs text-slate-400 mt-1">Academic &amp; Hiring Partners</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-mono tabular-nums text-[#04a9ff]">
                  Since {INSTITUTE_INFO.established}
                </p>
                <p className="text-xs text-slate-400 mt-1">Barishal &amp; Barguna Campuses</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#070f1e] text-slate-300 border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={INSTITUTE_LOGO_URL}
                  alt="South Bangla Polytechnic Institute emblem"
                  className="h-12 w-12 rounded-full bg-white p-0.5 object-contain shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="text-base font-bold text-white tracking-tight">
                    {INSTITUTE_INFO.name}
                  </p>
                  <p className="text-xs text-slate-400">
                    Estd. {INSTITUTE_INFO.established} · Barishal &amp; Barguna
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-400 max-w-md">
                Building technical skills, industrial attachment readiness, and career opportunities
                since {INSTITUTE_INFO.established}.
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              <h3 className="text-sm font-semibold text-white">Quick Links</h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href="/#batches"
                    onClick={(e) => handleSectionClick(e, 'batches')}
                    className="hover:text-[#04a9ff] transition-colors"
                  >
                    Upcoming Batches
                  </a>
                </li>
                <li>
                  <a
                    href="/#courses"
                    onClick={(e) => handleSectionClick(e, 'courses')}
                    className="hover:text-[#04a9ff] transition-colors"
                  >
                    All Courses
                  </a>
                </li>
                <li>
                  <a
                    href="/#diplomas"
                    onClick={(e) => handleSectionClick(e, 'diplomas')}
                    className="hover:text-[#04a9ff] transition-colors"
                  >
                    Diploma Programs
                  </a>
                </li>
                <li>
                  <a
                    href="/#faculty"
                    onClick={(e) => handleSectionClick(e, 'faculty')}
                    className="hover:text-[#04a9ff] transition-colors"
                  >
                    Faculty
                  </a>
                </li>
                <li>
                  <a
                    href="/#admissions"
                    onClick={(e) => handleSectionClick(e, 'admissions')}
                    className="hover:text-[#04a9ff] transition-colors"
                  >
                    Online Registration
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-sm font-semibold text-white">Departments</h3>
              <ul className="space-y-2.5 text-sm text-slate-400">
                {DEPARTMENTS.map((dept) => (
                  <li key={dept.slug}>
                    <a
                      href={`/departments/${dept.slug}`}
                      onClick={(e) => {
                        if (onSelectDepartment) {
                          e.preventDefault();
                          onSelectDepartment(dept.slug);
                        }
                      }}
                      className="hover:text-[#04a9ff] transition-colors"
                    >
                      {dept.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3 space-y-3">
              <h3 className="text-sm font-semibold text-white">Address &amp; Contact</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {INSTITUTE_INFO.addressDisplay}
                <br />
                Hotline: {INSTITUTE_INFO.hotlineDisplay}
                <br />
                {INSTITUTE_INFO.email}
              </p>
              <div className="pt-2 flex flex-col gap-2 text-sm">
                <a
                  href={INSTITUTE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#04a9ff] hover:text-white transition-colors w-fit"
                >
                  Official Facebook Page
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={INSTITUTE_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#04a9ff] hover:text-white transition-colors w-fit"
                >
                  Project GitHub Repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {INSTITUTE_INFO.name}. Frontend registration slips are
              stored locally in your browser.
            </p>
            <p>{INSTITUTE_INFO.addressDisplay}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
