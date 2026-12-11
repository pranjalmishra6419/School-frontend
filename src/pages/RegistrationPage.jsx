import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck, UserPlus, GraduationCap, FileText, ClipboardCheck } from 'lucide-react';
import { publicApi } from '../api';
import EmailOtpVerifier from '../components/EmailOtpVerifier';
import { useToast } from '../components/ToastContext';
import { Reveal } from '../components/Reveal';

const DOCUMENTS_CHECKLIST = [
  'Student Birth Certificate copy',
  'Two passport-size photos (Student & Parent)',
  'Previous School Transfer Certificate (Class II+)',
  'Last Academic Report Card',
  'Student & Parent ID Proof (Aadhaar)',
];

export default function RegistrationPage({ data }) {
  const classes = data?.classes || [];
  const upcomingSession = data?.upcomingSession || '2027-2028';
  const toast = useToast();

  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    applyingClass: '',
    dob: '',
    previousSchool: '',
    address: '',
    notes: '',
  });
  const [emailVerified, setEmailVerified] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (classes[0] && !form.applyingClass) {
      setForm((prev) => ({ ...prev, applyingClass: classes[0].name }));
    }
  }, [classes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!emailVerified) {
      return toast?.warning('Please verify your email address via OTP first');
    }
    setSubmitting(true);
    setSuccessMsg('');
    try {
      const res = await publicApi.post('/public/admission-enquiry', {
        ...form,
        applyingClass: form.applyingClass || classes[0]?.name || 'Class 1',
        sessionName: upcomingSession,
      });
      setSuccessMsg(res.data.message);
      toast?.success(res.data.message, 'Registration Submitted');
      setForm({
        studentName: '',
        parentName: '',
        phone: '',
        email: '',
        applyingClass: classes[0]?.name || 'Class 1',
        dob: '',
        previousSchool: '',
        address: '',
        notes: '',
      });
      setEmailVerified(false);
    } catch (err) {
      toast?.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800">
      <section className="border-b border-slate-200 bg-white py-14">
        <div className="site-container animate-hero-in">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-900">
            <GraduationCap className="h-4 w-4 text-amber-700" /> Students Only • Session {upcomingSession}
          </div>
          <h1 className="mt-3 text-3xl font-bold text-[#0B2D5B] sm:text-4xl">
            Online Student Registration ({upcomingSession})
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Verify your email via OTP and submit your registration request. You will immediately receive a confirmation
            email, and once the Super Admin accepts your application, your ERP login email &amp; auto-generated password
            will be sent to you.
          </p>
        </div>
      </section>

      <section className="site-container grid grid-cols-1 gap-8 py-12 lg:grid-cols-12">
        <Reveal className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-[#0B2D5B]">Student Registration Form</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Each student application requires a unique OTP-verified email address.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-[#0B2D5B]">
              Session: {upcomingSession}
            </div>
          </div>

          {successMsg && (
            <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
              <CheckCircle2 className="h-5 w-5 shrink-0" /> {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <EmailOtpVerifier
              email={form.email}
              onEmailChange={(email) => setForm({ ...form, email })}
              verified={emailVerified}
              onVerifiedChange={setEmailVerified}
              purpose="registration"
              label="Student / Parent Email (OTP Required)"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Student Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter student full name"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Parent / Guardian Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Father / Mother / Guardian name"
                  value={form.parentName}
                  onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Applying Class (Session {upcomingSession}) *
                </label>
                <select
                  required
                  value={form.applyingClass}
                  onChange={(e) => setForm({ ...form, applyingClass: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
                >
                  {classes.length > 0 ? (
                    classes.map((c) => (
                      <option key={c._id} value={c.name}>
                        {c.name}
                      </option>
                    ))
                  ) : (
                    <option value="Class 1">Class 1</option>
                  )}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Date of Birth</label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">Previous School (Optional)</label>
                <input
                  type="text"
                  placeholder="Previous school name"
                  value={form.previousSchool}
                  onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Residential Address</label>
              <input
                type="text"
                placeholder="Complete home address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Additional Notes</label>
              <textarea
                rows={3}
                placeholder="Any notes or transport request..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:border-[#0B2D5B] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-amber-600" />
              Portal login is activated only after Super Admin accepts your registration request.
            </div>

            <button
              type="submit"
              disabled={submitting || !emailVerified}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B2D5B] py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#133E7C] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4 text-amber-400" />}
              {submitting ? 'Submitting...' : `Submit Registration (${upcomingSession})`}
            </button>
          </form>
        </Reveal>

        <Reveal delay={120} className="space-y-5 lg:col-span-4">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-2 text-base font-bold text-[#0B2D5B]">
              <ClipboardCheck className="h-5 w-5 text-amber-600" /> Registration Steps
            </div>
            <p className="text-sm leading-relaxed text-slate-600">
              1. Verify your email with the 6-digit OTP.<br />
              2. Fill in student and parent details &amp; submit.<br />
              3. Receive confirmation email for your submission.<br />
              4. Once Super Admin accepts, receive your login email &amp; auto-generated password by mail.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs">
            <div className="flex items-center gap-2 text-base font-bold text-[#0B2D5B]">
              <FileText className="h-5 w-5 text-[#0B2D5B]" /> Documents for School Visit
            </div>
            <ul className="space-y-2 text-sm text-slate-600">
              {DOCUMENTS_CHECKLIST.map((doc) => (
                <li key={doc} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
