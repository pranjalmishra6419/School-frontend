import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Users,
  GraduationCap,
  School,
  Building2,
  Bell,
  CalendarDays,
  ArrowRight,
  Award,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { ADMIN_URL, resolveMediaUrl } from '../api';

export default function HomePage({ data }) {
  const [slideIdx, setSlideIdx] = useState(0);

  const settings = data?.settings || {};
  const cms = data?.siteContent || {};
  const notices = data?.notices || [];
  const events = data?.events || [];
  const liveStats = data?.liveStats || {};
  const upcomingSession = data?.upcomingSession || '2027-2028';
  const slides = cms.heroSlides || [];

  const primaryColor = cms.uiConfig?.primaryColor || '#0B3B78';
  const accentColor = cms.uiConfig?.accentColor || '#F58B16';

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setSlideIdx((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  const activeSlide = slides[slideIdx] || {};

  return (
    <div className="bg-white">
      {/* 1. Hero Banner Carousel */}
      <section
        style={{ background: `linear-gradient(135deg, #072652, ${primaryColor}, #194E96)` }}
        className="relative overflow-hidden text-white"
      >
        {activeSlide.imageUrl && (
          <img
            src={resolveMediaUrl(activeSlide.imageUrl)}
            alt={activeSlide.title || 'School Banner'}
            className="absolute inset-0 h-full w-full object-cover opacity-35 transition-opacity duration-700"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#072652]/90 via-[#0B3B78]/75 to-transparent" />

        <div className="relative mx-auto flex min-h-[520px] max-w-7xl flex-col justify-center px-4 py-20">
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              {cms.uiConfig?.heroBadgeText || settings.schoolMotto || 'Holistic Global Education'}
            </span>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              {activeSlide.title || settings.schoolName || 'Shaping Tomorrow’s Global Leaders'}
            </h1>
            <p className="text-base font-medium leading-relaxed text-slate-200 sm:text-lg">
              {activeSlide.subtitle ||
                'Empowering students through academic excellence, character building, STEM labs, and global values.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={activeSlide.ctaLink?.startsWith('/') ? activeSlide.ctaLink : '/registration'}
                style={{ backgroundColor: accentColor }}
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold text-white shadow-lg hover:brightness-110"
              >
                {activeSlide.ctaText || `Register for ${upcomingSession}`} <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={`${ADMIN_URL}/login`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur hover:bg-white/20"
              >
                Student / Parent / Staff Portal
              </a>
            </div>
          </div>

          {slides.length > 1 && (
            <div className="mt-10 flex items-center gap-3">
              <button
                onClick={() => setSlideIdx((i) => (i - 1 + slides.length) % slides.length)}
                className="rounded-full border border-white/20 bg-white/15 p-2.5 hover:bg-white/25"
                aria-label="Previous slide"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <div className="flex gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlideIdx(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === slideIdx ? 'w-7 bg-amber-400' : 'w-2 bg-white/40'
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
                className="rounded-full border border-white/20 bg-white/15 p-2.5 hover:bg-white/25"
                aria-label="Next slide"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 2. Live Stats Ribbon */}
      <section className="border-b border-slate-200/80 bg-slate-50 py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 sm:grid-cols-4">
          {[
            { label: 'Active Students', value: `${liveStats.activeStudents || 0}+`, icon: Users, color: 'text-[#0B3B78]' },
            { label: 'Qualified Educators', value: `${liveStats.teachers || 0}+`, icon: GraduationCap, color: 'text-amber-600' },
            { label: 'Academic Grades', value: liveStats.classes || 0, icon: School, color: 'text-blue-700' },
            { label: 'Campuses', value: liveStats.campuses || 1, icon: Building2, color: 'text-emerald-700' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-xs hover:shadow-md"
              >
                <Icon className={`mx-auto h-7 w-7 ${stat.color}`} />
                <div className="mt-2 text-3xl font-extrabold text-[#0B3B78]">{stat.value}</div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. About & Leadership Preview */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
              About Our Institution
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B3B78]">
              {cms.about?.title || 'Excellence in Holistic Education'}
            </h2>
            <p className="text-sm font-medium leading-relaxed text-slate-600">{cms.about?.mission}</p>
            <p className="text-sm font-medium leading-relaxed text-slate-600">{cms.about?.vision}</p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {(cms.highlights || []).map((h, i) => (
                <div key={i} className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="text-2xl font-extrabold text-[#0B3B78]">{h.value}</div>
                  <div className="text-xs font-bold text-slate-600">{h.label}</div>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0B3B78] hover:underline"
              >
                Read Full Institutional Story & Campuses <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              {cms.about?.founderPhoto ? (
                <img
                  src={resolveMediaUrl(cms.about.founderPhoto)}
                  alt="Founder"
                  className="h-48 w-full rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-48 items-center justify-center rounded-xl bg-gradient-to-br from-[#0B3B78] to-[#1D63B8] text-amber-300">
                  <Award className="h-12 w-12" />
                </div>
              )}
              <h4 className="mt-3 text-base font-extrabold text-[#0B3B78]">{cms.about?.founderName || 'Founder'}</h4>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-600">
                “{cms.about?.founderMessage}”
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              {cms.about?.principalPhoto ? (
                <img
                  src={resolveMediaUrl(cms.about.principalPhoto)}
                  alt="Principal"
                  className="h-48 w-full rounded-xl object-cover"
                />
              ) : (
                <div className="flex h-48 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 text-slate-950">
                  <GraduationCap className="h-12 w-12" />
                </div>
              )}
              <h4 className="mt-3 text-base font-extrabold text-[#0B3B78]">{cms.about?.principalName || 'Principal'}</h4>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-600">
                “{cms.about?.principalMessage}”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Academic Pathways Preview */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">
                Steps to Excellence
              </span>
              <h2 className="mt-1 text-3xl font-extrabold text-[#0B3B78]">Academic Pathways</h2>
            </div>
            <Link
              to="/academics"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3B78] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E4A96]"
            >
              Explore Curriculum & Classes <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(cms.academicStages || []).map((st, idx) => (
              <div
                key={idx}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {st.imageUrl ? (
                  <img
                    src={resolveMediaUrl(st.imageUrl)}
                    alt={st.title}
                    className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center bg-gradient-to-br from-[#0B3B78] to-[#1D63B8] text-amber-300">
                    <School className="h-10 w-10" />
                  </div>
                )}
                <div className="p-5">
                  <div className="text-xs font-extrabold uppercase text-amber-600">{st.ageGroup}</div>
                  <h3 className="mt-1 text-lg font-extrabold text-[#0B3B78]">{st.title}</h3>
                  <p className="mt-2 text-xs font-medium leading-relaxed text-slate-600">{st.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Live Notices & Upcoming Events */}
      <section style={{ backgroundColor: primaryColor }} className="py-16 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 lg:grid-cols-2">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-300">
                <Bell className="h-5 w-5" />
                <h3 className="text-xl font-extrabold">Latest School Notices</h3>
              </div>
              <Link to="/gallery" className="text-xs font-bold text-amber-300 hover:underline">
                View All →
              </Link>
            </div>
            <div className="space-y-3">
              {notices.slice(0, 4).map((n) => (
                <div key={n._id} className="rounded-xl border border-white/15 bg-white/10 p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-amber-300">{n.title}</h4>
                    <span className="text-[11px] font-semibold text-slate-200">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-200">{n.message}</p>
                </div>
              ))}
              {notices.length === 0 && (
                <p className="text-xs text-slate-300">No active public notices.</p>
              )}
            </div>
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-300">
                <CalendarDays className="h-5 w-5" />
                <h3 className="text-xl font-extrabold">Upcoming Events</h3>
              </div>
              <Link to="/gallery" className="text-xs font-bold text-amber-300 hover:underline">
                Full Calendar →
              </Link>
            </div>
            <div className="space-y-3">
              {events.slice(0, 4).map((ev) => (
                <div key={ev._id} className="rounded-xl border border-white/15 bg-white/10 p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-white">{ev.title}</h4>
                    <span className="rounded-lg bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                      {new Date(ev.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-200">
                    {ev.venue} • {ev.description}
                  </p>
                </div>
              ))}
              {events.length === 0 && <p className="text-xs text-slate-300">No upcoming events.</p>}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery Preview & Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-600">Campus Life</span>
            <h2 className="mt-1 text-3xl font-extrabold text-[#0B3B78]">Photo Gallery Highlights</h2>
          </div>
          <Link to="/gallery" className="text-sm font-extrabold text-[#0B3B78] hover:underline">
            View Full Gallery →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {(cms.gallery || []).slice(0, 6).map((item, idx) => (
            <div key={idx} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-md">
              {item.imageUrl && (
                <img
                  src={resolveMediaUrl(item.imageUrl)}
                  alt={item.title}
                  className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                />
              )}
              <div className="p-4">
                <div className="text-xs font-extrabold uppercase text-amber-600">{item.category}</div>
                <div className="mt-0.5 font-extrabold text-[#0B3B78]">{item.title}</div>
              </div>
            </div>
          ))}
        </div>

        {(cms.testimonials || []).length > 0 && (
          <div className="mt-14">
            <h3 className="mb-5 text-center text-2xl font-extrabold text-[#0B3B78]">What Parents Say</h3>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {cms.testimonials.map((t, idx) => (
                <div key={idx} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  {t.photoUrl && (
                    <img
                      src={resolveMediaUrl(t.photoUrl)}
                      alt={t.name}
                      className="h-14 w-14 shrink-0 rounded-full border-2 border-amber-400 object-cover"
                    />
                  )}
                  <div>
                    <p className="text-sm italic font-medium text-slate-700">“{t.quote}”</p>
                    <div className="mt-2 text-sm font-extrabold text-[#0B3B78]">
                      — {t.name} <span className="text-xs font-semibold text-slate-500">({t.role})</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 7. Upcoming Session Student Registration CTA Banner */}
      <section className="bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 py-12 text-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center md:flex-row md:text-left">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-widest text-slate-900">
              Upcoming Academic Session {upcomingSession}
            </div>
            <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Online Student Registration is Now Open!
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-900/80">
              Verify your email via OTP and submit your student application directly to our admission desk.
            </p>
          </div>
          <Link
            to="/registration"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0B3B78] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg hover:bg-[#093267]"
          >
            <UserPlus className="h-4 w-4 text-amber-300" /> Apply for Student Registration
          </Link>
        </div>
      </section>
    </div>
  );
}
