import React, { useState } from 'react';
import { Bell, CalendarDays, ChevronLeft, ChevronRight, Image as ImageIcon, X } from 'lucide-react';
import { resolveMediaUrl } from '../api';
import { Reveal } from '../components/Reveal';

export default function GalleryEventsPage({ data }) {
  const cms = data?.siteContent || {};
  const notices = data?.notices || [];
  const events = data?.events || [];
  const gallery = cms.gallery || [];

  const [galleryCat, setGalleryCat] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  const categories = ['All', ...Array.from(new Set(gallery.map((g) => g.category).filter(Boolean)))];
  const filteredGallery = galleryCat === 'All' ? gallery : gallery.filter((g) => g.category === galleryCat);
  const lightbox = lightboxIdx >= 0 ? filteredGallery[lightboxIdx] : null;

  return (
    <div className="bg-white text-slate-800">
      <section className="border-b border-slate-200 bg-slate-50 py-14">
        <div className="site-container animate-hero-in">
          <span className="inline-block rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
            Campus Updates
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
            Gallery, Notices &amp; Events
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            View school photos, latest official circulars, and upcoming campus events.
          </p>
        </div>
      </section>

      <section className="site-container py-14">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-2xl font-bold text-[#0B2D5B]">Photo Gallery</h2>
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setGalleryCat(cat);
                    setLightboxIdx(-1);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    galleryCat === cat
                      ? 'bg-[#0B2D5B] text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredGallery.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center text-sm text-slate-500">
            <ImageIcon className="mx-auto mb-2 h-8 w-8 text-slate-400" />
            Photos added by the School Admin will appear here automatically.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item, idx) => (
              <Reveal key={idx} delay={idx * 60}>
                <div
                  onClick={() => item.imageUrl && setLightboxIdx(idx)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs transition hover:-translate-y-1 hover:shadow-md"
                >
                  {item.imageUrl && (
                    <div className="overflow-hidden">
                      <img
                        src={resolveMediaUrl(item.imageUrl)}
                        alt={item.title}
                        className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">{item.category}</div>
                    <div className="mt-0.5 font-semibold text-[#0B2D5B]">{item.title}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <div className="site-container grid grid-cols-1 gap-8 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
              <div className="mb-4 flex items-center gap-2 text-[#0B2D5B]">
                <Bell className="h-5 w-5 text-amber-600" />
                <h3 className="text-xl font-bold">Public Notices &amp; Circulars</h3>
              </div>
              <div className="space-y-3">
                {notices.map((n) => (
                  <div key={n._id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-semibold text-[#0B2D5B]">{n.title}</h4>
                      <span className="text-xs text-slate-400">
                        {new Date(n.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{n.message}</p>
                  </div>
                ))}
                {notices.length === 0 && <p className="text-sm text-slate-400">No active public notices.</p>}
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
              <div className="mb-4 flex items-center gap-2 text-[#0B2D5B]">
                <CalendarDays className="h-5 w-5 text-amber-600" />
                <h3 className="text-xl font-bold">Upcoming Events &amp; Holidays</h3>
              </div>
              <div className="space-y-3">
                {events.map((ev) => (
                  <div key={ev._id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                    <div className="flex items-center justify-between gap-2">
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
                {events.length === 0 && <p className="text-sm text-slate-400">No upcoming events.</p>}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {lightbox && (
        <div
          onClick={() => setLightboxIdx(-1)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
        >
          <div className="relative max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setLightboxIdx(-1)}
              className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-1.5 text-slate-800 shadow hover:bg-amber-400"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>
            {filteredGallery.length > 1 && (
              <>
                <button
                  onClick={() => setLightboxIdx((lightboxIdx - 1 + filteredGallery.length) % filteredGallery.length)}
                  className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#0B2D5B] shadow hover:bg-amber-400"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % filteredGallery.length)}
                  className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#0B2D5B] shadow hover:bg-amber-400"
                  aria-label="Next photo"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
            <img src={resolveMediaUrl(lightbox.imageUrl)} alt={lightbox.title} className="max-h-[75vh] w-full bg-slate-950 object-contain" />
            <div className="flex items-center justify-between p-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-700">{lightbox.category}</div>
                <div className="text-base font-bold text-[#0B2D5B]">{lightbox.title}</div>
              </div>
              <span className="text-xs font-semibold text-slate-400">
                {lightboxIdx + 1} / {filteredGallery.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
