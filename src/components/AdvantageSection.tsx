import {
  Briefcase,
  Compass,
  Globe,
  Headphones,
  Layers,
  Laptop,
  MessageSquare,
  Rocket,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';

const ADVANTAGES = [
  {
    title: 'Industry Focused Live Courses',
    description:
      'Every curriculum is crafted around current employer and marketplace requirements with practical project supervision from working trainers.',
    Icon: Laptop,
  },
  {
    title: 'Job & Internship Opportunities',
    description:
      'Dedicated career guidance connects diploma and industrial attachment graduates with local IT firms, ISPs, and technical enterprises.',
    Icon: Briefcase,
  },
  {
    title: 'Lifetime Mentor Support',
    description:
      'Continue getting technical feedback, troubleshooting guidance, and course review support even after completing your batch.',
    Icon: Headphones,
  },
  {
    title: 'Support for Freelance Work',
    description:
      'Learn portfolio presentation, client communication, proposal writing, and account readiness for global remote marketplaces.',
    Icon: Globe,
  },
  {
    title: 'Career & Interview Preparation',
    description:
      'Structured mock interviews, BTEB viva defense practice, CV reviews, and GitHub/Behance showcase sessions before graduation.',
    Icon: MessageSquare,
  },
  {
    title: 'Direct Lab Guidance',
    description:
      'Small batch sizes with individual workstations ensure every student works directly on software, hardware racks, or AutoCAD labs.',
    Icon: UserCheck,
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Choose Your Track',
    description:
      'Select from 18 career programs across Computer, Civil, Electrical, Digital Marketing, Office Applications, and Languages.',
    Icon: Compass,
  },
  {
    step: '02',
    title: 'Learn Live with Mentors',
    description:
      'Attend scheduled classroom sessions in Barishal or interactive live online classes with hands-on demonstrations.',
    Icon: Layers,
  },
  {
    step: '03',
    title: 'Build Practical Projects',
    description:
      'Complete real lab assignments, industrial logbooks, drafting blueprints, or live marketing campaigns for your portfolio.',
    Icon: ShieldCheck,
  },
  {
    step: '04',
    title: 'Get Hired & Grow',
    description:
      'Graduate with a government-ready certificate, polished CV, interview confidence, and ongoing faculty mentorship.',
    Icon: Rocket,
  },
];

export function AdvantageSection() {
  return (
    <>
      {/* The SBPI Advantage */}
      <section className="w-full py-16 lg:py-20 bg-[#f8faff] border-y border-[#d6dae7]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#0093e0] mb-2">Why Choose Us</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b192c]"
              style={{ textWrap: 'balance' }}
            >
              The South Bangla Polytechnic Advantage
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Everything you need to move confidently from classroom fundamentals to a technical
              career or freelance income.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVANTAGES.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="bg-white border border-[#d6dae7] rounded-2xl p-6 sm:p-7 hover:border-[#04a9ff]/60 transition-colors"
              >
                <div className="h-11 w-11 rounded-xl bg-[#eaf6ff] text-[#04a9ff] flex items-center justify-center mb-5">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-[#0b192c] leading-snug">{title}</h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Pathway */}
      <section className="w-full py-16 sm:py-20 bg-white border-b border-[#d6dae7]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold text-[#0093e0] mb-2">How It Works</p>
            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0b192c]"
              style={{ textWrap: 'balance' }}
            >
              Your 4-Step Pathway to Tech Career Success
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              A structured, outcome-driven learning journey built to take you from core skills to
              job readiness.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map(({ step, title, description, Icon }) => (
              <div
                key={step}
                className="bg-[#f8faff] border border-[#d6dae7] rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-sm font-bold text-[#04a9ff] tabular-nums">
                      Step {step}
                    </span>
                    <div className="h-9 w-9 rounded-lg bg-white border border-[#d6dae7] text-[#0b192c] flex items-center justify-center">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-[#0b192c] leading-snug">{title}</h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
