import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Phone, Mail, School, Menu, X, LogIn, UserPlus, Sparkles } from 'lucide-react';
import { ADMIN_URL, resolveMediaUrl } from '../api';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/gallery', label: 'Gallery & Notices' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ settings = {}, cms = {}, upcomingSession = '' }) {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      {/* Static Institutional Navy Top Bar */}
      <div className="bg-[#071D3B] text-xs text-slate-200">
        <div className="site-container flex h-9 items-center justify-between gap-4 overflow-hidden whitespace-nowrap">
          <div className="flex items-center gap-5 overflow-hidden">
            {settings.phone && (
              <a
                href={`tel:${settings.phone}`}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:text-amber-300"
              >
                <Phone className="h-3.5 w-3.5 text-amber-400" />
                <span>{settings.phone}</span>
              </a>
            )}
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                className="hidden items-center gap-1.5 text-slate-200 hover:text-amber-300 sm:inline-flex"
              >
                <Mail className="h-3.5 w-3.5 text-amber-400" />
                <span>{settings.email}</span>
              </a>
            )}
            {cms.uiConfig?.topBannerText && (
              <span className="hidden items-center gap-1.5 truncate text-slate-300 lg:inline-flex">
                <Sparkles className="h-3 w-3 shrink-0 text-amber-400" />
                {cms.uiConfig.topBannerText}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {upcomingSession && (
              <Link
                to="/registration"
                className="hidden items-center gap-1 font-medium text-amber-300 hover:text-amber-200 sm:inline-flex"
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
                Admissions {upcomingSession}
              </Link>
            )}
            <a
              href={`${ADMIN_URL}/login`}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/10 px-3 py-1 font-medium text-white hover:bg-amber-400 hover:text-slate-950"
            >
              <LogIn className="h-3 w-3" />
              <span>ERP Login</span>
            </a>
          </div>
        </div>
      </div>

      {/* Crisp Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 shadow-2xs backdrop-blur-md">
        <div className="site-container flex h-17 items-center justify-between gap-4">
          <Link to="/" className="group flex items-center gap-3">
            {settings.schoolLogo ? (
              <img
                src={resolveMediaUrl(settings.schoolLogo)}
                alt="School Logo"
                className="h-11 w-11 rounded-xl border border-slate-200 bg-white object-contain p-0.5 transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B2D5B] text-amber-400 shadow-xs transition-transform duration-300 group-hover:scale-105">
                <School className="h-5 w-5" />
              </div>
            )}
            <div>
              <div className="text-base font-bold leading-tight tracking-tight text-[#0B2D5B] sm:text-lg">
                {settings.schoolName || 'Global Montessori & Public School'}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Academic Session {settings.activeSessionName || '2026-2027'}
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-slate-100 text-[#0B2D5B]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-[#0B2D5B]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full bg-amber-500" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
            <Link
              to="/registration"
              className="ml-3 inline-flex items-center gap-1.5 rounded-xl bg-[#0B2D5B] px-4.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:-translate-y-0.5 hover:bg-[#133E7C] hover:shadow-md"
            >
              <UserPlus className="h-4 w-4 text-amber-400" />
              <span>Apply Online</span>
            </Link>
          </nav>

          <button
            onClick={() => setMobileMenu((v) => !v)}
            className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenu && (
          <div className="site-container space-y-1 border-t border-slate-100 bg-white py-3 text-sm lg:hidden">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileMenu(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 font-semibold ${
                    isActive ? 'bg-slate-100 text-[#0B2D5B]' : 'text-slate-600 hover:bg-slate-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
              <Link
                to="/registration"
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-[#0B2D5B] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <UserPlus className="h-4 w-4 text-amber-400" /> Apply Online ({upcomingSession})
              </Link>
              <a
                href={`${ADMIN_URL}/login`}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-[#0B2D5B]"
              >
                <LogIn className="h-4 w-4" /> ERP Login
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
