import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { COURSES, formatBdt } from '../data/courses';
import type { Course } from '../types/registration';

interface DiplomaSectionProps {
  onRegisterCourse: (course: Course) => void;
  onSelectCourseDetail: (course: Course) => void;
}

const DIPLOMA_IDS = [
  'pgd-cyber-security',
  'data-science-ai-diploma',
  'mern-diploma',
  'graphics-motion-diploma',
];

export function DiplomaSection({ onRegisterCourse, onSelectCourseDetail }: DiplomaSectionProps) {
  const diplomas = COURSES.filter((course) => DIPLOMA_IDS.includes(course.id));

  return (
    <section id="diplomas" className="w-full py-16 sm:py-20 bg-[#0b192c] text-white border-y border-slate-800">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#04a9ff] mb-2.5">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Career-Track Programs</span>
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Post Graduate &amp; Professional Diploma Programs
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Industry-recognized diploma tracks structured to take students from core fundamentals
              to production-grade engineering, portfolio projects, and job placement readiness.
            </p>
          </div>

          <a
            href="#courses"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-lg border border-slate-600 hover:border-[#04a9ff] hover:text-[#04a9ff] text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 w-fit"
          >
            Explore All Programs
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {diplomas.map((course) => (
            <article
              key={course.id}
              className="bg-[#121f35] border border-white/10 hover:border-[#04a9ff]/60 rounded-2xl p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{course.category}</span>
                  <span className="font-mono text-[#04a9ff] tabular-nums">{course.duration}</span>
                </div>

                <h3 className="mt-3.5 text-lg font-bold text-white leading-snug">
                  {course.title}
                </h3>

                <p className="mt-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-3">
                  {course.summary}
                </p>

                <ul className="mt-5 space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#04a9ff] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">
                      {course.totalClasses} classes · {course.projectsCount}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#04a9ff] shrink-0" aria-hidden="true" />
                    <span>Next batch: {course.nextBatchDate}</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="flex items-baseline gap-2 mb-4 tabular-nums">
                  <span className="font-mono text-xl font-bold text-white">
                    {formatBdt(course.campusFee)}
                  </span>
                  <span className="font-mono text-xs text-slate-400 line-through">
                    {formatBdt(course.regularFee)}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onRegisterCourse(course)}
                    className="flex-1 h-10 px-3 bg-[#04a9ff] hover:bg-[#0093e0] text-white text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Enroll Now
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectCourseDetail(course)}
                    className="h-10 px-3 border border-white/20 hover:border-[#04a9ff] text-slate-100 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Syllabus
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
