import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  DollarSign,
  GraduationCap,
  Monitor,
  Search,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { AboutSection } from './components/AboutSection';
import { CourseCatalog } from './components/CourseCatalog';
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

const HERO_FEATURES = [
  { title: '100% Student Support', Icon: Users },
  { title: 'Live & Offline Classes', Icon: Monitor },
  { title: 'Government Certified', Icon: ShieldCheck },
  { title: '100% Stipend', Icon: DollarSign },
];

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
    <div id="home" className="min-h-screen bg-[#F8F9FC] text-slate-900 flex flex-col">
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
        onRegisterClick={() => scrollToAdmissions('course')}
        onNavigateSection={navigateToHome}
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
        {/* Hero matching south-bangla-polytechnic-institute4.vercel.app */}
        <section className="overflow-hidden bg-white border-b border-slate-200/80">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
              {/* Left Column */}
              <div>
                <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-600 mb-4">
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Building Skills &amp; Innovation, Shaping Tomorrow — SBPI</span>
                </p>

                <h1
                  className="text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.15] tracking-tight text-slate-900"
                  style={{ textWrap: 'balance' }}
                >
                  Developing Technical Skills,{' '}
                  <span className="text-sky-600">Creating Career</span> Opportunities Since{' '}
                  {INSTITUTE_INFO.established}
                </h1>

                <p className="mt-6 max-w-xl rounded-2xl bg-[#081329] p-5 text-sm sm:text-base leading-relaxed text-slate-100 shadow-lg shadow-slate-900/15">
                  Build your future with quality technical education, practical training, and
                  industry-focused skills. Learn from experienced instructors, develop real-world
                  expertise, and prepare confidently for your professional career.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#courses"
                    className="h-12 px-6 bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors shadow-sm whitespace-nowrap shrink-0"
                  >
                    <Search className="h-4 w-4" aria-hidden="true" />
                    Browse All Courses
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => scrollToAdmissions('course')}
                    className="h-12 px-6 border border-slate-300 hover:border-sky-500 hover:bg-sky-50 text-slate-900 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <GraduationCap className="h-4 w-4 text-sky-600" aria-hidden="true" />
                    Admission Form
                  </button>
                </div>

                <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {HERO_FEATURES.map(({ title, Icon }) => (
                    <div
                      key={title}
                      className="flex items-center gap-3 rounded-xl p-3 bg-slate-50 border border-slate-100"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100/80 text-sky-600">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="text-sm font-semibold text-slate-800">{title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right 4-Photo Collage matching reference */}
              <div className="relative mx-auto w-full max-w-[540px]">
                <div className="relative h-[380px] sm:h-[440px] lg:h-[480px] w-full">
                  {/* Main rounded lab image */}
                  <div className="absolute left-[4%] top-[6%] z-10 h-[210px] sm:h-[250px] w-[63%] overflow-hidden rounded-[26px] shadow-lg bg-slate-100">
                    <img
                      src="/src/assets/images/course_web_mern_1798476858141.jpg"
                      alt="Students learning in computer lab"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Top-right circular image */}
                  <div className="absolute right-[2%] top-[3%] z-20 h-[135px] w-[135px] sm:h-[175px] sm:w-[175px] overflow-hidden rounded-full border-[5px] border-white shadow-lg bg-slate-100">
                    <img
                      src="/src/assets/images/course_cyber_security_1798476857602.jpg"
                      alt="Technical student group"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Bottom-left rounded image */}
                  <div className="absolute bottom-[7%] left-[1%] z-20 h-[120px] sm:h-[150px] w-[47%] overflow-hidden rounded-[26px] shadow-lg bg-slate-100">
                    <img
                      src="/src/assets/images/course_graphic_design_1798476859263.jpg"
                      alt="Design studio practical session"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Bottom-right hexagon image */}
                  <div
                    className="absolute bottom-[2%] right-[2%] z-10 h-[155px] sm:h-[200px] w-[47%] overflow-hidden shadow-lg bg-slate-100"
                    style={{
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    }}
                  >
                    <img
                      src="/src/assets/images/course_networking_ccna_1798476858363.jpg"
                      alt="Networking and engineering hardware lab"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Placement Rate Card */}
                  <div className="absolute left-[38%] top-[46%] z-30 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-xl border border-slate-100">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                      <TrendingUp className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-slate-900 font-mono tabular-nums leading-none">
                        78%
                      </p>
                      <p className="text-xs font-medium text-slate-500 mt-1">Placement Rate</p>
                    </div>
                  </div>

                  {/* Small accent icons from reference collage */}
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-[42%] z-40 flex h-11 w-11 rotate-6 items-center justify-center rounded-xl border-[3px] border-white bg-sky-600 text-white shadow-lg"
                  >
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute right-0 top-[48%] z-40 flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white bg-amber-400 text-white shadow-lg"
                  >
                    <Award className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Explore Our Departments Marquee */}
        <section id="departments" className="overflow-hidden bg-[#F8F9FC] py-10 border-b border-slate-200/80">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Explore Our Departments
            </h2>
            <p className="mt-1.5 text-sm text-slate-500">
              Click any department to view its programs, fees, instructors, and admission details.
            </p>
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
                      className="group w-[280px] bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:border-sky-400 hover:shadow-md focus:border-sky-600 focus:ring-2 focus:ring-sky-600/20 transition-all cursor-pointer"
                    >
                      <div className="h-12 w-12 shrink-0 rounded-xl bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors flex items-center justify-center">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1 text-left">
                        <p className="font-bold text-slate-900 group-hover:text-sky-700 transition-colors text-sm truncate">
                          {name}
                        </p>
                        <p className="text-xs text-slate-500 truncate mt-0.5">{shortDesc}</p>
                        <p className="text-[11px] font-semibold text-sky-600 mt-1.5 inline-flex items-center gap-1">
                          Explore courses
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section matching reference */}
        <AboutSection />

        {/* Full Courses & Industrial Attachment Catalog */}
        <div className="bg-white border-t border-slate-200/80">
          <CourseCatalog
            shortlist={shortlist}
            onToggleShortlist={handleToggleShortlist}
            onSelectCourseDetail={setDetailCourse}
            onRegisterCourse={handleRegisterCourse}
          />
        </div>

        {/* Online Registration Desk & Free Seminar Booking */}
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

        {/* Meet Our Faculty (Real 8 Instructors from Repo) */}
        <FacultySection />

        {/* FAQ Accordion */}
        <FaqSection />

        {/* Contact & Live Google Maps Location (Barishal & Barguna Switcher) */}
        <CampusMapSection />
        </>
        )}
      </main>

      <Footer
        onNavigateSection={navigateToHome}
        onSelectDepartment={navigateToDepartment}
      />

      <CourseDetailDrawer
        course={detailCourse}
        onClose={() => setDetailCourse(null)}
        onRegisterCourse={handleRegisterCourse}
      />
    </div>
  );
}
