import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, ShieldCheck, UserPlus, GraduationCap } from 'lucide-react';
import { publicApi } from '../api';
import EmailOtpVerifier from '../components/EmailOtpVerifier';
import { useToast } from '../components/ToastContext';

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
    <div className="bg-slate-50">
      <section className="bg-gradient-to-r from-[#072652] via-[#0B3B78] to-[#194E96] px-4 py-14 text-white">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold uppercase text-slate-950">
            <GraduationCap className="h-4 w-4" /> Students Only • Upcoming Session {upcomingSession}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Online Student Registration ({upcomingSession})
          </h1>
          <p className="mt-2 max-w-2xl text-sm font-medium text-blue-100">
            This registration portal is exclusively for upcoming academic session student admissions. Verify your
            email via OTP and submit your application directly to the School ERP Admission Desk.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#0B3B78]">Student Registration Application</h2>
              <p className="text-xs font-semibold text-slate-500">
                Duplicate emails are not permitted. Acceptance or rejection updates will be mailed to your verified email.
              </p>
            </div>
            <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-extrabold text-[#0B3B78]">
              Session: {upcomingSession} (Locked)
            </div>
          </div>

          {successMsg && (
            <div className="mb-5 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-800">
              <CheckCircle2 className="h-5 w-5 shrink-0" /> {successMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email OTP Verification + Duplicate Email Guard */}
            <EmailOtpVerifier
              email={form.email}
              onEmailChange={(email) => setForm({ ...form, email })}
              verified={emailVerified}
              onVerifiedChange={setEmailVerified}
              purpose="registration"
              label="Student / Parent Email (OTP Verification + Unique Email Check)"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">Student Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter student full name"
                  value={form.studentName}
                  onChange={(e) => setForm({ ...form, studentName: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">Parent / Guardian Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Father / Mother / Guardian name"
                  value={form.parentName}
                  onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">
                  Applying Class (Session {upcomingSession}) *
                </label>
                <select
                  required
                  value={form.applyingClass}
                  onChange={(e) => setForm({ ...form, applyingClass: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold focus:border-[#0B3B78] focus:outline-none"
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
                <label className="mb-1.5 block text-xs font-bold text-slate-700">Date of Birth</label>
                <input
                  type="date"
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold text-slate-700">Previous School (Optional)</label>
                <input
                  type="text"
                  placeholder="Previous school name"
                  value={form.previousSchool}
                  onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">Residential Address</label>
              <input
                type="text"
                placeholder="Complete address"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-slate-700">Additional Notes</label>
              <textarea
                rows={3}
                placeholder="Any notes or transport requirements..."
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="w-full rounded-xl border border-slate-300 p-3.5 text-sm font-medium focus:border-[#0B3B78] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-xs font-bold text-amber-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-amber-600" />
              Role: Student Registration Only • Academic Session: {upcomingSession}
            </div>

            <button
              type="submit"
              disabled={submitting || !emailVerified}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3B78] py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#0E4A96] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4 text-amber-300" />}
              {submitting ? 'Submitting Application...' : `Submit Student Registration (${upcomingSession})`}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
