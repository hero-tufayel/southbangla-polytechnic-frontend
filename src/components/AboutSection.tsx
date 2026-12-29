import { useState } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Globe,
  PhoneCall,
  UserCheck,
  Users,
  ArrowRight,
} from 'lucide-react';
import { ABOUT_STATS } from '../data/facultyAndFaq';
import { INSTITUTE_INFO } from '../data/courses';

const STAT_ICONS: Record<string, typeof Globe> = {
  campuses: Globe,
  partners: Award,
  alumni: Users,
  programs: BookOpen,
  mentors: UserCheck,
  hiring: Briefcase,
};

export function AboutSection() {
  const [imgOneError, setImgOneError] = useState(false);
  const [imgTwoError, setImgTwoError] = useState(false);

  return (
    <section id="about" className="bg-[#F8F9FC] py-14 md:py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-10 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 lg:p-9 shadow-sm">
          {/* Left Side Images matching reference */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl bg-slate-100 h-[240px] sm:h-[310px] lg:h-[350px]">
                <img
                  src={
                    imgOneError
                      ? '/src/assets/images/course_web_mern_1798476858141.jpg'
                      : '/assets/banner/techone.jpg'
                  }
                  alt="Students learning technical skills at South Bangla Polytechnic Institute"
                  onError={() => setImgOneError(true)}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              <a
                href={`tel:${INSTITUTE_INFO.hotline}`}
                className="flex min-h-[58px] items-center justify-center gap-2 rounded-lg bg-[#04a9ff] hover:bg-[#0093e0] px-3 text-center text-xs font-semibold text-white transition-colors"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="leading-tight">
                  Hotline Number
                  <br />
                  <span className="font-mono tabular-nums">{INSTITUTE_INFO.hotlineDisplay}</span>
                </span>
              </a>
            </div>

            <div className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl bg-slate-100 h-[240px] sm:h-[310px] lg:h-[350px]">
                <img
                  src={
                    imgTwoError
                      ? '/src/assets/images/course_networking_ccna_1798476858363.jpg'
                      : '/assets/banner/techtwo.jpg'
                  }
                  alt="Practical technical training session at South Bangla Polytechnic Institute"
                  onError={() => setImgTwoError(true)}
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="flex min-h-[58px] items-center justify-center gap-2.5 rounded-lg bg-[#0b192c] px-3 text-white">
                <span className="text-xl font-bold text-sky-400 font-mono tabular-nums">10+</span>
                <span className="text-[11px] font-medium leading-tight">
                  Years of Excellence
                  <br />
                  in Technical Skill Training
                </span>
              </div>
            </div>
          </div>

          {/* Right Side Content */}
          <div>
            <p className="text-xs font-semibold text-[#0093e0] mb-2">
              About South Bangla Polytechnic · Estd. {INSTITUTE_INFO.established}
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold leading-tight text-slate-900 tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Building Technical Skills for a Smarter &amp; Brighter Future
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600">
              South Bangla Polytechnic Institute, established in {INSTITUTE_INFO.established}, is
              committed to providing quality technical and vocational education in Bangladesh. The
              institute offers government-certified courses, professional diploma programs,
              industrial attachments, and practical skill-based training to prepare students for
              modern careers.
            </p>

            {/* 6 Stats Grid */}
            <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-5">
              {ABOUT_STATS.map((item) => {
                const Icon = STAT_ICONS[item.id] ?? Globe;
                return (
                  <div key={item.id} className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-[#eaf6ff] text-[#0093e0]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-lg sm:text-xl font-extrabold leading-tight text-[#0093e0] font-mono tabular-nums">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600 leading-tight">{item.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <a
              href="#faculty"
              className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#0093e0] hover:text-sky-800 transition-colors"
            >
              Meet Our Faculty &amp; Leadership
              <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
