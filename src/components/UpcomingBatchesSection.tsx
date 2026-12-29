import { useMemo, useState } from 'react';
import { ArrowRight, Calendar, Clock, MapPin, Users } from 'lucide-react';
import { COURSES, formatBdt } from '../data/courses';
import type { Course } from '../types/registration';

interface UpcomingBatchesSectionProps {
  onRegisterCourse: (course: Course) => void;
  onSelectCourseDetail: (course: Course) => void;
}

type BatchFilter = 'all' | 'campus' | 'online';

const UPCOMING_BATCH_IDS = [
  'graphics-motion-diploma',
  'mern-diploma',
  'industrial-ccna-isp',
  'cyber-diploma',
  'computer-office-application',
  'digital-marketing-freelancing',
];

export function UpcomingBatchesSection({
  onRegisterCourse,
  onSelectCourseDetail,
}: UpcomingBatchesSectionProps) {
  const [filter, setFilter] = useState<BatchFilter>('all');

  const batchCourses = useMemo(() => {
    const base = COURSES.filter((c) => UPCOMING_BATCH_IDS.includes(c.id));
    if (filter === 'campus') {
      return base.filter((c) => c.modes.some((m) => m.includes('Campus')));
    }
    if (filter === 'online') {
      return base.filter((c) => c.modes.includes('Live Online'));
    }
    return base;
  }, [filter]);

  const campusCount = useMemo(
    () =>
      COURSES.filter(
        (c) => UPCOMING_BATCH_IDS.includes(c.id) && c.modes.some((m) => m.includes('Campus'))
      ).length,
    []
  );
  const onlineCount = useMemo(
    () =>
      COURSES.filter(
        (c) => UPCOMING_BATCH_IDS.includes(c.id) && c.modes.includes('Live Online')
      ).length,
    []
  );

  return (
    <section
      id="batches"
      className="py-14 lg:py-18 bg-gradient-to-b from-[#eaf6ff]/70 via-[#f1f8fe] to-[#eaf6ff]/50 border-y border-[#d6dae7]"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0093e0] mb-2">Admissions Open</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b192c]"
              style={{ textWrap: 'balance' }}
            >
              Upcoming Training Batches
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Reserve your seat for upcoming classroom cohorts in Barishal and live online batches.
              Small batch sizes ensure direct hands-on mentorship.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter upcoming batches by mode"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#d6dae7] rounded-lg w-fit shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'all'
                  ? 'bg-[#0b192c] text-white'
                  : 'text-slate-600 hover:text-[#0b192c]'
              }`}
            >
              All Batches ({UPCOMING_BATCH_IDS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'campus'}
              onClick={() => setFilter('campus')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'campus'
                  ? 'bg-[#0b192c] text-white'
                  : 'text-slate-600 hover:text-[#0b192c]'
              }`}
            >
              Campus ({campusCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'online'}
              onClick={() => setFilter('online')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filter === 'online'
                  ? 'bg-[#0b192c] text-white'
                  : 'text-slate-600 hover:text-[#0b192c]'
              }`}
            >
              Live Online ({onlineCount})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {batchCourses.map((course) => {
            const discountPct = Math.round(
              ((course.regularFee - course.campusFee) / course.regularFee) * 100
            );
            const hasOnline = course.modes.includes('Live Online');

            return (
              <article
                key={course.id}
                className="bg-white border border-[#d6dae7] rounded-2xl p-6 flex flex-col justify-between transition-shadow duration-200 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500 pb-4 border-b border-slate-100">
                    <span className="font-mono font-medium text-[#0b192c]">{course.code}</span>
                    <span className="font-semibold text-[#0093e0] tabular-nums">
                      {discountPct}% off early seat
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#0b192c] leading-snug line-clamp-2">
                    {course.title}
                  </h3>

                  <div className="mt-4 space-y-2 text-xs sm:text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#04a9ff] shrink-0" aria-hidden="true" />
                      <span>
                        Starts <strong className="text-[#0b192c]">{course.nextBatchDate}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#04a9ff] shrink-0" aria-hidden="true" />
                      <span className="truncate">{course.schedule}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#04a9ff] shrink-0" aria-hidden="true" />
                      <span>{hasOnline ? 'Campus & Live Online' : 'Barishal Campus'}</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <Users className="h-4 w-4 text-[#04a9ff] shrink-0" aria-hidden="true" />
                      <span>
                        {course.seatsLeft} seats left · {course.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-4 tabular-nums">
                    <div>
                      <span className="font-mono text-xl font-bold text-[#0b192c]">
                        {formatBdt(course.campusFee)}
                      </span>
                      <span className="ml-2 font-mono text-xs text-slate-400 line-through">
                        {formatBdt(course.regularFee)}
                      </span>
                    </div>
                    <span className="text-xs text-slate-500">Campus fee</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onRegisterCourse(course)}
                      className="flex-1 h-10 px-4 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Book Seat
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectCourseDetail(course)}
                      className="h-10 px-3.5 border border-[#d6dae7] hover:border-[#04a9ff] text-[#0b192c] text-sm font-medium rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Syllabus
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
