import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Users,
  GraduationCap,
  School,
  Building2,
  Bell,
  CalendarDays,
  ArrowRight,
  Award,
  UserPlus,
  BookOpen,
  Cpu,
  ShieldCheck,
  Trophy,
  Globe2,
  Microscope,
  Library,
  Bus,
  CheckCircle2,
  Clock,
  FileCheck2,
  Quote,
  Megaphone,
} from 'lucide-react';
import { ADMIN_URL, resolveMediaUrl } from '../api';
import { AnimatedNumber, Reveal } from '../components/Reveal';

const WHY_CHOOSE_US = [
  {
    icon: BookOpen,
    title: 'Concept-Focused Teaching',
    desc: 'Teachers focus on clear concepts, real-life examples, and regular doubt-clearing instead of rote memorization.',
  },
  {
    icon: Cpu,
    title: 'Modern Science & Computer Labs',
    desc: 'Well-equipped Physics, Chemistry, Biology, Computer, and Robotics labs help students learn hands-on.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe & Caring Campus',
    desc: 'CCTV monitoring, clean classrooms, RO drinking water, trained medical staff, and careful gate entry.',
  },
  {
    icon: Globe2,
    title: 'Values & Leadership',
    desc: 'Students build discipline, respect, teamwork, public speaking, and leadership through assemblies and clubs.',
  },
  {
    icon: Trophy,
    title: 'Sports, Music & Arts',
    desc: 'Regular games, athletics, yoga, music, dance, and art classes ensure balanced physical and creative growth.',
  },
  {
    icon: FileCheck2,
    title: 'Connected Parent-Student ERP',
    desc: 'Check attendance, homework, exam schedules, marksheets, and digitally signed fee receipts online anytime.',
  },
];

const CAMPUS_HIGHLIGHTS = [
  {
    icon: Microscope,
    title: 'Smart Classrooms & Labs',
    text: 'Bright, airy rooms with digital teaching boards and practical science labs make daily lessons engaging.',
    points: ['Interactive Smart Boards', 'Science & Computer Labs', 'Personal Teacher Attention'],
  },
  {
    icon: Library,
    title: 'Library & Reading Room',
    text: 'A welcoming library filled with storybooks, reference guides, and study material builds reading habits.',
    points: ['Curated Book Collection', 'Quiet Study Commons', 'Weekly Reading Periods'],
  },
  {
    icon: Bus,
    title: 'Safe School Transport',
    text: 'Well-maintained buses with verified drivers and attendants cover major city routes with fixed timings.',
    points: ['Fixed City Bus Stops', 'Verified Drivers & Staff', 'First-Aid & Safety Checks'],
  },
];

const ADMISSION_STEPS = [
  {
    step: '01',
    title: 'Verify Your Email',
    desc: 'Enter your email on the Registration page and confirm it using the 6-digit OTP sent to your inbox.',
  },
  {
    step: '02',
    title: 'Submit Application',
    desc: 'Fill in student and parent details. A confirmation email confirms your registration request was submitted.',
  },
  {
    step: '03',
    title: 'Super Admin Review',
    desc: 'Our school admission desk verifies details and the Super Admin approves your application.',
  },
  {
    step: '04',
    title: 'Get Login Credentials',
    desc: 'Upon Super Admin acceptance, your ERP login email and auto-generated password arrive directly in your inbox.',
  },
];

const SIMPLE_FAQS = [
  {
    q: 'Which session are online admissions open for?',
    a: 'Online registration is open for the upcoming academic session shown on the Registration page across Pre-Primary to Senior Secondary classes.',
  },
  {
    q: 'Why do I need to verify my email with OTP before submitting?',
    a: 'Email OTP ensures your email is active so your submission receipt and Super Admin-approved login credentials reach your inbox safely.',
  },
  {
    q: 'When can a newly registered student log in to the ERP portal?',
    a: 'Students can sign in once the Super Admin accepts the registration request and sends the official login email and auto-generated password.',
  },
  {
    q: 'Can parents visit the campus before admission?',
    a: 'Yes, parents are welcome during campus office hours (Mon – Sat). Use the Contact page to send an enquiry or schedule a visit.',
  },
];

