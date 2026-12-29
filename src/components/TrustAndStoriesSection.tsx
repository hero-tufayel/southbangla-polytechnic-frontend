import { ArrowRight, Award, Building2, CheckCircle2, Globe2, GraduationCap, MonitorPlay, Users } from 'lucide-react';
import { COURSES } from '../data/courses';
import type { Course } from '../types/registration';

const AFFILIATIONS = [
  { label: 'BTEB Diploma Track', Icon: GraduationCap },
  { label: 'Industrial Attachment', Icon: Building2 },
  { label: 'Barishal Campus', Icon: Award },
  { label: 'Barguna Main Campus', Icon: ShieldIcon },
  { label: 'Live Online Cohorts', Icon: MonitorPlay },
  { label: 'Career Mentorship', Icon: Users },
];

function ShieldIcon({ className }: { className?: string }) {
  return <Globe2 className={className} aria-hidden="true" />;
}

export function PartnersStrip() {
  return (
    <section
      aria-label="Institute affiliations and training tracks"
      className="py-7 sm:py-8 bg-white border-b border-[#d6dae7]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs sm:text-sm font-semibold text-slate-500 mb-6">
          Aligned with National Technical Curriculum &amp; Practical Industry Standards
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
          {AFFILIATIONS.map(({ label, Icon }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#f8faff] border border-[#d6dae7]/80 text-xs font-semibold text-[#0b192c] text-center"
            >
              <Icon className="h-4 w-4 text-[#04a9ff] shrink-0" />
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface CollaborationSectionProps {
  onBrowseAttachments: () => void;
}

export function CollaborationSection({ onBrowseAttachments }: CollaborationSectionProps) {
  return (
    <section id="collaboration" className="w-full py-14 lg:py-18 bg-white border-b border-[#d6dae7]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#d6dae7] bg-gradient-to-br from-[#f8faff] via-white to-[#eaf6ff]/60 p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#0093e0] mb-2.5">
              Academic &amp; Industry Alignment
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b192c] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Practical Industrial Attachment for Polytechnic Students
            </h2>
            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              South Bangla Polytechnic Institute partners with experienced engineers, software
              trainers, and technical supervisors so diploma students complete mandatory 8th-semester
              attachments with real hardware labs, live software builds, and viva-ready logbooks.
            </p>

            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#0b192c]">
              {[
                'BTEB attachment logbook guidance',
                'Cisco, MikroTik & FTTH lab racks',
                'Full-stack & AutoCAD live projects',
                'Mock technical viva preparation',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 text-[#04a9ff] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBrowseAttachments}
                className="h-11 px-6 bg-[#0b192c] hover:bg-[#121f35] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                Explore Attachment Tracks
                <ArrowRight className="h-4 w-4 text-[#04a9ff]" aria-hidden="true" />
              </button>
              <a
                href="#contact"
                className="text-sm font-semibold text-[#0093e0] hover:text-[#0b192c] transition-colors"
              >
                Visit Barishal / Barguna Campus →
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#d6dae7] shadow-lg bg-[#0b192c] aspect-[16/10]">
              <img
                src="/assets/banner/techtwo.jpg"
                alt="South Bangla Polytechnic Institute campus lab collaboration"
                className="h-full w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                <span className="text-xs sm:text-sm font-semibold">
                  Barishal &amp; Barguna Practical Labs
                </span>
                <span className="text-xs font-mono text-sky-300">Estd. 2017</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface LabHighlightsSectionProps {
  onSelectCourseDetail: (course: Course) => void;
}

const HIGHLIGHT_IDS = [
  'mern-diploma',
  'industrial-ccna-isp',
  'graphics-motion-diploma',
];

export function LabHighlightsSection({ onSelectCourseDetail }: LabHighlightsSectionProps) {
  const featured = COURSES.filter((course) => HIGHLIGHT_IDS.includes(course.id));

  return (
    <section className="w-full py-16 lg:py-20 bg-white border-b border-[#d6dae7]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0093e0] mb-2">Hands-On Outcomes</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b192c]"
              style={{ textWrap: 'balance' }}
            >
              Inside Our Practical Training Labs
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Every track centers on real projects, guided troubleshooting, and portfolio-ready
              deliverables rather than passive lectures.
            </p>
          </div>
          <a
            href="#courses"
            className="text-sm font-semibold text-[#04a9ff] hover:text-[#0093e0] inline-flex items-center gap-1 whitespace-nowrap w-fit"
          >
            View All Programs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onSelectCourseDetail(course)}
              className="group text-left bg-[#f8faff] border border-[#d6dae7] rounded-2xl overflow-hidden hover:border-[#04a9ff] hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b192c]">
                <img
                  src={course.image}
                  alt={course.imageAlt ?? course.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-white">
                  {course.projectsCount} · {course.totalClasses} classes
                </p>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#0093e0] font-semibold">{course.category}</p>
                  <h3 className="mt-1.5 text-base font-bold text-[#0b192c] leading-snug group-hover:text-[#0093e0] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2">
                    {course.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0b192c] group-hover:text-[#04a9ff]">
                  Inspect full syllabus
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
