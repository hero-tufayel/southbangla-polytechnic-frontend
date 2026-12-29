import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Search,
  TrendingUp,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { AboutSection } from './components/AboutSection';
import { UpcomingBatchesSection } from './components/UpcomingBatchesSection';
import { CourseCatalog } from './components/CourseCatalog';
import { DiplomaSection } from './components/DiplomaSection';
import { AdvantageSection } from './components/AdvantageSection';
import {
  CollaborationSection,
  LabHighlightsSection,
  PartnersStrip,
} from './components/TrustAndStoriesSection';
import { CourseDetailDrawer } from './components/CourseDetailDrawer';
import { AdmissionsSection } from './components/AdmissionsSection';
import { FacultySection } from './components/FacultySection';
import { FaqSection } from './components/FaqSection';
import { CampusMapSection } from './components/CampusMapSection';
import { DepartmentView } from './components/DepartmentView';
import { Footer } from './components/Footer';
import { COURSES, INSTITUTE_INFO } from './data/courses';
import {
  DEPARTMENTS,
  getDepartmentBySlug,
  getDepartmentSlugFromPath,
  type DepartmentSlug,
} from './data/departments';
import type { Course, CourseRegistration, SeminarBooking } from './types/registration';
import {
  loadRegistrations,
  loadSeminarBookings,
  loadShortlist,
  saveRegistrations,
  saveSeminarBookings,
  saveShortlist,
} from './utils/storage';

const HERO_TRUST_ITEMS = ['100% Job Support', 'Live & Offline', 'Govt Certified'];

