import React from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Briefcase,
  Building2,
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  HeartHandshake,
  Lightbulb,
  Globe2,
  ArrowRight,
  Stethoscope,
  Camera,
  Bus,
} from 'lucide-react';
import { resolveMediaUrl } from '../api';
import { Reveal } from '../components/Reveal';

const VALUES = [
  { icon: Lightbulb, title: 'Curiosity & Understanding', desc: 'We encourage students to ask questions and understand concepts clearly.' },
  { icon: ShieldCheck, title: 'Honesty & Discipline', desc: 'Students learn responsibility, respect, and good daily habits.' },
  { icon: HeartHandshake, title: 'Kindness & Teamwork', desc: 'A friendly campus culture where everyone helps and respects one another.' },
  { icon: Globe2, title: 'Future-Ready Skills', desc: 'Balanced focus on academics, computers, sports, and communication skills.' },
];

const SAFETY = [
  { icon: Camera, title: 'CCTV Campus', text: 'Classrooms, corridors, and gates are monitored for student safety.' },
  { icon: Stethoscope, title: 'Medical Room', text: 'First-aid care and regular student health checkups on campus.' },
  { icon: Bus, title: 'Safe Transport', text: 'Verified drivers and bus attendants on regular city routes.' },
  { icon: ShieldCheck, title: 'Student Support', text: 'Caring teachers and counselors who guide every student closely.' },
];

export default function AboutPage({ data }) {
  const cms = data?.siteContent || {};
  const settings = data?.settings || {};

  return (
    <div className="bg-white text-slate-800">
      <section className="border-b border-slate-200 bg-slate-50 py-14">
        <div className="site-container animate-hero-in">
          <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
            About {settings.schoolName || 'Our School'}
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
            {cms.about?.title || 'Excellence in Education, Rooted in Values'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Learn about our mission, vision, school leadership, campus safety, and career openings.
          </p>
        </div>
      </section>

      <section className="site-container space-y-14 py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#0B2D5B]">Who We Are</h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              At <span className="font-semibold text-[#0B2D5B]">{settings.schoolName || 'our school'}</span>, we believe
              good education should be clear, enjoyable, and practical. Our teachers work closely with each student from
              early classes through Senior Secondary to build strong fundamentals, confidence, and good character.
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              Through our School ERP portal, parents stay updated on attendance, homework, exam marks, and school
              notices—making home and school work together smoothly.
            </p>
          </Reveal>

          <Reveal delay={100} className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 border-l-4 border-l-[#0B2D5B] bg-slate-50 p-6">
              <h3 className="text-base font-bold text-[#0B2D5B]">Our Mission</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{cms.about?.mission}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 border-l-4 border-l-amber-500 bg-slate-50 p-6">
              <h3 className="text-base font-bold text-[#0B2D5B]">Our Vision</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{cms.about?.vision}</p>
            </div>
          </Reveal>
        </div>

        {(cms.highlights || []).length > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {cms.highlights.map((h, i) => (
              <Reveal key={i} delay={i * 70}>
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 text-center transition hover:-translate-y-0.5 hover:bg-white hover:shadow-md">
                  <div className="text-2xl font-bold text-[#0B2D5B] sm:text-3xl">{h.value}</div>
                  <div className="mt-1 text-xs font-semibold text-slate-600">{h.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <div>
          <Reveal>
            <h2 className="mb-5 text-2xl font-bold text-[#0B2D5B]">Our Core Values</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, idx) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} delay={idx * 70}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:-translate-y-1 hover:bg-white hover:shadow-md">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2D5B] text-amber-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-base font-bold text-[#0B2D5B]">{v.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{v.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div>
          <Reveal>
            <h2 className="mb-5 text-2xl font-bold text-[#0B2D5B]">Leadership Messages</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal delay={60}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:bg-white hover:shadow-md sm:flex-row">
                {cms.about?.founderPhoto ? (
                  <img
                    src={resolveMediaUrl(cms.about.founderPhoto)}
                    alt="Founder"
                    className="h-44 w-full shrink-0 rounded-xl object-cover sm:w-40"
                  />
                ) : (
                  <div className="flex h-44 w-full shrink-0 items-center justify-center rounded-xl bg-slate-200 text-[#0B2D5B] sm:w-40">
                    <Award className="h-12 w-12" />
                  </div>
                )}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Founder&apos;s Desk</div>
                  <h3 className="mt-0.5 text-lg font-bold text-[#0B2D5B]">{cms.about?.founderName || 'Founder'}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">“{cms.about?.founderMessage}”</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="flex h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition hover:bg-white hover:shadow-md sm:flex-row">
                {cms.about?.principalPhoto ? (
                  <img
                    src={resolveMediaUrl(cms.about.principalPhoto)}
                    alt="Principal"
                    className="h-44 w-full shrink-0 rounded-xl object-cover sm:w-40"
                  />
                ) : (
                  <div className="flex h-44 w-full shrink-0 items-center justify-center rounded-xl bg-slate-200 text-[#0B2D5B] sm:w-40">
                    <GraduationCap className="h-12 w-12" />
                  </div>
                )}
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Principal&apos;s Desk</div>
                  <h3 className="mt-0.5 text-lg font-bold text-[#0B2D5B]">{cms.about?.principalName || 'Principal'}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">“{cms.about?.principalMessage}”</p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
            <h2 className="mb-5 text-2xl font-bold text-[#0B2D5B]">Student Safety &amp; Care</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {SAFETY.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-sm">
                    <Icon className="h-5 w-5 text-[#0B2D5B]" />
                    <h4 className="mt-2.5 text-sm font-bold text-[#0B2D5B]">{s.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{s.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <h2 className="mb-5 text-2xl font-bold text-[#0B2D5B]">Our Campuses</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {(cms.campuses || []).map((c, idx) => (
              <Reveal key={idx} delay={idx * 90}>
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                  {c.imageUrl ? (
                    <div className="overflow-hidden">
                      <img
                        src={resolveMediaUrl(c.imageUrl)}
                        alt={c.name}
                        className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-44 items-center justify-center bg-slate-100 text-slate-400">
                      <Building2 className="h-12 w-12" />
                    </div>
                  )}
                  <div className="space-y-2 p-6">
                    <h3 className="text-lg font-bold text-[#0B2D5B]">{c.name}</h3>
                    <p className="flex items-center gap-1.5 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-amber-600" /> {c.address}
                    </p>
                    <p className="text-sm text-slate-600">{c.description}</p>
                    <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-slate-700">
                      {c.phone && (
                        <span className="inline-flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5 text-[#0B2D5B]" /> {c.phone}
                        </span>
                      )}
                      {c.email && (
                        <span className="inline-flex items-center gap-1">
                          <Mail className="h-3.5 w-3.5 text-[#0B2D5B]" /> {c.email}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {(cms.careers || []).filter((c) => c.isActive !== false).length > 0 && (
          <Reveal>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-2xl font-bold text-[#0B2D5B]">Career Openings</h2>
                <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-[#0B2D5B] hover:underline">
                  Contact School Desk <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {cms.careers
                  .filter((c) => c.isActive !== false)
                  .map((job, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-[#0B2D5B]/30">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 font-semibold text-[#0B2D5B]">
                          <Briefcase className="h-4 w-4 text-amber-600" /> {job.title}
                        </span>
                        <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-[#0B2D5B]">
                          {job.type}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-600">{job.description}</p>
                    </div>
                  ))}
              </div>
            </div>
          </Reveal>
        )}
      </section>
    </div>
  );
}
