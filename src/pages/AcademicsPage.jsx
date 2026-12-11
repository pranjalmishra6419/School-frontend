import React from 'react';
import { Link } from 'react-router-dom';
import { School, CheckCircle2, ArrowRight, BookOpen, Cpu, Trophy } from 'lucide-react';
import { resolveMediaUrl } from '../api';
import { Reveal } from '../components/Reveal';

const LEARNING_APPROACH = [
  {
    icon: BookOpen,
    title: 'Clear Concept Teaching',
    desc: 'Every lesson focuses on understanding topics step by step with simple examples and regular practice.',
  },
  {
    icon: Cpu,
    title: 'Practical Labs & Computers',
    desc: 'Students learn Science, Mathematics, and Coding through real experiments and computer lab projects.',
  },
  {
    icon: Trophy,
    title: 'Regular Tests & Support',
    desc: 'Unit tests, homework feedback, and extra help sessions ensure no student is left behind.',
  },
];

export default function AcademicsPage({ data }) {
  const cms = data?.siteContent || {};
  const classes = data?.classes || [];
  const upcomingSession = data?.upcomingSession || '2027-2028';

  return (
    <div className="bg-white text-slate-800">
      <section className="border-b border-slate-200 bg-slate-50 py-14">
        <div className="site-container animate-hero-in">
          <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
            Academics
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
            Academic Pathways &amp; Class Structure
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Structured learning from Pre-Primary Montessori years up to Senior Secondary Board preparation.
          </p>
        </div>
      </section>

      <section className="site-container space-y-14 py-14">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {LEARNING_APPROACH.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/80 p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-md">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2D5B] text-amber-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-3.5 text-base font-bold text-[#0B2D5B]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div>
          <Reveal>
            <h2 className="mb-5 text-2xl font-bold text-[#0B2D5B]">Academic Stages</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {(cms.academicStages || []).map((st, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                  {st.imageUrl ? (
                    <div className="overflow-hidden">
                      <img
                        src={resolveMediaUrl(st.imageUrl)}
                        alt={st.title}
                        className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-44 items-center justify-center bg-slate-100 text-[#0B2D5B]">
                      <School className="h-12 w-12" />
                    </div>
                  )}
                  <div className="p-6">
                    <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                      {st.ageGroup}
                    </span>
                    <h3 className="mt-3 text-xl font-bold text-[#0B2D5B]">{st.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{st.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-[#0B2D5B]">
                  Classes Open for Admission ({upcomingSession})
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Live class and section details directly synced from the School ERP.
                </p>
              </div>
              <Link
                to="/registration"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B2D5B] px-5 py-2.5 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-[#133E7C]"
              >
                Apply for Admission <ArrowRight className="h-4 w-4 text-amber-400" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {classes.map((c) => (
                <div key={c._id} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:border-[#0B2D5B]/40">
                  <div className="flex items-center gap-2 font-semibold text-[#0B2D5B]">
                    <CheckCircle2 className="h-4 w-4 text-amber-600" /> {c.name}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-500">
                    Sections: {(c.sections || []).map((s) => s.name).join(', ') || 'A'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
