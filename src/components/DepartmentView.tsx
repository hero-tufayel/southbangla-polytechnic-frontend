import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  GraduationCap,
  Phone,
  Wrench,
} from 'lucide-react';
import { COURSES, INSTITUTE_INFO, formatBdt } from '../data/courses';
import { DEPARTMENTS, type DepartmentInfo, type DepartmentSlug } from '../data/departments';
import { FACULTY_MEMBERS } from '../data/facultyAndFaq';
import type { Course } from '../types/registration';

interface DepartmentViewProps {
  department: DepartmentInfo;
  shortlist: string[];
  onToggleShortlist: (courseId: string) => void;
  onSelectCourseDetail: (course: Course) => void;
  onRegisterCourse: (course: Course) => void;
  onNavigateHome: (sectionId?: string) => void;
  onSelectDepartment: (slug: DepartmentSlug) => void;
}

function DeptCourseImage({ course }: { course: Course }) {
  const [failed, setFailed] = useState(false);

  if (course.image && !failed) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-slate-100">
        <img
          src={course.image}
          alt={course.imageAlt ?? course.title}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-[#04a9ff]/[0.05] border-b border-slate-200/70 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span>{course.code}</span>
        <span>{course.duration}</span>
      </div>
      <div>
        <p className="text-lg font-bold tracking-tight text-slate-900 leading-snug line-clamp-2">
          {course.accentLabel ?? course.category}
        </p>
        <p className="mt-1.5 text-xs text-slate-600">
          {course.totalClasses} classes · {course.projectsCount}
        </p>
      </div>
    </div>
  );
}

