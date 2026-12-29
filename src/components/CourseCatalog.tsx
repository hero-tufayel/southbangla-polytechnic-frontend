import { useMemo, useState } from 'react';
import { Bookmark, Search, ArrowRight, X } from 'lucide-react';
import { COURSE_CATEGORIES, COURSES, formatBdt } from '../data/courses';
import type { Course, CourseCategory, LearningMode } from '../types/registration';

interface CourseCatalogProps {
  shortlist: string[];
  onToggleShortlist: (courseId: string) => void;
  onSelectCourseDetail: (course: Course) => void;
  onRegisterCourse: (course: Course) => void;
}

const MODE_OPTIONS: Array<'All Modes' | LearningMode> = [
  'All Modes',
  'Campus (Barishal)',
  'Live Online',
];

function CourseMedia({ course }: { course: Course }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (course.image && !imgFailed) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 rounded-t-xl">
        <img
          src={course.image}
          alt={course.imageAlt ?? course.title}
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-[#04a9ff]/[0.05] border-b border-slate-200/70 p-6 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs font-mono text-slate-500">
        <span>{course.code}</span>
        <span>{course.duration}</span>
      </div>
      <div>
        <p
          className="text-lg font-bold tracking-tight text-slate-900 leading-snug line-clamp-2"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {course.accentLabel ?? course.category}
        </p>
        <p className="mt-1.5 text-xs text-slate-600">
          {course.totalClasses} classes · {course.projectsCount}
        </p>
      </div>
    </div>
  );
}

export function CourseCatalog({
  shortlist,
  onToggleShortlist,
  onSelectCourseDetail,
  onRegisterCourse,
}: CourseCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All Programs' | CourseCategory>(
    'All Programs'
  );
  const [selectedMode, setSelectedMode] = useState<'All Modes' | LearningMode>('All Modes');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSavedOnly, setShowSavedOnly] = useState(false);

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (showSavedOnly && !shortlist.includes(course.id)) return false;
      if (selectedCategory !== 'All Programs' && course.category !== selectedCategory) return false;
      if (selectedMode !== 'All Modes' && !course.modes.includes(selectedMode)) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q) ||
        course.modules.some((m) => m.title.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory, selectedMode, showSavedOnly, shortlist]);

  const hasActiveFilters =
    selectedCategory !== 'All Programs' ||
    selectedMode !== 'All Modes' ||
    searchQuery.trim().length > 0 ||
    showSavedOnly;

  const resetFilters = () => {
    setSelectedCategory('All Programs');
    setSelectedMode('All Modes');
    setSearchQuery('');
    setShowSavedOnly(false);
  };

  return (
    <section id="courses" className="py-16 lg:py-20 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200/80">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#0093e0] mb-2">Course Directory</p>
          <h2
            className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ fontFamily: 'var(--font-display)', textWrap: 'balance' }}
          >
            Career-focused programs built for practical outcomes
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Browse professional diplomas, mandatory polytechnic industrial attachments, job-focused
            certifications, and freelancing tracks offered on campus in Barishal and live online.
          </p>
        </div>

        <div className="w-full lg:w-80 relative">
          <Search
            className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses, skills, or codes"
            aria-label="Search courses"
            className="w-full h-11 pl-10 pr-9 bg-white border border-slate-300 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#04a9ff] focus:ring-2 focus:ring-[#04a9ff]/15 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Interactive Filter Controls */}
      <div className="py-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/60 rounded-lg w-fit max-w-full">
          {COURSE_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <label htmlFor="mode-filter" className="text-xs font-medium text-slate-500">
                Delivery mode:
              </label>
              <select
                id="mode-filter"
                value={selectedMode}
                onChange={(e) => setSelectedMode(e.target.value as 'All Modes' | LearningMode)}
                className="h-9 px-3 bg-white border border-slate-300 rounded-md text-xs sm:text-sm text-slate-800 focus:border-[#04a9ff] cursor-pointer"
              >
                {MODE_OPTIONS.map((mode) => (
                  <option key={mode} value={mode}>
                    {mode}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setShowSavedOnly((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 h-9 rounded-md border text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                showSavedOnly
                  ? 'border-[#04a9ff] bg-[#eaf6ff] text-[#0093e0]'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={showSavedOnly ? 'currentColor' : 'none'} />
              Saved ({shortlist.length})
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs sm:text-sm text-slate-500 tabular-nums">
            <span>
              Showing {filteredCourses.length} of {COURSES.length} programs
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[#0093e0] font-medium hover:underline cursor-pointer whitespace-nowrap shrink-0"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Course Grid */}
      {filteredCourses.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <h3 className="text-lg font-semibold text-slate-900">No courses match your filters</h3>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your search term or switching to another category or delivery mode.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 px-4 py-2 bg-[#04a9ff] text-white text-sm font-semibold rounded-lg hover:bg-[#0093e0] transition-colors cursor-pointer"
          >
            View all programs
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredCourses.map((course) => {
            const isSaved = shortlist.includes(course.id);
            return (
              <article
                key={course.id}
                className="group bg-white border border-slate-200/80 rounded-xl flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <CourseMedia course={course} />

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
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <h3
                      className="text-lg font-bold text-slate-900 leading-snug tracking-tight"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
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
                    className="flex-1 h-10 px-4 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Register
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCourseDetail(course)}
                    className="h-10 px-3.5 border border-slate-300 hover:border-slate-400 text-slate-800 text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Syllabus
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
