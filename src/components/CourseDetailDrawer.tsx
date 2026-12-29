import { useEffect } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { formatBdt } from '../data/courses';
import type { Course } from '../types/registration';

interface CourseDetailDrawerProps {
  course: Course | null;
  onClose: () => void;
  onRegisterCourse: (course: Course) => void;
}

export function CourseDetailDrawer({
  course,
  onClose,
  onRegisterCourse,
}: CourseDetailDrawerProps) {
  useEffect(() => {
    if (!course) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full overflow-y-auto shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-mono text-slate-500">
                {course.code} · {course.category}
              </p>
              <h2
                id="course-drawer-title"
                className="text-lg font-bold text-slate-900 truncate"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Course Syllabus &amp; Schedule
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close syllabus panel"
              className="h-9 w-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            <div>
              <h3
                className="text-2xl font-bold text-slate-900 leading-snug tracking-tight"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {course.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{course.summary}</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-200 tabular-nums">
              <div>
                <p className="text-xs text-slate-500">Duration</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{course.duration}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Classes</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{course.totalClasses}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Projects</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{course.projectsCount}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Next Batch</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{course.nextBatchDate}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="p-4 bg-[#F7F8F7] border border-slate-200/80 rounded-lg">
                <p className="text-xs text-slate-500">Class Schedule</p>
                <p className="mt-1 font-medium text-slate-900">{course.schedule}</p>
                <p className="mt-1 text-xs text-slate-500">{course.modes.join(' · ')}</p>
              </div>
              <div className="p-4 bg-[#F7F8F7] border border-slate-200/80 rounded-lg">
                <p className="text-xs text-slate-500">Lead Instructor</p>
                <p className="mt-1 font-medium text-slate-900">{course.instructor}</p>
                <p className="mt-1 text-xs text-slate-500">{course.instructorRole}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-3">Curriculum Modules</h4>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {course.modules.map((mod, idx) => (
                  <div key={mod.title} className="p-4 bg-white">
                    <p className="text-sm font-semibold text-slate-900">
                      {String(idx + 1).padStart(2, '0')}. {mod.title}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                      {mod.topics.map((topic) => (
                        <li key={topic} className="flex items-center gap-2">
                          <CheckCircle2
                            className="h-3.5 w-3.5 text-[#0093e0] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">Career Outcomes</h4>
              <p className="text-sm text-slate-600">{course.careerOutcomes.join(' · ')}</p>
            </div>

            <div className="space-y-1.5 pb-4">
              <h4 className="text-sm font-bold text-slate-900">Prerequisites</h4>
              <p className="text-sm text-slate-600">{course.prerequisites}</p>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="tabular-nums">
            <span className="font-mono text-lg font-bold text-slate-950">
              {formatBdt(course.campusFee)}
            </span>
            {course.onlineFee && (
              <p className="text-xs text-slate-500">Online live: {formatBdt(course.onlineFee)}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRegisterCourse(course);
            }}
            className="h-11 px-6 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Enroll in This Course
          </button>
        </div>
      </div>
    </div>
  );
}
