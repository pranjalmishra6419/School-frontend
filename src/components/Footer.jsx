import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, School } from 'lucide-react';
import { ADMIN_URL, resolveMediaUrl } from '../api';

export default function Footer({ settings = {}, cms = {}, upcomingSession = '' }) {
  const socialLinks = Object.entries(cms.socialLinks || {}).filter(([, url]) => Boolean(url));

  return (
    <footer className="bg-[#072652] px-4 pt-14 pb-8 text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-4">
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-3">
            {settings.schoolLogo ? (
              <img
                src={resolveMediaUrl(settings.schoolLogo)}
                alt="School Logo"
                className="h-12 w-12 rounded-xl bg-white object-contain p-1"
              />
            ) : (
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
                <School className="h-6 w-6" />
              </div>
            )}
            <div>
              <h4 className="text-lg font-extrabold text-white">
                {settings.schoolName || 'School Institution'}
              </h4>
              <p className="text-xs font-semibold text-amber-300">{settings.schoolMotto}</p>
            </div>
          </div>
          <p className="max-w-md text-xs font-medium leading-relaxed text-slate-300">
            {cms.uiConfig?.footerAbout ||
              'Empowering young minds through academic excellence, character values, modern STEM innovation, and global citizenship.'}
          </p>
          {socialLinks.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {socialLinks.map(([name, url]) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold capitalize text-amber-300 hover:bg-amber-400 hover:text-slate-950"
                >
                  {name}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-2.5 text-xs font-semibold">
          <h5 className="text-sm font-extrabold uppercase tracking-wider text-white">Quick Links</h5>
          <Link to="/" className="block hover:text-amber-300">Home</Link>
          <Link to="/about" className="block hover:text-amber-300">About & Leadership</Link>
          <Link to="/academics" className="block hover:text-amber-300">Academic Pathways</Link>
          <Link to="/gallery" className="block hover:text-amber-300">Gallery, Notices & Events</Link>
          <Link to="/registration" className="block text-amber-300 hover:underline">
            Student Registration {upcomingSession ? `(${upcomingSession})` : ''}
          </Link>
          <Link to="/contact" className="block hover:text-amber-300">Contact Campus Desk</Link>
          <a href={`${ADMIN_URL}/login`} className="block hover:text-amber-300">ERP / Portal Login</a>
        </div>

        <div className="space-y-2.5 text-xs font-medium">
          <h5 className="text-sm font-extrabold uppercase tracking-wider text-white">Campus Helpdesk</h5>
          {settings.address && (
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{settings.address}</span>
            </div>
          )}
          {settings.phone && (
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{settings.phone}</span>
            </div>
          )}
          {settings.email && (
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-amber-400" />
              <span>{settings.email}</span>
            </div>
          )}
          <div className="flex items-center gap-2 text-slate-300">
            <Clock className="h-4 w-4 shrink-0 text-amber-400" />
            <span>{cms.uiConfig?.officeHours || 'Mon – Sat: 8:00 AM – 3:30 PM'}</span>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-center text-xs font-medium text-slate-400">
        © {new Date().getFullYear()} {settings.schoolName || 'School ERP'}. All rights reserved.
      </div>
    </footer>
  );
}
