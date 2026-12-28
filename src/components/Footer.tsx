import { ArrowUpRight } from 'lucide-react';
import { INSTITUTE_INFO, INSTITUTE_LOGO_URL } from '../data/courses';
import { DEPARTMENTS, type DepartmentSlug } from '../data/departments';

interface FooterProps {
  onNavigateSection?: (sectionId?: string) => void;
  onSelectDepartment?: (slug: DepartmentSlug) => void;
}

export function Footer({ onNavigateSection, onSelectDepartment }: FooterProps) {
  const handleSectionClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (onNavigateSection) {
      e.preventDefault();
      onNavigateSection(sectionId);
    }
  };

  return (
    <footer className="bg-[#081329] text-slate-300 border-t border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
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
            <h3 className="text-sm font-semibold text-white">Explore</h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <a href="/#about" onClick={(e) => handleSectionClick(e, 'about')} className="hover:text-white transition-colors">
                  About SBPI
                </a>
              </li>
              <li>
                <a href="/#courses" onClick={(e) => handleSectionClick(e, 'courses')} className="hover:text-white transition-colors">
                  All Courses
                </a>
              </li>
              <li>
                <a href="/#faculty" onClick={(e) => handleSectionClick(e, 'faculty')} className="hover:text-white transition-colors">
                  Faculty
                </a>
              </li>
              <li>
                <a href="/#faq" onClick={(e) => handleSectionClick(e, 'faq')} className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/#admissions" onClick={(e) => handleSectionClick(e, 'admissions')} className="hover:text-white transition-colors">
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
                    className="hover:text-white transition-colors"
                  >
                    {dept.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Contact &amp; Links</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {INSTITUTE_INFO.addressDisplay}
              <br />
              Hotline: {INSTITUTE_INFO.hotlineDisplay} · {INSTITUTE_INFO.email}
            </p>
            <div className="pt-2 flex flex-col gap-2 text-sm">
              <a
                href={INSTITUTE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white transition-colors w-fit"
              >
                Official Facebook Page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={INSTITUTE_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white transition-colors w-fit"
              >
                Project GitHub Repository
                <ArrowUpRight className="h-3.5 w-3.5" />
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
  );
}
