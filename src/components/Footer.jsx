import React from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  School,
  ArrowUpRight,
  ChevronRight,
  ArrowUp,
  ShieldCheck,
  GraduationCap,
} from 'lucide-react';
import { ADMIN_URL, resolveMediaUrl } from '../api';

const SocialIcon = ({ name }) => {
  const n = name.toLowerCase();
  if (n.includes('facebook')) {
    return (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V22h3.4z" />
      </svg>
    );
  }
  if (n.includes('instagram')) {
    return (
      <svg className="h-4 w-4 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (n.includes('youtube')) {
    return (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9L15.4 12 10 15.1z" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.9 3H21l-6.6 7.5L22 21h-5.9l-4.6-6-5.3 6H4l7.1-8.1L3.7 3H9.7l4.2 5.5L18.9 3zm-1 16.2h1.6L8 4.7H6.3l11.6 14.5z" />
    </svg>
  );
};

export default function Footer({ settings = {}, cms = {}, upcomingSession = '' }) {
  const socialLinks = Object.entries(cms.socialLinks || {}).filter(([, url]) => Boolean(url));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#071D3B] text-slate-300">
      {/* Top Gold-Navy Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#0B2D5B] via-amber-400 to-[#0B2D5B]" />

      {/* Top Admissions & Campus Strip */}
      <div className="border-b border-white/10 bg-[#0B2D5B]/90">
        <div className="site-container flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300 ring-1 ring-amber-400/30">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Admissions Open • Session {upcomingSession || '2027-2028'}
              </div>
              <div className="text-base font-semibold text-white">
                Looking for a nurturing, future-ready school for your child?
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/15"
            >
              Book Campus Visit
            </Link>
            <Link
              to="/registration"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-sm hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Apply Online Now <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="site-container grid grid-cols-1 gap-10 py-14 md:grid-cols-12">
        {/* Column 1: Brand Identity */}
        <div className="space-y-4 md:col-span-4">
          <div className="flex items-center gap-3.5">
            {settings.schoolLogo ? (
              <img
                src={resolveMediaUrl(settings.schoolLogo)}
                alt="School Logo"
                className="h-12 w-12 rounded-xl bg-white object-contain p-1 shadow"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#0B2D5B] shadow">
                <School className="h-6 w-6" />
              </div>
            )}
            <div>
              <h4 className="text-lg font-bold leading-snug text-white">
                {settings.schoolName || 'Global Montessori & Public School'}
              </h4>
              <p className="text-xs font-medium text-amber-300">
                {settings.schoolMotto || 'Holistic Education & Values'}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-300/90">
            {cms.uiConfig?.footerAbout ||
              'Helping every child learn with confidence through supportive teachers, modern labs, sports, and transparent communication with parents.'}
          </p>

          <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200">
            <ShieldCheck className="h-4 w-4 text-amber-400" />
            <span>OTP-Verified Admissions &amp; Digital ERP Campus</span>
          </div>

          {socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-2.5 pt-1">
              {socialLinks.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:-translate-y-0.5 hover:border-amber-400 hover:bg-amber-400 hover:text-slate-950"
                >
                  <SocialIcon name={name} />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Column 2: Explore */}
        <div className="space-y-3 md:col-span-2">
          <h5 className="text-xs font-bold uppercase tracking-widest text-amber-300">Explore School</h5>
          <ul className="space-y-2.5 text-sm">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About & Leadership' },
              { to: '/academics', label: 'Academics & Classes' },
              { to: '/gallery', label: 'Gallery & Notices' },
              { to: '/contact', label: 'Contact Helpdesk' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
                >
                  <ChevronRight className="h-3.5 w-3.5 text-amber-400/70 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300" />
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Portals & Admissions */}
        <div className="space-y-3 md:col-span-2">
          <h5 className="text-xs font-bold uppercase tracking-widest text-amber-300">Portals</h5>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link
                to="/registration"
                className="group inline-flex items-center gap-1.5 font-medium text-amber-300 hover:text-amber-200"
              >
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                <span>Registration {upcomingSession ? `(${upcomingSession})` : ''}</span>
              </Link>
            </li>
            <li>
              <a
                href={`${ADMIN_URL}/login`}
                className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5 text-amber-400/70 transition-transform group-hover:translate-x-0.5" />
                <span>Student / Parent Login</span>
              </a>
            </li>
            <li>
              <a
                href={`${ADMIN_URL}/login`}
                className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5 text-amber-400/70 transition-transform group-hover:translate-x-0.5" />
                <span>Faculty &amp; Admin ERP</span>
              </a>
            </li>
            <li>
              <Link
                to="/academics"
                className="group inline-flex items-center gap-1.5 text-slate-300 hover:text-white"
              >
                <ChevronRight className="h-3.5 w-3.5 text-amber-400/70 transition-transform group-hover:translate-x-0.5" />
                <span>Classes &amp; Pathways</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Campus Contact Card */}
        <div className="md:col-span-4">
          <div className="space-y-3.5 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xs">
            <h5 className="text-xs font-bold uppercase tracking-widest text-amber-300">Campus Helpdesk</h5>
            {settings.address && (
              <div className="flex items-start gap-3 text-sm">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                  <MapPin className="h-4 w-4" />
                </div>
                <span className="leading-relaxed text-slate-200">{settings.address}</span>
              </div>
            )}
            {settings.phone && (
              <div className="flex items-center gap-3 text-sm">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                  <Phone className="h-4 w-4" />
                </div>
                <a href={`tel:${settings.phone}`} className="font-medium text-slate-200 hover:text-amber-300">
                  {settings.phone}
                </a>
              </div>
            )}
            {settings.email && (
              <div className="flex items-center gap-3 text-sm">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                  <Mail className="h-4 w-4" />
                </div>
                <a href={`mailto:${settings.email}`} className="font-medium text-slate-200 hover:text-amber-300">
                  {settings.email}
                </a>
              </div>
            )}
            <div className="flex items-center gap-3 text-sm">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-amber-300">
                <Clock className="h-4 w-4" />
              </div>
              <span className="text-slate-300">
                {cms.uiConfig?.officeHours || 'Mon – Sat: 8:00 AM – 3:30 PM'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Session Bar */}
      <div className="border-t border-white/10 bg-[#05152C]">
        <div className="site-container flex flex-col items-center justify-between gap-3 py-4 text-xs text-slate-400 sm:flex-row">
          <div>
            © {new Date().getFullYear()}{' '}
            <span className="font-semibold text-slate-200">
              {settings.schoolName || 'School Portal'}
            </span>
            . All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span>
              Active Session:{' '}
              <strong className="text-slate-200">{settings.activeSessionName || '2026-2027'}</strong>
            </span>
            <span className="text-slate-600">|</span>
            <span>
              Admissions:{' '}
              <strong className="text-amber-300">{upcomingSession || '2027-2028'}</strong>
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              title="Back to Top"
              className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 font-semibold text-slate-200 hover:border-amber-400 hover:text-amber-300"
            >
              <ArrowUp className="h-3.5 w-3.5" /> Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
