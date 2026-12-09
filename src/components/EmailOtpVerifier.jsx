import React, { useState } from 'react';
import { Mail, ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';
import { publicApi } from '../api';
import { useToast } from './ToastContext';

export default function EmailOtpVerifier({
  email,
  onEmailChange,
  verified,
  onVerifiedChange,
  purpose = 'registration',
  label = 'Email Address (OTP Verification Required)',
}) {
  const toast = useToast();
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [previewOtp, setPreviewOtp] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const sendOtp = async () => {
    if (!email || !email.includes('@')) {
      return toast?.warning('Please enter a valid email / Gmail address first');
    }
    setSending(true);
    try {
      const { data } = await publicApi.post('/public/send-otp', { email, purpose });
      setOtpSent(true);
      setPreviewOtp(data.previewOtp || '');
      toast?.success(data.message, 'OTP Sent');
    } catch (err) {
      toast?.error(err.response?.data?.message || 'Could not send OTP');
    } finally {
      setSending(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp.trim()) return toast?.warning('Enter the 6-digit OTP first');
    setVerifying(true);
    try {
      const { data } = await publicApi.post('/public/verify-otp', { email, otp, purpose });
      if (data.verified) {
        onVerifiedChange(true);
        toast?.success('Email verified successfully!', 'Verified');
      }
    } catch (err) {
      toast?.error(err.response?.data?.message || 'OTP verification failed');
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-blue-200 bg-blue-50/50 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-xs font-extrabold uppercase tracking-wide text-[#0B3B78]">{label}</label>
        {verified && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-extrabold text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" /> Email Verified
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="email"
            required
            disabled={verified}
            placeholder="student.or.parent@gmail.com"
            value={email}
            onChange={(e) => {
              onEmailChange(e.target.value);
              onVerifiedChange(false);
              setOtpSent(false);
              setOtp('');
              setPreviewOtp('');
            }}
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm font-semibold focus:border-[#0B3B78] focus:outline-none disabled:bg-slate-100"
          />
        </div>

        {!verified ? (
          <button
            type="button"
            disabled={sending}
            onClick={sendOtp}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0B3B78] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#0E4A96] disabled:opacity-60"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
            {sending ? 'Sending...' : otpSent ? 'Resend OTP' : 'Send Email OTP'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onVerifiedChange(false);
              setOtpSent(false);
              setOtp('');
            }}
            className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50"
          >
            Change Email
          </button>
        )}
      </div>

      {otpSent && !verified && (
        <div className="space-y-2 pt-1">
          {previewOtp && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-900">
              Preview OTP (add GMAIL_USER & GMAIL_APP_PASSWORD in backend .env for live Gmail):{' '}
              <span className="font-mono text-sm font-extrabold text-[#0B3B78]">{previewOtp}</span>
            </div>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 font-mono text-sm font-extrabold tracking-widest focus:border-[#0B3B78] focus:outline-none"
            />
            <button
              type="button"
              disabled={verifying}
              onClick={verifyOtp}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-extrabold text-white hover:bg-emerald-700 disabled:opacity-60"
            >
              {verifying ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
              {verifying ? 'Verifying...' : 'Verify OTP'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
