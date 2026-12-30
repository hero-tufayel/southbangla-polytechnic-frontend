import { useState } from 'react';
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
import { HERO_MEDIA, type HeroImageSlot } from '../data/heroMedia';

interface HeroSectionProps {
  onAdmissionClick: () => void;
}

const FEATURES = [
  { prefix: '100%', label: 'Student Support', Icon: Users },
  { prefix: '', label: 'Live & Offline Classes', Icon: Monitor },
  { prefix: '', label: 'Government Certified', Icon: ShieldCheck },
  { prefix: '100%', label: 'Stipend', Icon: DollarSign },
];

function CollageImg({
  slot,
  className,
}: {
  slot: HeroImageSlot;
  className: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="h-full w-full bg-gradient-to-br from-[#0b192c] to-[#04a9ff]/80 flex items-center justify-center p-4 text-center">
        <span className="text-xs font-semibold text-white/90">{slot.alt}</span>
      </div>
    );
  }

  return (
    <img
      src={slot.src}
      alt={slot.alt}
      onError={() => setFailed(true)}
      className={className}
      referrerPolicy="no-referrer"
    />
  );
}

export function HeroSection({ onAdmissionClick }: HeroSectionProps) {
  return (
    <section className="overflow-hidden bg-white border-b border-[#d6dae7]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-10">
          {/* Left Column matching reference screenshot */}
          <div className="lg:col-span-6">
            {/* Soft cyan welcome badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-2 text-xs sm:text-sm font-semibold text-cyan-600">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Building Skills &amp; Innovation, Shaping Tomorrow SBPI</span>
            </div>

            {/* Bold 3-line display heading with cyan highlight */}
            <h1
              className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.12] tracking-tight text-[#0b192c]"
              style={{ textWrap: 'balance' }}
            >
              Developing Technical Skills,{' '}
              <span className="text-[#06b6d4]">Creating Career</span> Opportunities 2017
            </h1>

            {/* Dark navy description box */}
            <p className="mt-6 max-w-xl rounded-2xl bg-[#081329] p-5 sm:p-6 text-sm sm:text-base leading-7 text-slate-100 shadow-xl shadow-cyan-950/20">
              Build your future with quality technical education, practical training, and
              industry-focused skills. Learn from experienced instructors, develop real-world
              expertise, and prepare confidently for your professional career.
            </p>

            {/* Dual CTA buttons matching screenshot */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#courses"
                className="h-12 px-6 bg-gradient-to-r from-[#04a9ff] to-[#06b6d4] hover:from-[#0093e0] hover:to-[#0891b2] text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/25 transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Browse All Courses</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onAdmissionClick}
                className="h-12 px-6 bg-[#0b192c] hover:bg-[#121f35] text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 shadow-md transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap shrink-0"
              >
                <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Admission Form</span>
              </button>
            </div>

            {/* 2x2 unboxed feature items with cyan icon squares */}
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 max-w-xl">
              {FEATURES.map(({ prefix, label, Icon }) => (
                <div
                  key={label}
                  className="group flex items-center gap-3 rounded-xl py-1.5 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600 transition-colors group-hover:bg-cyan-500 group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-slate-800">
                    {prefix ? (
                      <>
                        <span className="font-bold text-cyan-600 font-mono tabular-nums">
                          {prefix}
                        </span>{' '}
                        {label}
                      </>
                    ) : (
                      label
                    )}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Exact 4-shape photo collage from screenshot */}
          <div className="lg:col-span-6 relative mx-auto w-full max-w-[580px]">
            <div className="relative h-[370px] sm:h-[450px] lg:h-[490px] w-full">
              {/* Top-left large rounded rectangle */}
              <div className="absolute left-[4%] top-[6%] z-10 h-[52%] w-[58%] overflow-hidden rounded-[26px] sm:rounded-[30px] shadow-lg bg-slate-100">
                <CollageImg
                  slot={HERO_MEDIA.main}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Top-right circle with white border */}
              <div className="absolute right-[1%] top-[2%] z-20 w-[34%] aspect-square overflow-hidden rounded-full border-[4px] sm:border-[5px] border-white shadow-lg bg-slate-100">
                <CollageImg
                  slot={HERO_MEDIA.circle}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Bottom-left rounded rectangle */}
              <div className="absolute bottom-[8%] left-[2%] z-20 h-[31%] w-[43%] overflow-hidden rounded-[22px] sm:rounded-[28px] shadow-lg bg-slate-100">
                <CollageImg
                  slot={HERO_MEDIA.bottomLeft}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Bottom-right hexagon */}
              <div
                className="absolute bottom-[1%] right-[2%] z-10 w-[47%] aspect-square overflow-hidden shadow-lg bg-slate-100"
                style={{
                  clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                }}
              >
                <CollageImg
                  slot={HERO_MEDIA.hexagon}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Floating blue tilted book icon */}
              <div
                aria-hidden="true"
                className="absolute left-[0%] top-[41%] z-40 flex h-10 w-10 sm:h-12 sm:w-12 -rotate-12 items-center justify-center rounded-xl border-[3px] border-white bg-[#1d63ff] text-white shadow-lg"
              >
                <BookOpen className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              {/* Floating cyan "Live Mentorship" pill */}
              <div className="absolute left-[6%] top-[55%] z-30 rounded-full bg-[#04a9ff] px-2.5 sm:px-3.5 py-1 text-[10px] sm:text-xs font-bold text-white shadow-md whitespace-nowrap">
                Live Mentorship
              </div>

              {/* Floating white "78% Placement Rate" card */}
              <div className="absolute left-[38%] top-[46%] z-30 flex items-center gap-2.5 sm:gap-3 rounded-2xl bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 shadow-xl border border-slate-100">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-500">
                  <TrendingUp className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-base sm:text-lg font-bold text-[#0b192c] font-mono tabular-nums leading-none">
                    78%
                  </p>
                  <p className="text-[10px] sm:text-xs font-medium text-slate-500 mt-1 whitespace-nowrap">
                    Placement Rate
                  </p>
                </div>
              </div>

              {/* Floating yellow award badge */}
              <div
                aria-hidden="true"
                className="absolute right-[0%] top-[45%] z-40 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border-[3px] border-white bg-amber-400 text-white shadow-lg"
              >
                <Award className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
