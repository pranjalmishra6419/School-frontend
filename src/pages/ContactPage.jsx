import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Loader2, CheckCircle2 } from 'lucide-react';
import { publicApi } from '../api';
import EmailOtpVerifier from '../components/EmailOtpVerifier';
import { useToast } from '../components/ToastContext';
import { Reveal } from '../components/Reveal';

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
    <div className="bg-slate-50 text-slate-800">
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="site-container animate-hero-in">
          <span className="inline-block rounded-full border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold text-[#0B2D5B]">
            Campus Helpdesk
          </span>
          <h1 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
            {cms.uiConfig?.contactHeadline || 'Get in Touch With Our Campus Desk'}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {cms.uiConfig?.contactSubtext ||
              'Have questions about admissions, classes, or campus visits? Verify your email and send us a message.'}
          </p>
        </div>
      </section>

      <section className="site-container grid grid-cols-1 gap-8 py-14 lg:grid-cols-12">
        <Reveal className="space-y-4 lg:col-span-5">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <h3 className="text-lg font-bold text-[#0B2D5B]">School Contact Information</h3>
            {settings.address && (
              <div className="flex items-start gap-3 text-sm text-slate-600">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                <div>
                  <div className="text-xs font-semibold text-slate-400">Address</div>
                  <div className="text-slate-800">{settings.address}</div>
                </div>
              </div>
            )}
            {settings.phone && (
              <div className="flex items-start gap-3 text-sm text-slate-600">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0B2D5B]" />
                <div>
                  <div className="text-xs font-semibold text-slate-400">Phone</div>
                  <div className="text-slate-800">{settings.phone}</div>
                </div>
              </div>
            )}
            {settings.email && (
              <div className="flex items-start gap-3 text-sm text-slate-600">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0B2D5B]" />
                <div>
                  <div className="text-xs font-semibold text-slate-400">Email</div>
                  <div className="text-slate-800">{settings.email}</div>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3 text-sm text-slate-600">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
              <div>
                <div className="text-xs font-semibold text-slate-400">Office Hours</div>
                <div className="text-slate-800">{cms.uiConfig?.officeHours || 'Mon – Sat: 8:00 AM – 3:30 PM'}</div>
              </div>
            </div>
          </div>

          {(cms.campuses || []).map((c, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-5 text-sm shadow-2xs">
              <div className="font-bold text-[#0B2D5B]">{c.name}</div>
              <div className="mt-1 text-xs text-slate-600">{c.address}</div>
              <div className="mt-1 text-xs font-semibold text-slate-700">
                {c.phone} {c.email && `• ${c.email}`}
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={100} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
          <h2 className="text-2xl font-bold text-[#0B2D5B]">Send Us a Message</h2>
          <p className="mt-1 text-sm text-slate-500">
            Verify your email via OTP so our school desk can reply to your inbox.
          </p>

          {submittedMsg && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Your Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
              />
            </div>

            <input
              type="text"
              required
              placeholder="Subject (e.g. Campus Visit, Fee Enquiry)"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
            />

            <textarea
              rows={4}
              required
              placeholder="Write your message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
            />

            <button
              type="submit"
              disabled={submitting || !emailVerified}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2D5B] py-3 text-sm font-semibold text-white hover:bg-[#133E7C] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 text-amber-400" />}
              {submitting ? 'Sending Message...' : 'Send Verified Message'}
            </button>
          </form>
        </Reveal>
      </section>
    </div>
  );
}
