import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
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
import { COURSES } from './data/courses';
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
            {/* 1. Hero matching user's exact reference screenshot */}
            <HeroSection onAdmissionClick={() => scrollToAdmissions('course')} />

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
