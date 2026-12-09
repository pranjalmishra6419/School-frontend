import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Phone, Mail, School, Menu, X, LogIn, Sparkles, UserPlus } from 'lucide-react';
import { ADMIN_URL, resolveMediaUrl } from '../api';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/academics', label: 'Academics' },
  { to: '/gallery', label: 'Gallery & Events' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ settings = {}, cms = {}, upcomingSession = '' }) {
  const [mobileMenu, setMobileMenu] = useState(false);
  const primaryColor = cms.uiConfig?.primaryColor || '#0B3B78';
  const accentColor = cms.uiConfig?.accentColor || '#F58B16';

  return (
    <>
      {/* Top Utility Bar */}
      <div style={{ backgroundColor: '#072652' }} className="px-4 py-2 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-4">
            {settings.phone && (
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Phone className="h-3.5 w-3.5 text-amber-400" /> {settings.phone}
              </span>
            )}
            {settings.email && (
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Mail className="h-3.5 w-3.5 text-amber-400" /> {settings.email}
              </span>
            )}
            {cms.uiConfig?.topBannerText && (
              <span className="hidden items-center gap-1.5 font-bold text-amber-300 lg:inline-flex">
                <Sparkles className="h-3.5 w-3.5" /> {cms.uiConfig.topBannerText}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2.5">
            {upcomingSession && (
              <Link
                to="/registration"
                className="hidden rounded-md bg-white/10 px-2.5 py-1 font-bold text-amber-300 hover:bg-white/20 sm:inline-block"
              >
                Admissions {upcomingSession}
              </Link>
            )}
            <a
              href={`${ADMIN_URL}/login`}
              style={{ backgroundColor: accentColor }}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-extrabold text-white shadow-sm hover:brightness-110"
            >
              <LogIn className="h-3.5 w-3.5" /> ERP / Portal Login
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 shadow-xs backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-3">
            {settings.schoolLogo ? (
              <img
                src={resolveMediaUrl(settings.schoolLogo)}
                alt="School Logo"
                className="h-12 w-12 rounded-xl border border-slate-100 object-contain p-0.5 shadow-2xs"
              />
            ) : (
              <div
                style={{ backgroundColor: primaryColor }}
                className="flex h-11 w-11 items-center justify-center rounded-xl text-amber-400 shadow"
              >
                <School className="h-6 w-6" />
              </div>
            )}
            <div>
              <div
                style={{ color: primaryColor }}
                className="text-base font-extrabold leading-tight sm:text-lg"
              >
                {settings.schoolName || 'School Institution'}
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                Session {settings.activeSessionName || '2026-2027'}
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1.5 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2 text-sm font-bold transition ${
                    isActive
                      ? 'bg-blue-50 text-[#0B3B78]'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-[#0B3B78]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/registration"
              style={{ backgroundColor: primaryColor }}
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:brightness-110"
            >
              <UserPlus className="h-4 w-4 text-amber-300" />
              Student Registration
            </Link>
          </nav>

          <button
            onClick={() => setMobileMenu((v) => !v)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="space-y-1.5 border-t bg-white px-4 py-4 text-sm font-bold lg:hidden">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenu(false)}
                className={({ isActive }) =>
                  `block rounded-xl px-3.5 py-2.5 ${
                    isActive ? 'bg-blue-50 text-[#0B3B78]' : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/registration"
              onClick={() => setMobileMenu(false)}
              style={{ backgroundColor: primaryColor }}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold text-white"
            >
              <UserPlus className="h-4 w-4 text-amber-300" /> Student Registration ({upcomingSession})
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
