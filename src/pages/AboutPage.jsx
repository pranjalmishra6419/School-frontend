import React from 'react';
import { Award, Briefcase, Building2, GraduationCap, MapPin, Phone, Mail } from 'lucide-react';
import { resolveMediaUrl } from '../api';

export default function AboutPage({ data }) {
  const cms = data?.siteContent || {};
  const settings = data?.settings || {};

  return (
    <div className="bg-white">
      {/* Page Hero */}
      <section className="bg-gradient-to-r from-[#072652] via-[#0B3B78] to-[#194E96] px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
            About {settings.schoolName || 'Our Institution'}
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {cms.about?.title || 'Excellence in Education, Rooted in Values'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm font-medium text-blue-100">
            Discover our mission, vision, inspiring leadership, world-class campuses, and career opportunities.
          </p>
        </div>
      </section>

      {/* Mission, Vision & Highlights */}
      <section className="mx-auto max-w-7xl px-4 py-14 space-y-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/50 p-6">
            <h3 className="text-lg font-extrabold text-[#0B3B78]">Our Mission</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-slate-700">{cms.about?.mission}</p>
          </div>
          <div className="rounded-2xl border border-amber-100 bg-amber-50/60 p-6">
            <h3 className="text-lg font-extrabold text-[#0B3B78]">Our Vision</h3>
            <p className="mt-2 text-sm font-medium leading-relaxed text-slate-700">{cms.about?.vision}</p>
          </div>
        </div>

        {(cms.highlights || []).length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {cms.highlights.map((h, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-xs">
                <div className="text-3xl font-extrabold text-[#0B3B78]">{h.value}</div>
                <div className="mt-1 text-xs font-bold uppercase text-slate-500">{h.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Leadership */}
        <div>
          <h2 className="mb-6 text-2xl font-extrabold text-[#0B3B78]">Leadership Messages</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row">
              {cms.about?.founderPhoto ? (
                <img
                  src={resolveMediaUrl(cms.about.founderPhoto)}
                  alt="Founder"
                  className="h-44 w-full shrink-0 rounded-xl object-cover sm:w-40"
                />
              ) : (
                <div className="flex h-44 w-full shrink-0 items-center justify-center rounded-xl bg-[#0B3B78] text-amber-300 sm:w-40">
                  <Award className="h-12 w-12" />
                </div>
              )}
              <div>
                <div className="text-xs font-extrabold uppercase text-amber-600">Founder&apos;s Desk</div>
                <h3 className="mt-1 text-lg font-extrabold text-[#0B3B78]">{cms.about?.founderName || 'Founder'}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">
                  “{cms.about?.founderMessage}”
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row">
              {cms.about?.principalPhoto ? (
                <img
                  src={resolveMediaUrl(cms.about.principalPhoto)}
                  alt="Principal"
                  className="h-44 w-full shrink-0 rounded-xl object-cover sm:w-40"
                />
              ) : (
                <div className="flex h-44 w-full shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950 sm:w-40">
                  <GraduationCap className="h-12 w-12" />
                </div>
              )}
              <div>
                <div className="text-xs font-extrabold uppercase text-amber-600">Principal&apos;s Desk</div>
                <h3 className="mt-1 text-lg font-extrabold text-[#0B3B78]">{cms.about?.principalName || 'Principal'}</h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-slate-600">
                  “{cms.about?.principalMessage}”
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Campuses */}
        <div>
          <h2 className="mb-6 text-2xl font-extrabold text-[#0B3B78]">Our Campuses</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {(cms.campuses || []).map((c, idx) => (
              <div key={idx} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                {c.imageUrl ? (
                  <img src={resolveMediaUrl(c.imageUrl)} alt={c.name} className="h-60 w-full object-cover" />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-slate-100 text-slate-400">
                    <Building2 className="h-12 w-12" />
                  </div>
                )}
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-extrabold text-[#0B3B78]">{c.name}</h3>
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-amber-600" /> {c.address}
                  </p>
                  <p className="text-sm font-medium text-slate-600">{c.description}</p>
                  <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold text-slate-700">
                    {c.phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-[#0B3B78]" /> {c.phone}
                      </span>
                    )}
                    {c.email && (
                      <span className="inline-flex items-center gap-1">
                        <Mail className="h-3.5 w-3.5 text-[#0B3B78]" /> {c.email}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Careers */}
        {(cms.careers || []).filter((c) => c.isActive !== false).length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="mb-4 text-2xl font-extrabold text-[#0B3B78]">Current Career Openings</h2>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {cms.careers
                .filter((c) => c.isActive !== false)
                .map((job, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 font-extrabold text-[#0B3B78]">
                        <Briefcase className="h-4 w-4 text-amber-600" /> {job.title}
                      </span>
                      <span className="rounded-lg bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-[#0B3B78]">
                        {job.type}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-medium text-slate-600">{job.description}</p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