export default function HomePage({ data }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const settings = data?.settings || {};
  const cms = data?.siteContent || {};
  const notices = data?.notices || [];
  const events = data?.events || [];
  const liveStats = data?.liveStats || {};
  const upcomingSession = data?.upcomingSession || '2027-2028';
  const slides = cms.heroSlides || [];

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setSlideIdx((i) => (i + 1) % slides.length), 6500);
    return () => clearInterval(t);
  }, [slides.length]);

  const activeSlide = slides[slideIdx] || {};

  return (
    <div className="bg-white text-slate-800">
      {/* 1. Static Navy/Slate Hero Section with Smooth Entrance Animations */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20">
        <div className="site-container grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="animate-hero-in space-y-6 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-[#0B2D5B] shadow-2xs">
              <span>{cms.uiConfig?.heroBadgeText || settings.schoolMotto || 'Excellence in Education'}</span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-900">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-600" />
                Admissions {upcomingSession}
              </span>
            </div>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#0B2D5B] sm:text-5xl">
              {activeSlide.title || settings.schoolName || 'Shaping Confident Minds & Future Leaders'}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {activeSlide.subtitle ||
                'From early Montessori foundations to Senior Secondary excellence, we blend strong academics, moral values, and modern digital learning in a safe campus.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to={activeSlide.ctaLink?.startsWith('/') ? activeSlide.ctaLink : '/registration'}
                className="inline-flex items-center gap-2 rounded-xl bg-[#0B2D5B] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#133E7C] hover:shadow-md"
              >
                {activeSlide.ctaText || `Apply for ${upcomingSession}`}
                <ArrowRight className="h-4 w-4 text-amber-400" />
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-[#0B2D5B] hover:-translate-y-0.5 hover:border-[#0B2D5B]/40 hover:bg-slate-100/70"
              >
                Explore Academics
              </Link>
              <a
                href={`${ADMIN_URL}/login`}
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm font-semibold text-amber-900 hover:-translate-y-0.5 hover:bg-amber-100"
              >
                ERP Portal Login
              </a>
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setSlideIdx((i) => (i - 1 + slides.length) % slides.length)}
                  className="rounded-full border border-slate-300 bg-white p-2 text-[#0B2D5B] hover:border-[#0B2D5B] hover:bg-slate-50"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex gap-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlideIdx(i)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === slideIdx ? 'w-8 bg-[#0B2D5B]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                      }`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setSlideIdx((i) => (i + 1) % slides.length)}
                  className="rounded-full border border-slate-300 bg-white p-2 text-[#0B2D5B] hover:border-[#0B2D5B] hover:bg-slate-50"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Right Hero Visual Card */}
          <div className="animate-hero-in lg:col-span-6" style={{ animationDelay: '120ms' }}>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-lg sm:p-5">
              {activeSlide.imageUrl ? (
                <img
                  key={activeSlide.imageUrl}
                  src={resolveMediaUrl(activeSlide.imageUrl)}
                  alt={activeSlide.title || 'School Campus'}
                  className="animate-slide-fade h-72 w-full rounded-2xl object-cover sm:h-84"
                />
              ) : (
                <div className="flex h-72 items-center justify-center rounded-2xl bg-slate-100 text-[#0B2D5B]">
                  <School className="h-16 w-16" />
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-100 bg-slate-50 px-4 py-3.5">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Session {upcomingSession}
                  </div>
                  <div className="text-sm font-semibold text-[#0B2D5B]">
                    OTP-Verified Registration &amp; Parent ERP Portal
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <Clock className="h-4 w-4 text-[#0B2D5B]" />
                  <span>{cms.uiConfig?.officeHours || 'Mon – Sat: 8:00 AM – 3:30 PM'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Notice Ticker Bar */}
      {notices.length > 0 && (
        <div className="border-b border-slate-200 bg-[#0B2D5B] py-2.5 text-xs text-white">
          <div className="site-container flex items-center gap-3 overflow-hidden">
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-amber-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-950">
              <Megaphone className="h-3.5 w-3.5" /> Updates
            </span>
            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="animate-ticker gap-10 whitespace-nowrap">
                {[...notices, ...notices].map((n, i) => (
                  <Link
                    key={`${n._id}-${i}`}
                    to="/gallery"
                    className="inline-flex items-center gap-2 text-slate-100 hover:text-amber-300"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span className="font-semibold">{n.title}</span>
                    <span className="text-slate-300">— {n.message}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Animated Live Stats Strip (Consistent Static Colors) */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="site-container grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'Active Students', value: liveStats.activeStudents || 0, suffix: '+', icon: Users },
            { label: 'Qualified Faculty', value: liveStats.teachers || 0, suffix: '+', icon: GraduationCap },
            { label: 'Academic Classes', value: liveStats.classes || 0, suffix: '', icon: School },
            { label: 'Campuses', value: liveStats.campuses || 1, suffix: '', icon: Building2 },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={idx * 80}>
                <div className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:-translate-y-0.5 hover:border-[#0B2D5B]/30 hover:bg-white hover:shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#0B2D5B] text-amber-400 shadow-xs transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-[#0B2D5B]">
                      <AnimatedNumber value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs font-semibold text-slate-600">{stat.label}</div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. About & Leadership */}
      <section className="py-16">
        <div className="site-container grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <Reveal className="space-y-4 lg:col-span-6">
            <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
              About Our Institution
            </span>
            <h2 className="text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
              {cms.about?.title || 'Excellence in Education, Rooted in Values'}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              {cms.about?.mission ||
                'Our mission is to help every child become a kind, confident, and curious learner who enjoys both academics and real-world skills.'}
            </p>
            <p className="text-sm leading-relaxed text-slate-600">
              {cms.about?.vision ||
                'We aim to build a welcoming school community where teachers guide each student closely and parents stay informed at every step.'}
            </p>

            {(cms.highlights || []).length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4 lg:grid-cols-2">
                {cms.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-amber-400/70 hover:bg-white"
                  >
                    <div className="text-xl font-bold text-[#0B2D5B]">{h.value}</div>
                    <div className="text-xs font-medium text-slate-600">{h.label}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2D5B] hover:text-amber-700"
              >
                Read More About Our School &amp; Campuses <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
            <Reveal delay={100}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                {cms.about?.founderPhoto ? (
                  <img
                    src={resolveMediaUrl(cms.about.founderPhoto)}
                    alt="Founder"
                    className="h-48 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center rounded-xl bg-slate-100 text-[#0B2D5B]">
                    <Award className="h-12 w-12" />
                  </div>
                )}
                <div className="mt-3 text-xs font-bold uppercase tracking-wider text-amber-700">
                  Founder&apos;s Message
                </div>
                <h4 className="mt-0.5 text-base font-bold text-[#0B2D5B]">
                  {cms.about?.founderName || 'Founder'}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  “{cms.about?.founderMessage}”
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                {cms.about?.principalPhoto ? (
                  <img
                    src={resolveMediaUrl(cms.about.principalPhoto)}
                    alt="Principal"
                    className="h-48 w-full rounded-xl object-cover"
                  />
                ) : (
                  <div className="flex h-44 items-center justify-center rounded-xl bg-slate-100 text-[#0B2D5B]">
                    <GraduationCap className="h-12 w-12" />
                  </div>
                )}
                <div className="mt-3 text-xs font-bold uppercase tracking-wider text-amber-700">
                  Principal&apos;s Message
                </div>
                <h4 className="mt-0.5 text-base font-bold text-[#0B2D5B]">
                  {cms.about?.principalName || 'Principal'}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  “{cms.about?.principalMessage}”
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Why Parents Choose Us */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="site-container">
          <Reveal className="mb-10 max-w-2xl">
            <span className="inline-block rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-900">
              Why Choose Us
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
              Everything Your Child Needs Under One Roof
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Clear academics, supportive faculty, safe facilities, and transparent communication with parents.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 70}>
                  <div className="group h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:-translate-y-1 hover:border-[#0B2D5B]/30 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2D5B] text-amber-400 transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0B2D5B]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Academic Pathways */}
      <section className="py-16">
        <div className="site-container">
          <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
                Learning Stages
              </span>
              <h2 className="mt-2 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">Academic Pathways</h2>
            </div>
            <Link
              to="/academics"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0B2D5B] hover:border-[#0B2D5B] hover:bg-slate-50"
            >
              View All Classes <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(cms.academicStages || []).map((st, idx) => (
              <Reveal key={idx} delay={idx * 80}>
                <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                  {st.imageUrl ? (
                    <div className="overflow-hidden">
                      <img
                        src={resolveMediaUrl(st.imageUrl)}
                        alt={st.title}
                        className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="flex h-44 items-center justify-center bg-slate-100 text-[#0B2D5B]">
                      <School className="h-10 w-10" />
                    </div>
                  )}
                  <div className="p-5">
                    <div className="inline-block rounded-full bg-amber-100 px-3 py-0.5 text-xs font-semibold text-amber-900">
                      {st.ageGroup}
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-[#0B2D5B]">{st.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{st.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Campus Facilities */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="site-container">
          <Reveal className="mb-10 max-w-2xl">
            <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
              Campus Facilities
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
              Modern &amp; Student-Friendly Infrastructure
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {CAMPUS_HIGHLIGHTS.map((fac, idx) => {
              const Icon = fac.icon;
              return (
                <Reveal key={fac.title} delay={idx * 90}>
                  <div className="h-full rounded-2xl border border-slate-200 border-t-4 border-t-[#0B2D5B] bg-white p-6 shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-[#0B2D5B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#0B2D5B]">{fac.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{fac.text}</p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3">
                      {fac.points.map((p) => (
                        <li key={p} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-amber-600" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Live Notices & Upcoming Events */}
      <section className="py-16">
        <div className="site-container grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2 text-[#0B2D5B]">
                  <Bell className="h-5 w-5 text-amber-600" />
                  <h3 className="text-lg font-bold">Latest School Notices</h3>
                </div>
                <Link to="/gallery" className="text-xs font-semibold text-[#0B2D5B] hover:underline">
                  View All →
                </Link>
              </div>
              <div className="space-y-3">
                {notices.slice(0, 4).map((n) => (
                  <div
                    key={n._id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-[#0B2D5B]/30"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-[#0B2D5B]">{n.title}</h4>
                      <span className="text-xs font-medium text-slate-400">
                        {new Date(n.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{n.message}</p>
                  </div>
                ))}
                {notices.length === 0 && <p className="text-sm text-slate-500">No active public notices.</p>}
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full rounded-2xl border border-slate-200 bg-slate-50/80 p-6">
              <div className="mb-4 flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="flex items-center gap-2 text-[#0B2D5B]">
                  <CalendarDays className="h-5 w-5 text-amber-600" />
                  <h3 className="text-lg font-bold">Upcoming Events</h3>
                </div>
                <Link to="/gallery" className="text-xs font-semibold text-[#0B2D5B] hover:underline">
                  Full Calendar →
                </Link>
              </div>
              <div className="space-y-3">
                {events.slice(0, 4).map((ev) => (
                  <div
                    key={ev._id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-[#0B2D5B]/30"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-[#0B2D5B]">{ev.title}</h4>
                      <span className="rounded-md bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                        {new Date(ev.startDate).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">
                      {ev.venue} • {ev.description}
                    </p>
                  </div>
                ))}
                {events.length === 0 && <p className="text-sm text-slate-500">No upcoming events.</p>}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. 4-Step Admission Process */}
      <section className="border-y border-slate-200 bg-slate-50 py-16">
        <div className="site-container">
          <Reveal className="mb-10 max-w-2xl">
            <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
              Simple Admission Workflow
            </span>
            <h2 className="mt-2 text-2xl font-bold text-[#0B2D5B] sm:text-3xl">
              How Online Admission Works ({upcomingSession})
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ADMISSION_STEPS.map((s, idx) => (
              <Reveal key={s.step} delay={idx * 90}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition hover:-translate-y-1 hover:border-amber-400/70 hover:shadow-md">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B2D5B] text-sm font-bold text-amber-400">
                    {s.step}
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#0B2D5B]">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Gallery & Parent Reviews */}
      {((cms.gallery || []).length > 0 || (cms.testimonials || []).length > 0) && (
        <section className="py-16">
          <div className="site-container space-y-14">
            {(cms.gallery || []).length > 0 && (
              <div>
                <Reveal className="mb-6 flex items-end justify-between">
                  <div>
                    <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
                      Campus Life
                    </span>
                    <h2 className="mt-2 text-2xl font-bold text-[#0B2D5B]">Campus Photo Gallery</h2>
                  </div>
                  <Link to="/gallery" className="text-sm font-semibold text-[#0B2D5B] hover:underline">
                    View All Photos →
                  </Link>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {cms.gallery.slice(0, 6).map((item, idx) => (
                    <Reveal key={idx} delay={idx * 70}>
                      <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:shadow-md">
                        {item.imageUrl && (
                          <div className="overflow-hidden">
                            <img
                              src={resolveMediaUrl(item.imageUrl)}
                              alt={item.title}
                              className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          </div>
                        )}
                        <div className="p-4">
                          <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                            {item.category}
                          </div>
                          <div className="mt-0.5 font-semibold text-[#0B2D5B]">{item.title}</div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}

            {(cms.testimonials || []).length > 0 && (
              <div>
                <Reveal>
                  <h2 className="mb-6 text-2xl font-bold text-[#0B2D5B]">What Parents Say</h2>
                </Reveal>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {cms.testimonials.map((t, idx) => (
                    <Reveal key={idx} delay={idx * 100}>
                      <div className="relative flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:bg-white hover:shadow-md">
                        <Quote className="absolute right-5 top-5 h-6 w-6 text-amber-400/50" />
                        {t.photoUrl ? (
                          <img
                            src={resolveMediaUrl(t.photoUrl)}
                            alt={t.name}
                            className="h-12 w-12 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B2D5B] text-sm font-bold text-amber-400">
                            {(t.name || 'P')[0]}
                          </div>
                        )}
                        <div>
                          <p className="text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                          <div className="mt-2.5 text-sm font-semibold text-[#0B2D5B]">
                            {t.name} <span className="text-xs font-normal text-slate-500">• {t.role}</span>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 10. Simple FAQs */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="site-container max-w-4xl">
          <Reveal>
            <h2 className="mb-8 text-center text-2xl font-bold text-[#0B2D5B]">Frequently Asked Questions</h2>
          </Reveal>
          <div className="space-y-3">
            {SIMPLE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border transition ${
                    isOpen ? 'border-[#0B2D5B]/30 bg-white shadow-xs' : 'border-slate-200 bg-white/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0B2D5B] sm:text-base">{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0B2D5B] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-5 py-3.5 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Static Institutional CTA Banner */}
      <section className="bg-[#0B2D5B] py-14 text-white">
        <div className="site-container flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <Reveal>
            <div className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Upcoming Session {upcomingSession}
            </div>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              Online Student Registration is Now Open
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Verify your email with OTP, submit your request, and get login credentials on Super Admin approval.
            </p>
          </Reveal>
          <Link
            to="/registration"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-sm hover:-translate-y-0.5 hover:bg-amber-300"
          >
            <UserPlus className="h-4 w-4" /> Apply for Registration
          </Link>
        </div>
      </section>
    </div>
  );
}
