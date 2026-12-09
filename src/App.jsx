import React, { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { publicApi } from './api';
import { ToastProvider } from './components/ToastContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AcademicsPage from './pages/AcademicsPage';
import GalleryEventsPage from './pages/GalleryEventsPage';
import ContactPage from './pages/ContactPage';
import RegistrationPage from './pages/RegistrationPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function AppShell() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    publicApi
      .get('/public/site-data')
      .then((res) => setData(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0B3B78] text-white">
        <div className="text-center">
          <div className="mx-auto mb-3 h-11 w-11 animate-spin rounded-full border-4 border-amber-400 border-t-transparent" />
          <p className="text-sm font-bold tracking-wide text-amber-200">Loading School Portal...</p>
        </div>
      </div>
    );
  }

  const settings = data?.settings || {};
  const cms = data?.siteContent || {};
  const upcomingSession = data?.upcomingSession || '2027-2028';

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <ScrollToTop />
      <Navbar settings={settings} cms={cms} upcomingSession={upcomingSession} />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage data={data} />} />
          <Route path="/about" element={<AboutPage data={data} />} />
          <Route path="/academics" element={<AcademicsPage data={data} />} />
          <Route path="/gallery" element={<GalleryEventsPage data={data} />} />
          <Route path="/contact" element={<ContactPage data={data} />} />
          <Route path="/registration" element={<RegistrationPage data={data} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer settings={settings} cms={cms} upcomingSession={upcomingSession} />
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ToastProvider>
  );
}
