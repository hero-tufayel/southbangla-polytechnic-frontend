import { useEffect, useState } from 'react';
import { Mail, Phone, X } from 'lucide-react';
import { FACULTY_MEMBERS, type FacultyMember } from '../data/facultyAndFaq';

export function FacultySection() {
  const [selected, setSelected] = useState<FacultyMember | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section id="faculty" className="bg-[#F8F9FC] py-16 lg:py-20 border-t border-slate-200/80">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-semibold text-[#0093e0] mb-2">Our Faculty</p>
          <h2
            className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Meet Our Experienced Instructors
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Learn from dedicated instructors focused on practical lab sessions, real-world projects,
            and career readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FACULTY_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="group bg-white border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="p-5 flex flex-col items-center text-center">
                <div className="h-36 w-36 rounded-full overflow-hidden bg-slate-100 border-4 border-sky-50 mb-4 shrink-0">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-xs font-medium text-[#0093e0] mb-1">{member.subject}</p>
                <h3 className="text-lg font-bold text-slate-900 leading-snug">{member.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{member.designation}</p>
              </div>

              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => setSelected(member)}
                  className="w-full h-10 rounded-lg bg-[#0b192c] hover:bg-[#04a9ff] text-white text-sm font-semibold transition-colors duration-150 cursor-pointer"
                >
                  View Profile
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="faculty-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close faculty profile"
              className="absolute right-4 top-4 h-9 w-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-[#04a9ff] hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              <img
                src={selected.img}
                alt={selected.name}
                className="h-28 w-28 rounded-full object-cover object-top ring-4 ring-sky-50 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="text-center sm:text-left">
                <h3 id="faculty-modal-title" className="text-2xl font-bold text-slate-900">
                  {selected.name}
                </h3>
                <p className="mt-1 font-medium text-[#0093e0]">{selected.subject}</p>
                <p className="mt-0.5 text-sm text-slate-500">{selected.designation}</p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-[#F8F9FC] border border-slate-200/80 p-4">
                <p className="text-xs text-slate-500">Experience</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{selected.experience}</p>
              </div>
              <div className="rounded-xl bg-[#F8F9FC] border border-slate-200/80 p-4">
                <p className="text-xs text-slate-500">Education</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{selected.education}</p>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-bold text-slate-900">About Instructor</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{selected.bio}</p>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-bold text-slate-900">Core Skills</h4>
              <p className="mt-2 text-sm text-slate-600">{selected.skills.join(' · ')}</p>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-bold text-slate-900">Courses Taught</h4>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                {selected.courses.map((c) => (
                  <li key={c} className="px-3.5 py-2 rounded-lg bg-[#F8F9FC] border border-slate-200/70">
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {(selected.email || selected.phone) && (
              <div className="mt-6 pt-5 border-t border-slate-200 space-y-2 text-sm text-slate-700">
                <h4 className="text-sm font-bold text-slate-900">Contact</h4>
                {selected.email && (
                  <a
                    href={`mailto:${selected.email}`}
                    className="flex items-center gap-2 hover:text-[#0093e0] transition-colors w-fit"
                  >
                    <Mail className="h-4 w-4 text-slate-400" />
                    {selected.email}
                  </a>
                )}
                {selected.phone && (
                  <a
                    href={`tel:${selected.phone.replace(/[^\d+]/g, '')}`}
                    className="flex items-center gap-2 hover:text-[#0093e0] transition-colors font-mono tabular-nums w-fit"
                  >
                    <Phone className="h-4 w-4 text-slate-400" />
                    {selected.phone}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