export function DepartmentView({
  department,
  shortlist,
  onToggleShortlist,
  onSelectCourseDetail,
  onRegisterCourse,
  onNavigateHome,
  onSelectDepartment,
}: DepartmentViewProps) {
  const DeptIcon = department.Icon;
  const deptCourses = COURSES.filter((course) => department.courseIds.includes(course.id));
  const deptFaculty = FACULTY_MEMBERS.filter((member) =>
    department.instructorIds.includes(member.id)
  );
  const lowestFee =
    deptCourses.length > 0 ? Math.min(...deptCourses.map((c) => c.campusFee)) : null;

  return (
    <div className="bg-[#F8F9FC] min-h-[75vh]">
      {/* Breadcrumb & Department Switcher */}
      <div className="bg-white border-b border-slate-200/80">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-500">
              <button
                type="button"
                onClick={() => onNavigateHome()}
                className="hover:text-[#0093e0] transition-colors cursor-pointer"
              >
                Home
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <button
                type="button"
                onClick={() => onNavigateHome('departments')}
                className="hover:text-[#0093e0] transition-colors cursor-pointer"
              >
                Departments
              </button>
              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span className="font-semibold text-slate-900">{department.name}</span>
            </nav>

            <button
              type="button"
              onClick={() => onNavigateHome('departments')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#0093e0] hover:text-[#0093e0] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to Home
            </button>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {DEPARTMENTS.map(({ slug, name, Icon }) => {
              const isActive = slug === department.slug;
              return (
                <a
                  key={slug}
                  href={`/departments/${slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectDepartment(slug);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 border transition-colors ${
                    isActive
                      ? 'bg-[#04a9ff] text-white border-[#04a9ff] shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#04a9ff]/60 hover:text-[#0093e0] hover:bg-[#eaf6ff]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {name}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Department Hero */}
      <section className="bg-[#0b192c] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-300 mb-4">
                <DeptIcon className="h-4 w-4" aria-hidden="true" />
                <span>Department · {department.shortDesc}</span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight"
                style={{ textWrap: 'balance' }}
              >
                {department.name}
              </h1>
              <p className="mt-2 text-base sm:text-lg font-medium text-sky-300">
                {department.tagline}
              </p>
              <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {department.overview}
              </p>

              <ul className="mt-6 space-y-2.5">
                {department.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                {deptCourses[0] && (
                  <button
                    type="button"
                    onClick={() => onRegisterCourse(deptCourses[0])}
                    className="h-12 px-6 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    Register in {department.name}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <a
                  href={`tel:${INSTITUTE_INFO.hotline}`}
                  className="h-12 px-5 border border-slate-600 hover:border-[#04a9ff] text-slate-100 text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  {INSTITUTE_INFO.hotlineDisplay}
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4 bg-white/[0.06] border border-white/10 rounded-2xl p-6">
                <div className="p-4 rounded-xl bg-white/[0.04]">
                  <p className="text-xs text-slate-400">Programs Offered</p>
                  <p className="mt-1.5 text-2xl sm:text-3xl font-bold font-mono tabular-nums text-white">
                    {deptCourses.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.04]">
                  <p className="text-xs text-slate-400">Duration Range</p>
                  <p className="mt-1.5 text-lg sm:text-xl font-bold text-white">
                    {department.durationRange}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.04]">
                  <p className="text-xs text-slate-400">Starting Campus Fee</p>
                  <p className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-sky-300">
                    {lowestFee !== null ? formatBdt(lowestFee) : 'Contact'}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.04]">
                  <p className="text-xs text-slate-400">Campus Location</p>
                  <p className="mt-1.5 text-sm font-semibold text-white leading-snug">
                    Barishal &amp; Online
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs in this department */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-slate-200/80">
          <div>
            <p className="text-xs font-semibold text-[#0093e0] mb-1.5">Department Programs</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Courses under {department.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateHome('courses')}
            className="text-sm font-semibold text-[#0093e0] hover:text-[#0093e0] inline-flex items-center gap-1 cursor-pointer w-fit"
          >
            View all institute courses
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {deptCourses.map((course) => {
            const isSaved = shortlist.includes(course.id);
            return (
              <article
                key={course.id}
                className="group bg-white border border-slate-200/80 rounded-xl flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <DeptCourseImage course={course} />

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3 text-xs text-slate-500 mb-2.5">
                      <span className="truncate">
                        {course.category} · {course.duration} · {course.totalClasses} classes
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleShortlist(course.id)}
                        aria-label={
                          isSaved
                            ? `Remove ${course.title} from saved list`
                            : `Save ${course.title}`
                        }
                        className={`p-1.5 rounded-md transition-colors cursor-pointer shrink-0 ${
                          isSaved
                            ? 'text-[#0093e0] bg-[#eaf6ff]'
                            : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug tracking-tight">
                      {course.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                      {course.summary}
                    </p>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-baseline justify-between gap-3">
                      <div className="tabular-nums">
                        <span className="font-mono text-lg font-semibold text-slate-950">
                          {formatBdt(course.campusFee)}
                        </span>
                        <span className="ml-2 font-mono text-xs text-slate-400 line-through">
                          {formatBdt(course.regularFee)}
                        </span>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Campus fee
                          {course.onlineFee ? ` · Online ${formatBdt(course.onlineFee)}` : ''}
                        </p>
                      </div>
                      <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
                        {course.seatsLeft} seats left
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 sm:pb-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onRegisterCourse(course)}
                    className="flex-1 h-10 px-4 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCourseDetail(course)}
                    className="h-10 px-3.5 border border-slate-300 hover:border-slate-400 text-slate-800 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    Syllabus
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Career Paths & Lab Facilities */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-xl bg-[#eaf6ff] text-[#0093e0] flex items-center justify-center">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Career Paths</h3>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {department.careerPaths.map((role) => (
                <li key={role} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0093e0] shrink-0" aria-hidden="true" />
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="h-10 w-10 rounded-xl bg-[#eaf6ff] text-[#0093e0] flex items-center justify-center">
                <Wrench className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Practical Lab Facilities</h3>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-700">
              {department.labFacilities.map((facility) => (
                <li key={facility} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#0093e0] shrink-0" aria-hidden="true" />
                  <span>{facility}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Assigned Department Faculty */}
        {deptFaculty.length > 0 && (
          <div className="mt-14">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-xs font-semibold text-[#0093e0] mb-1">Mentors</p>
                <h3 className="text-2xl font-bold text-slate-900">
                  Instructors in {department.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigateHome('faculty')}
                className="text-sm font-medium text-[#0093e0] hover:text-[#0093e0] cursor-pointer w-fit"
              >
                See all faculty →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {deptFaculty.map((member) => (
                <div
                  key={member.id}
                  className="bg-white border border-slate-200/80 rounded-2xl p-5 flex items-center gap-4"
                >
                  <img
                    src={member.img}
                    alt={member.name}
                    className="h-16 w-16 rounded-full object-cover object-top bg-slate-100 border border-slate-200 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 truncate">{member.name}</p>
                    <p className="text-xs font-medium text-[#0093e0] mt-0.5 truncate">
                      {member.designation}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{member.experience}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
