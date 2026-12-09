import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { publicApi } from '../api';
import EmailOtpVerifier from '../components/EmailOtpVerifier';
import { useToast } from '../components/ToastContext';

export default function ContactPage({ data }) {
  const settings = data?.settings || {};
  const cms = data?.siteContent || {};
  const toast = useToast();

  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [emailVerified, setEmailVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!emailVerified) {
      return toast?.warning('Please verify your email via OTP before sending message');
    }
    setSubmitting(true);
    try {
      const res = await publicApi.post('/public/contact', form);
      setSubmittedMsg(res.data.message);
      toast?.success(res.data.message, 'Message Sent');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setEmailVerified(false);
    } catch (err) {
      toast?.error(err.response?.data?.message || 'Failed to send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50">
      <section className="bg-gradient-to-r from-[#072652] via-[#0B3B78] to-[#194E96] px-4 py-14 text-white">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
            Campus Helpdesk
          </span>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
            {cms.uiConfig?.contactHeadline || 'Get in Touch With Our Campus Desk'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm font-medium text-blue-100">
            {cms.uiConfig?.contactSubtext ||
              'Have questions about admissions, academics, or campus visits? Verify your email and reach out directly.'}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-14 lg:grid-cols-5">
        {/* Contact Details */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <h3 className="text-lg font-extrabold text-[#0B3B78]">School Contact Information</h3>
            {settings.address && (
              <div className="flex items-start gap-3 text-sm font-medium text-slate-700">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <div>
                  <div className="text-xs font-extrabold uppercase text-slate-400">Main Campus</div>
                  <div>{settings.address}</div>
                </div>
              </div>
            )}
            {settings.phone && (
              <div className="flex items-start gap-3 text-sm font-medium text-slate-700">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <div>
                  <div className="text-xs font-extrabold uppercase text-slate-400">Phone</div>
                  <div>{settings.phone}</div>
                </div>
              </div>
            )}
            {settings.email && (
              <div className="flex items-start gap-3 text-sm font-medium text-slate-700">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
                <div>
                  <div className="text-xs font-extrabold uppercase text-slate-400">Email</div>
                  <div>{settings.email}</div>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3 text-sm font-medium text-slate-700">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" />
              <div>
                <div className="text-xs font-extrabold uppercase text-slate-400">Office Hours</div>
                <div>{cms.uiConfig?.officeHours || 'Mon – Sat: 8:00 AM – 3:30 PM'}</div>
              </div>
            </div>
          </div>

          {(cms.campuses || []).map((c, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs text-xs">
              <div className="text-sm font-extrabold text-[#0B3B78]">{c.name}</div>
              <div className="mt-1 font-medium text-slate-600">{c.address}</div>
              <div className="mt-1 font-bold text-slate-700">
                {c.phone} {c.email && `• ${c.email}`}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Form with OTP Email Verification */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-3">
          <h2 className="text-2xl font-extrabold text-[#0B3B78]">Send Us a Message</h2>
          <p className="mt-1 text-xs font-semibold text-slate-500">
            Verify your email via OTP so our helpdesk can reply directly to your inbox.
          </p>

          {submittedMsg && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-bold text-emerald-800">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> {submittedMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <EmailOtpVerifier
              email={form.email}
              onEmailChange={(email) => setForm({ ...form, email })}
              verified={emailVerified}
              onVerifiedChange={setEmailVerified}
              purpose="contact"
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Subject (e.g. Campus Visit, Fee Enquiry)"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
            />

            <textarea
              rows={4}
              required
              placeholder="Write your message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-3.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
            />

            <button
              type="submit"
              disabled={submitting || !emailVerified}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3B78] py-3 text-sm font-extrabold text-white shadow hover:bg-[#0E4A96] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {submitting ? 'Sending Message...' : 'Send Verified Message'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
