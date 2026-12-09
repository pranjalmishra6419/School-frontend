import React, { useState } from 'react';
import { Bell, CalendarDays, Image as ImageIcon, X } from 'lucide-react';
import { resolveMediaUrl } from '../api';

export default function GalleryEventsPage({ data }) {
  const cms = data?.siteContent || {};
  const notices = data?.notices || [];
  const events = data?.events || [];
  const gallery = cms.gallery || [];

  const [galleryCat, setGalleryCat] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const categories = ['All', ...Array.from(new Set(gallery.map((g) => g.category).filter(Boolean)))];
  const filteredGallery = galleryCat === 'All' ? gallery : gallery.filter((g) => g.category === galleryCat);

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-r from-[#072652] via-[#0B3B78] to-[#194E96] px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
            Campus Life & Updates
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">Gallery, Notices & Events</h1>
          <p className="mt-2 max-w-3xl text-sm font-medium text-blue-100">
            Explore campus moments, official school circulars, and upcoming academic & cultural events.
          </p>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-extrabold text-[#0B3B78]">Campus Photo Gallery</h2>
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setGalleryCat(cat)}
                  className={`rounded-full px-4 py-1.5 text-xs font-extrabold ${
                    galleryCat === cat
                      ? 'bg-[#0B3B78] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredGallery.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm font-semibold text-slate-500">
            <ImageIcon className="mx-auto mb-2 h-8 w-8 text-slate-400" />
            Photos uploaded by Super Admin in the Website CMS appear here automatically.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item, idx) => (
              <div
                key={idx}
                onClick={() => item.imageUrl && setLightbox(item)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:shadow-lg"
              >
                {item.imageUrl && (
                  <img
                    src={resolveMediaUrl(item.imageUrl)}
                    alt={item.title}
                    className="h-60 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                )}
                <div className="p-4">
                  <div className="text-xs font-extrabold uppercase text-amber-600">{item.category}</div>
                  <div className="mt-0.5 font-extrabold text-[#0B3B78]">{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Notices & Events */}
      <section className="bg-slate-50 px-4 py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center gap-2 text-[#0B3B78]">
              <Bell className="h-5 w-5 text-amber-500" />
              <h3 className="text-xl font-extrabold">Public Notices & Circulars</h3>
            </div>
            <div className="space-y-3">
              {notices.map((n) => (
                <div key={n._id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-[#0B3B78]">{n.title}</h4>
                    <span className="text-[11px] font-bold text-slate-400">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-600">{n.message}</p>
                </div>
              ))}
              {notices.length === 0 && <p className="text-xs text-slate-400">No active public notices.</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex items-center gap-2 text-[#0B3B78]">
              <CalendarDays className="h-5 w-5 text-amber-500" />
              <h3 className="text-xl font-extrabold">Upcoming Events & Holidays</h3>
            </div>
            <div className="space-y-3">
              {events.map((ev) => (
                <div key={ev._id} className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-[#0B3B78]">{ev.title}</h4>
                    <span className="rounded-lg bg-amber-100 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-900">
                      {new Date(ev.startDate).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    {ev.venue} • {ev.description}
                  </p>
                </div>
              ))}
              {events.length === 0 && <p className="text-xs text-slate-400">No upcoming events.</p>}
            </div>
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
        >
          <div className="relative max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 rounded-full bg-white/90 p-1.5 text-slate-800 shadow"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={resolveMediaUrl(lightbox.imageUrl)} alt={lightbox.title} className="max-h-[75vh] w-full object-contain bg-slate-950" />
            <div className="p-4">
              <div className="text-xs font-extrabold uppercase text-amber-600">{lightbox.category}</div>
              <div className="text-base font-extrabold text-[#0B3B78]">{lightbox.title}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