export default function App() {
  const [activeDepartmentSlug, setActiveDepartmentSlug] = useState<DepartmentSlug | null>(() =>
    getDepartmentSlugFromPath(window.location.pathname)
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [shortlist, setShortlist] = useState<string[]>(() => loadShortlist());
  const [registrations, setRegistrations] = useState<CourseRegistration[]>(() =>
    loadRegistrations()
  );
  const [seminarBookings, setSeminarBookings] = useState<SeminarBooking[]>(() =>
    loadSeminarBookings()
  );

  const [detailCourse, setDetailCourse] = useState<Course | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [admissionsTab, setAdmissionsTab] = useState<'course' | 'seminar' | 'history'>('course');

  useEffect(() => {
    const handleQuotaEvent = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaEvent);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaEvent);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setActiveDepartmentSlug(getDepartmentSlugFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    saveShortlist(shortlist);
  }, [shortlist]);

  useEffect(() => {
    saveRegistrations(registrations);
  }, [registrations]);

  useEffect(() => {
    saveSeminarBookings(seminarBookings);
  }, [seminarBookings]);

  const activeDepartment = activeDepartmentSlug
    ? getDepartmentBySlug(activeDepartmentSlug)
    : undefined;

  const navigateToDepartment = (slug: DepartmentSlug) => {
    setDetailCourse(null);
    if (window.location.pathname !== `/departments/${slug}`) {
      window.history.pushState({}, '', `/departments/${slug}`);
    }
    setActiveDepartmentSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = (sectionId?: string) => {
    const wasInDepartment = activeDepartmentSlug !== null;
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
    }
    setActiveDepartmentSlug(null);

    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, wasInDepartment ? 60 : 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToAdmissions = (tab: 'course' | 'seminar' | 'history' = 'course') => {
    setAdmissionsTab(tab);
    navigateToHome('admissions');
  };

  const handleRegisterCourse = (course: Course) => {
    setSelectedCourseId(course.id);
    setDetailCourse(null);
    scrollToAdmissions('course');
  };

  const handleToggleShortlist = (courseId: string) => {
    setShortlist((prev) =>
      prev.includes(courseId) ? prev.filter((id) => id !== courseId) : [...prev, courseId]
    );
  };

  const handleAddRegistration = (item: CourseRegistration) => {
    setRegistrations((prev) => [item, ...prev]);
  };

  const handleDeleteRegistration = (id: string) => {
    setRegistrations((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddSeminarBooking = (booking: SeminarBooking) => {
    setSeminarBookings((prev) => [booking, ...prev]);
  };

  const handleDeleteSeminarBooking = (id: string) => {
    setSeminarBookings((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div id="home" className="min-h-screen bg-[#f8faff] text-[#0b192c] flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        onRegisterClick={() => scrollToAdmissions('seminar')}
        onPortalClick={() => scrollToAdmissions('history')}
        onNavigateSection={navigateToHome}
        onSelectDepartment={navigateToDepartment}
      />

      <main className="flex-1">
        {activeDepartment ? (
          <DepartmentView
            department={activeDepartment}
            shortlist={shortlist}
            onToggleShortlist={handleToggleShortlist}
            onSelectCourseDetail={setDetailCourse}
            onRegisterCourse={handleRegisterCourse}
            onNavigateHome={navigateToHome}
            onSelectDepartment={navigateToDepartment}
          />
        ) : (
          <>
            {/* 1. Hero matching PeopleNTech BD */}
            <section className="relative pt-10 pb-16 lg:pt-14 lg:pb-20 overflow-hidden bg-white border-b border-[#d6dae7]">
              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
                  {/* Left 7-column copy */}
                  <div className="lg:col-span-7">
                    <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0093e0] mb-4">
                      <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Leading Technical &amp; IT Training Institute · Estd.{' '}
                        {INSTITUTE_INFO.established}
                      </span>
                    </p>

                    <h1
                      className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.14] tracking-tight text-[#0b192c]"
                      style={{ textWrap: 'balance' }}
                    >
                      Creating Skilled Manpower &amp;{' '}
                      <span className="text-[#04a9ff]">Career Leaders</span> Since{' '}
                      {INSTITUTE_INFO.established}
                    </h1>

                    <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
                      Industry-led IT training, polytechnic industrial attachments, professional
                      diplomas, and career placement programs. Learn from real practitioners, build
                      production-grade projects, and step confidently into your next role.
                    </p>

                    <div className="mt-8 flex flex-col sm:flex-row gap-4">
                      <a
                        href="#courses"
                        className="h-12 px-8 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm sm:text-base font-semibold rounded-lg inline-flex items-center justify-center gap-2.5 transition-colors shadow-lg shadow-[#04a9ff]/20 whitespace-nowrap shrink-0"
                      >
                        <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Browse All Courses</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={() => scrollToAdmissions('seminar')}
                        className="h-12 px-8 bg-[#0b192c] hover:bg-[#121f35] text-white text-sm sm:text-base font-semibold rounded-lg inline-flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <GraduationCap
                          className="h-5 w-5 text-[#04a9ff] shrink-0"
                          aria-hidden="true"
                        />
                        <span>Join Free Seminar</span>
                      </button>
                    </div>

                    <div className="mt-7 p-4 rounded-2xl bg-[#f8faff] border border-[#d6dae7] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm font-semibold text-slate-700 max-w-2xl">
                      {HERO_TRUST_ITEMS.map((item) => (
                        <div key={item} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-4 w-4 text-[#04a9ff] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right 5-column PeopleNTech 4-shape photo collage */}
                  <div className="lg:col-span-5 relative mx-auto w-full max-w-[520px]">
                    {/* Mobile clean single card */}
                    <div className="block lg:hidden relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#d6dae7] shadow-lg bg-[#0b192c]">
                      <img
                        src="/src/assets/images/course_web_mern_1798476858141.jpg"
                        alt="South Bangla Polytechnic Institute training lab"
                        className="h-full w-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span className="text-white text-xs font-semibold">Live Mentorship</span>
                        <div className="flex items-center gap-1.5 bg-white/95 rounded-lg px-2.5 py-1 text-xs font-bold text-[#0b192c]">
                          <TrendingUp className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                          <span>78% Placement Rate</span>
                        </div>
                      </div>
                    </div>

                    {/* Desktop 4-shape collage matching PeopleNTech */}
                    <div className="hidden lg:block relative h-[490px] w-full">
                      {/* Main rounded lab image */}
                      <div className="absolute top-[3%] left-[2%] w-[58%] h-[55%] z-10 rounded-[2rem] overflow-hidden shadow-xl border-2 border-white bg-[#0b192c]">
                        <img
                          src="/src/assets/images/course_web_mern_1798476858141.jpg"
                          alt="Students learning full-stack web engineering in computer lab"
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                        <p className="absolute bottom-4 left-4 text-xs font-semibold text-white">
                          Live Mentorship
                        </p>
                      </div>

                      {/* Top-right circular photo */}
                      <div className="absolute top-[0%] right-[1%] w-[39%] aspect-square z-20 rounded-full overflow-hidden shadow-xl border-4 border-white bg-[#0b192c]">
                        <img
                          src="/src/assets/images/course_cyber_security_1798476857602.jpg"
                          alt="Cyber security and systems analysis classroom"
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Bottom-left rounded photo */}
                      <div className="absolute bottom-[5%] left-[0%] w-[48%] h-[34%] z-20 rounded-[1.75rem] overflow-hidden shadow-xl border-2 border-white bg-[#0b192c]">
                        <img
                          src="/src/assets/images/course_graphic_design_1798476859263.jpg"
                          alt="Graphic design and motion studio training"
                          className="h-full w-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Bottom-right hexagon photo */}
                      <div
                        className="absolute bottom-[3%] right-[1%] w-[46%] aspect-square z-10 overflow-hidden shadow-xl bg-[#0b192c]"
                        style={{
                          clipPath:
                            'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                        }}
                      >
                        <img
                          src="/src/assets/images/course_networking_ccna_1798476858363.jpg"
                          alt="Networking, CCNA and hardware lab session"
                          className="h-full w-full object-cover scale-105"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Placement Rate Stat Card */}
                      <div className="absolute left-[34%] top-[49%] z-30 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl border border-[#d6dae7]">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
                          <TrendingUp className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-lg font-bold text-[#0b192c] font-mono tabular-nums leading-none">
                            78%
                          </p>
                          <p className="text-xs font-medium text-slate-500 mt-1">Placement Rate</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 2. Affiliations & Standards Strip (matching PeopleNTech Section 1) */}
            <PartnersStrip />

            {/* 3. Easy Access Department Categories Marquee (all routed!) */}
            <section
              id="departments"
              aria-label="Explore course categories by department"
              className="overflow-hidden py-10 bg-gradient-to-b from-[#f8faff] via-white to-[#f8faff] border-b border-[#d6dae7]"
            >
              <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
                <div>
                  <p className="text-xs font-semibold text-[#0093e0] mb-1">
                    Easy Access Departments
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0b192c]">
                    Explore Our Departments
                  </h2>
                </div>
                <a
                  href="#courses"
                  className="text-sm font-semibold text-[#04a9ff] hover:text-[#0093e0] inline-flex items-center gap-1 whitespace-nowrap w-fit"
                >
                  Explore All Courses
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="overflow-hidden">
                <div className="flex w-max animate-dept-marquee">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      aria-hidden={dup === 1}
                      className="flex shrink-0 gap-5 px-2.5"
                    >
                      {DEPARTMENTS.map(({ slug, name, shortDesc, Icon }) => (
                        <a
                          key={`${dup}-${slug}`}
                          href={`/departments/${slug}`}
                          tabIndex={dup === 1 ? -1 : 0}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToDepartment(slug);
                          }}
                          className="group w-[285px] bg-white border border-[#d6dae7] rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:border-[#04a9ff] hover:shadow-md focus:border-[#04a9ff] focus:ring-2 focus:ring-[#04a9ff]/20 transition-all cursor-pointer"
                        >
                          <div className="h-12 w-12 shrink-0 rounded-xl bg-[#eaf6ff] text-[#04a9ff] group-hover:bg-[#04a9ff] group-hover:text-white transition-colors flex items-center justify-center">
                            <Icon className="h-6 w-6" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1 text-left">
                            <p className="font-bold text-[#0b192c] group-hover:text-[#0093e0] transition-colors text-sm truncate">
                              {name}
                            </p>
                            <p className="text-xs text-slate-500 truncate mt-0.5">{shortDesc}</p>
                            <p className="text-[11px] font-semibold text-[#04a9ff] mt-1.5 inline-flex items-center gap-1">
                              Explore department
                              <ArrowRight
                                className="h-3 w-3 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </p>
                          </div>
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. About Section (real SBPI photos, hotline & stats) */}
            <AboutSection />

            {/* 4. Upcoming Training Batches (PeopleNTech signature light-blue band) */}
            <UpcomingBatchesSection
              onRegisterCourse={handleRegisterCourse}
              onSelectCourseDetail={setDetailCourse}
            />

            {/* 5. Explore Featured & All Courses Catalog */}
            <div className="bg-white">
              <CourseCatalog
                shortlist={shortlist}
                onToggleShortlist={handleToggleShortlist}
                onSelectCourseDetail={setDetailCourse}
                onRegisterCourse={handleRegisterCourse}
              />
            </div>

            {/* 6. Post Graduate & Professional Diploma Programs (PeopleNTech dark navy band) */}
            <DiplomaSection
              onRegisterCourse={handleRegisterCourse}
              onSelectCourseDetail={setDetailCourse}
            />

            {/* 7. Academic & Industrial Collaboration (matching PeopleNTech Section 7) */}
            <CollaborationSection onBrowseAttachments={() => navigateToHome('courses')} />

            {/* 8. The Advantage + 4-Step Career Pathway */}
            <AdvantageSection />

            {/* 9. Practical Training Lab Highlights (matching PeopleNTech Section 9) */}
            <LabHighlightsSection onSelectCourseDetail={setDetailCourse} />

            {/* 10. Real Faculty (8 Instructors from GitHub Repo) */}
            <FacultySection />

            {/* 11. Online Registration Desk & Free Seminar Booking */}
            <AdmissionsSection
              selectedCourseId={selectedCourseId}
              onCourseChange={setSelectedCourseId}
              activeTab={admissionsTab}
              onTabChange={setAdmissionsTab}
              registrations={registrations}
              seminarBookings={seminarBookings}
              onSubmitRegistration={handleAddRegistration}
              onDeleteRegistration={handleDeleteRegistration}
              onSubmitSeminarBooking={handleAddSeminarBooking}
              onDeleteSeminarBooking={handleDeleteSeminarBooking}
            />

            {/* 12. FAQ */}
            <FaqSection />

            {/* 13. Contact & Live Campus Map (Barishal & Barguna) */}
            <CampusMapSection />
          </>
        )}
      </main>

      <Footer
        onNavigateSection={navigateToHome}
        onSelectDepartment={navigateToDepartment}
        onOpenSeminar={() => scrollToAdmissions('seminar')}
      />

      <CourseDetailDrawer
        course={detailCourse}
        onClose={() => setDetailCourse(null)}
        onRegisterCourse={handleRegisterCourse}
      />
    </div>
  );
}
