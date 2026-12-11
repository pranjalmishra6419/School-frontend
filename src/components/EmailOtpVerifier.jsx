import React, { useEffect, useState } from 'react';
import { Mail, ShieldCheck, CheckCircle2, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { publicApi } from '../api';
import { useToast } from './ToastContext';

export default function EmailOtpVerifier({
  email,
  onEmailChange,
  verified,
  onVerifiedChange,
  purpose = 'registration',
  label = 'Email Address (OTP Verification)',
}) {
  const toast = useToast();
  const [otpSent, setOtpSent] = useState(false);
  const [emailSentLive, setEmailSentLive] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [otp, setOtp] = useState('');
  const [previewOtp, setPreviewOtp] = useState('');
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const sendOtp = async () => {
    if (!email || !email.includes('@')) {
      return toast?.warning('Please enter a valid email address first');
    }
    setSending(true);
    setStatusMessage('');
    try {
      const { data } = await publicApi.post('/public/send-otp', { email, purpose });
      setOtpSent(true);
      setEmailSentLive(Boolean(data.emailSent));
      setPreviewOtp(data.previewOtp || '');
      setStatusMessage(data.message || '');
      setCooldown(30);
      toast?.success(data.message, data.emailSent ? 'OTP Sent' : 'OTP Generated');
    } catch (err) {
      const msg = err.response?.data?.message || 'Could not send OTP';
      setStatusMessage(msg);
      toast?.error(msg);
    } finally {
      setSending(false);
    }
  };

  const verifyOtp = async () => {
    if (!otp.trim() || otp.trim().length < 6) {
      return toast?.warning('Please enter the 6-digit OTP code');
    }
    setVerifying(true);
    try {
      const { data } = await publicApi.post('/public/verify-otp', { email, otp: otp.trim(), purpose });
      if (data.verified) {
        onVerifiedChange(true);
        setStatusMessage('Email verified successfully.');
        toast?.success('Email verified successfully!', 'Verified');
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'OTP verification failed';
      setStatusMessage(msg);
      toast?.error(msg);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-semibold text-[#0B2D5B]">{label}</label>
        {verified && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-medium text-emerald-800">
            <CheckCircle2 className="h-3.5 w-3.5" /> Email Verified
          </span>
        )}
      </div>

      <p className="text-xs leading-relaxed text-slate-600">
        Enter your Gmail or email address and click <strong>Send OTP</strong>. We will send a 6-digit verification code to your inbox.
      </p>

      <div className="flex flex-col gap-2.5 sm:flex-row">
        <div className="relative flex-1">
          <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="email"
            required
            disabled={verified}
            placeholder="parent.name@gmail.com"
            value={email}
            onChange={(e) => {
              onEmailChange(e.target.value);
              onVerifiedChange(false);
              setOtpSent(false);
              setEmailSentLive(false);
              setStatusMessage('');
              setOtp('');
              setPreviewOtp('');
              setCooldown(0);
            }}
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-800 focus:border-[#0B2D5B] focus:outline-none disabled:bg-slate-100"
          />
        </div>

        {!verified ? (
          <button
            type="button"
            disabled={sending || (otpSent && cooldown > 0)}
            onClick={sendOtp}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0B2D5B] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#133E7C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : otpSent ? <RefreshCw className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
            {sending ? 'Sending...' : otpSent ? (cooldown > 0 ? `Resend (${cooldown}s)` : 'Resend OTP') : 'Send OTP'}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              onVerifiedChange(false);
              setOtpSent(false);
              setEmailSentLive(false);
              setStatusMessage('');
              setOtp('');
              setCooldown(0);
            }}
            className="shrink-0 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Change Email
          </button>
        )}
      </div>

      {statusMessage && !verified && (
        <div
          className={`flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
            emailSentLive
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-amber-200 bg-amber-50 text-amber-900'
          }`}
        >
          {emailSentLive ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          )}
          <span>{statusMessage}</span>
        </div>
      )}

      {otpSent && !verified && (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3.5">
          {previewOtp && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              Preview OTP: <span className="font-mono text-sm font-semibold text-sky-700">{previewOtp}</span>
            </div>
          )}
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="Enter 6-digit OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 font-mono text-base font-semibold tracking-widest text-slate-800 focus:border-sky-500 focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              disabled={verifying}
              onClick={verifyOtp}
              className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-emerald-700 disabled:opacity-60"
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
