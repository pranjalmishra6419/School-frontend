import React from 'react';
import { Link } from 'react-router-dom';
import { School, CheckCircle2, ArrowRight } from 'lucide-react';
import { resolveMediaUrl } from '../api';

export default function AcademicsPage({ data }) {
  const cms = data?.siteContent || {};
  const classes = data?.classes || [];
  const upcomingSession = data?.upcomingSession || '2027-2028';

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-[#072652] via-[#0B3B78] to-[#194E96] px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
            Academic Excellence
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Academic Pathways & Class Wings</h1>
          <p className="mt-2 max-w-3xl text-sm font-medium text-blue-100">
            Structured learning from Montessori Pre-Primary through Senior Secondary Board preparation.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 space-y-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {(cms.academicStages || []).map((st, idx) => (
            <div
              key={idx}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              {st.imageUrl ? (
                <img src={resolveMediaUrl(st.imageUrl)} alt={st.title} className="h-56 w-full object-cover" />
              ) : (
                <div className="flex h-48 items-center justify-center bg-[#0B3B78] text-amber-300">
                  <School className="h-12 w-12" />
                </div>
              )}
              <div className="p-6">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-extrabold text-amber-900">
                  {st.ageGroup}
                </span>
                <h3 className="mt-3 text-xl font-extrabold text-[#0B3B78]">{st.title}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">{st.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Live Classes Offered */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-[#0B3B78]">
                Classes Available for Upcoming Registration ({upcomingSession})
              </h2>
              <p className="text-xs font-semibold text-slate-500">
                Live class & section structure synced directly from School ERP
              </p>
            </div>
            <Link
              to="/registration"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F58B16] px-5 py-2.5 text-xs font-extrabold text-white shadow hover:brightness-110"
            >
              Register Student <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {classes.map((c) => (
              <div key={c._id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center gap-2 font-extrabold text-[#0B3B78]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" /> {c.name}
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-500">
                  Sections: {(c.sections || []).map((s) => s.name).join(', ') || 'A'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
