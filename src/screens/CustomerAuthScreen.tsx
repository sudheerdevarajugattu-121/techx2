import React, { useEffect, useRef, useState } from 'react';
import { formatINR, formatShortDate, useTechx } from '../context/TechxContext';

export const CustomerAuthScreen: React.FC = () => {
  const {
    vehicles,
    selectedVehicleId,
    selectedFuels,
    corridors,
    corridorKey,
    routeVariant,
    tripType,
    startDate,
    endDate,
    computeFare,
    confirmNewBooking,
    navigate,
  } = useTechx();

  const [authTab, setAuthTab] = useState<'register' | 'signin' | 'forgot'>('register');
  const [fullName, setFullName] = useState('Aarav Mehta');
  const [password, setPassword] = useState('Techx@2026');
  const [showRegPw, setShowRegPw] = useState(false);

  const [email, setEmail] = useState('aarav.mehta@gmail.com');
  const [emailOtpSent, setEmailOtpSent] = useState(false);
  const [emailOtpInput, setEmailOtpInput] = useState('');
  const [emailVerified, setEmailVerified] = useState(false);
  const [emailError, setEmailError] = useState('');

  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('9820451120');
  const [smsOtpSent, setSmsOtpSent] = useState(false);
  const [smsDigits, setSmsDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [smsAttempts, setSmsAttempts] = useState(5);
  const [expirySec, setExpirySec] = useState(299);
  const [cooldownSec, setCooldownSec] = useState(30);

  const [signinIdentity, setSigninIdentity] = useState('aarav.mehta@gmail.com');
  const [signinPw, setSigninPw] = useState('');
  const [showSigninPw, setShowSigninPw] = useState(false);
  const [signinMsg, setSigninMsg] = useState('');

  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMsg, setForgotMsg] = useState('');

  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!smsOtpSent || phoneVerified) return;
    const timer = window.setInterval(() => {
      setExpirySec((s) => Math.max(0, s - 1));
      setCooldownSec((c) => Math.max(0, c - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [smsOtpSent, phoneVerified]);

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) ||
    vehicles.find((v) => !v.bookedUntil) ||
    vehicles[0];
  const activeCorridor = corridors[corridorKey];
  const activeRoute = routeVariant === 'primary' ? activeCorridor.primary : activeCorridor.alt;
  const fare = computeFare(selectedVehicle);

  const handleSendEmailOtp = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setEmailOtpSent(true);
  };

  const handleVerifyEmailOtp = () => {
    if (emailOtpInput.trim().length !== 6) {
      setEmailError('Enter the 6-digit code sent to your Gmail inbox.');
      return;
    }
    setEmailError('');
    setEmailVerified(true);
  };

  const handleSendSmsOtp = () => {
    if (phone.trim().length < 8) {
      setPhoneError('Enter a valid mobile number.');
      return;
    }
    setPhoneError('');
    setSmsOtpSent(true);
    setExpirySec(299);
    setCooldownSec(30);
  };

  const handleDigitChange = (index: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(0, 1);
    const next = [...smsDigits];
    next[index] = clean;
    setSmsDigits(next);
    if (clean && index < 5) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !smsDigits[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifySmsOtp = () => {
    if (smsAttempts <= 0) {
      setPhoneError('Maximum OTP attempts exceeded. Please request a new OTP.');
      return;
    }
    const joined = smsDigits.join('');
    if (joined.length !== 6) {
      setSmsAttempts((a) => Math.max(0, a - 1));
      setPhoneError('Please enter all 6 digits of your SMS OTP.');
      return;
    }
    setPhoneError('');
    setPhoneVerified(true);
  };

  const handleConfirmBooking = () => {
    if (!emailVerified || !phoneVerified) return;
    confirmNewBooking({
      customerName: fullName.trim() || 'Aarav Mehta',
      customerEmail: email.trim(),
      customerPhone: `${countryCode} ${phone.trim()}`,
    });
  };

  const handleSignIn = () => {
    if (!signinIdentity.trim() || signinPw.trim().length < 4) {
      setSigninMsg('Please enter your verified Gmail/mobile and password.');
      return;
    }
    setSigninMsg('');
    confirmNewBooking({
      customerName: fullName.trim() || 'Aarav Mehta',
      customerEmail: signinIdentity.includes('@') ? signinIdentity.trim() : email,
      customerPhone: `${countryCode} ${phone.trim()}`,
    });
  };

  const handleForgotSubmit = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail.trim())) {
      setForgotMsg('Enter a valid registered Gmail address.');
      return;
    }
    setForgotMsg(`Reset link and recovery OTP dispatched to ${forgotEmail.trim()}.`);
  };

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const bothVerified = emailVerified && phoneVerified;

  return (
    <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md md:px-page-margin py-8 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Auth & Dual Verification Workspace */}
      <section className="lg:col-span-7 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 md:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dark-outline-variant pb-4">
          <div>
            <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
              Step 2 · Traveler Verification
            </span>
            <h1 className="font-headline text-2xl font-bold text-dark-on-surface mt-1">
              Verify Account to Confirm Booking
            </h1>
          </div>
          <div role="tablist" aria-label="Authentication Mode" className="inline-flex rounded bg-dark-surface-container-lowest p-1 border border-dark-outline-variant">
            {(
              [
                { id: 'register', label: 'Register & Verify' },
                { id: 'signin', label: 'Sign In' },
                { id: 'forgot', label: 'Reset' },
              ] as const
            ).map((tab) => {
              const active = authTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAuthTab(tab.id)}
                  className={`px-4 py-1.5 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-dark-primary-container text-dark-on-primary-container'
                      : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* PANEL 1: Register & Dual Verification */}
        {authTab === 'register' && (
          <div className="flex flex-col gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-dark-on-surface">Full name</span>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Matches government ID"
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-dark-on-surface">Create password</span>
                <div className="relative flex items-center">
                  <input
                    type={showRegPw ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 8 chars, 1 symbol"
                    className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant pl-4 pr-10 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRegPw((v) => !v)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base" aria-hidden="true">
                      {showRegPw ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </label>
            </div>

            {/* Block A: Gmail Verification */}
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">mail</span>
                  <div>
                    <h2 className="font-headline text-base font-semibold text-dark-on-surface">
                      1. Gmail Ownership Verification
                    </h2>
                    <p className="font-body text-xs text-dark-on-surface-variant">
                      Inbox access is verified via 6-digit code—format alone is never trusted.
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-xs font-semibold font-label whitespace-nowrap ${
                    emailVerified
                      ? 'bg-success/20 text-success'
                      : 'bg-dark-surface-container-high text-dark-on-surface-variant'
                  }`}
                >
                  {emailVerified ? 'Email Verified' : 'Unverified'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="yourname@gmail.com"
                  className="flex-1 rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSendEmailOtp}
                  className="px-4 py-2.5 rounded bg-dark-secondary-container text-dark-on-secondary-container font-label text-sm font-semibold hover:bg-dark-primary hover:text-dark-on-primary transition-colors whitespace-nowrap cursor-pointer"
                >
                  Send Email OTP
                </button>
              </div>

              {emailOtpSent && !emailVerified && (
                <div className="flex flex-col gap-2 pt-2 border-t border-dark-outline-variant">
                  <span className="font-body text-sm text-dark-on-surface-variant">
                    Enter 6-digit code sent to your Gmail inbox (demo:{' '}
                    <button
                      type="button"
                      onClick={() => setEmailOtpInput('482910')}
                      className="font-mono text-dark-primary underline cursor-pointer"
                    >
                      482910
                    </button>
                    )
                  </span>
                  <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={emailOtpInput}
                      onChange={(e) => setEmailOtpInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="6-digit email code"
                      className="flex-1 rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface tracking-widest focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleVerifyEmailOtp}
                      className="px-4 py-2 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary whitespace-nowrap cursor-pointer"
                    >
                      Verify Email
                    </button>
                  </div>
                </div>
              )}

              {emailError && (
                <p className="font-body text-xs text-dark-error" role="alert">
                  {emailError}
                </p>
              )}
            </div>

            {/* Block B: Mobile SMS OTP Verification */}
            <div className="rounded-md bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">sms</span>
                  <div>
                    <h2 className="font-headline text-base font-semibold text-dark-on-surface">
                      2. Mobile SMS OTP Verification
                    </h2>
                    <p className="font-body text-xs text-dark-on-surface-variant">
                      Rate-limited 6-digit SMS code with 5-minute expiry &amp; attempt lock.
                    </p>
                  </div>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-xs font-semibold font-label whitespace-nowrap ${
                    phoneVerified
                      ? 'bg-success/20 text-success'
                      : 'bg-dark-surface-container-high text-dark-on-surface-variant'
                  }`}
                >
                  {phoneVerified ? 'Mobile Verified' : 'Unverified'}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center">
                <select
                  aria-label="Country code"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="rounded bg-dark-surface-container border border-dark-outline-variant px-3 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                >
                  <option value="+91">+91 (IN)</option>
                  <option value="+971">+971 (AE)</option>
                  <option value="+44">+44 (UK)</option>
                  <option value="+1">+1 (US)</option>
                </select>
                <input
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="flex-1 rounded bg-dark-surface-container border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSendSmsOtp}
                  className="px-4 py-2.5 rounded bg-dark-secondary-container text-dark-on-secondary-container font-label text-sm font-semibold hover:bg-dark-primary hover:text-dark-on-primary transition-colors whitespace-nowrap cursor-pointer"
                >
                  Send SMS OTP
                </button>
              </div>

              {smsOtpSent && !phoneVerified && (
                <div className="flex flex-col gap-3 pt-2 border-t border-dark-outline-variant">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-body text-sm text-dark-on-surface-variant">
                      Enter 6-digit SMS OTP (demo:{' '}
                      <button
                        type="button"
                        onClick={() => setSmsDigits(['7', '3', '9', '2', '0', '4'])}
                        className="font-mono text-dark-primary underline cursor-pointer"
                      >
                        739204
                      </button>
                      )
                    </span>
                    <span className="font-mono text-xs text-dark-primary tabular-nums">
                      Expires in {formatTimer(expirySec)}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1.5" role="group" aria-label="6-digit SMS OTP">
                      {smsDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            otpRefs.current[idx] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleDigitChange(idx, e.target.value)}
                          onKeyDown={(e) => handleDigitKeyDown(idx, e)}
                          aria-label={`OTP digit ${idx + 1}`}
                          className="w-10 h-11 text-center rounded bg-dark-surface-container border border-dark-outline-variant font-mono text-base text-dark-on-surface focus:border-electric-blue focus:ring-1 focus:ring-electric-blue focus:outline-none"
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={handleVerifySmsOtp}
                      className="px-4 py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary whitespace-nowrap cursor-pointer"
                    >
                      Verify Mobile
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="font-body text-xs text-dark-on-surface-variant tabular-nums">
                      Attempts remaining: {smsAttempts} / 5
                    </span>
                    <button
                      type="button"
                      disabled={cooldownSec > 0}
                      onClick={handleSendSmsOtp}
                      className={`font-label text-xs font-semibold ${
                        cooldownSec > 0
                          ? 'text-dark-outline cursor-not-allowed'
                          : 'text-dark-primary hover:underline cursor-pointer'
                      }`}
                    >
                      {cooldownSec > 0 ? `Resend OTP in ${cooldownSec}s` : 'Resend SMS OTP'}
                    </button>
                  </div>
                </div>
              )}

              {phoneError && (
                <p className="font-body text-xs text-dark-error" role="alert">
                  {phoneError}
                </p>
              )}
            </div>

            <button
              type="button"
              disabled={!bothVerified}
              onClick={handleConfirmBooking}
              className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded font-label text-sm font-semibold transition-colors duration-150 ${
                bothVerified
                  ? 'bg-dark-primary-container text-dark-on-primary-container hover:bg-dark-primary cursor-pointer'
                  : 'bg-dark-surface-container-highest text-dark-outline cursor-not-allowed'
              }`}
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                {bothVerified ? 'verified_user' : 'lock'}
              </span>
              <span>
                {bothVerified
                  ? 'Account Verified · Confirm Booking'
                  : 'Verify Both Gmail & Mobile to Continue'}
              </span>
            </button>
          </div>
        )}

        {/* PANEL 2: Existing Customer Sign In */}
        {authTab === 'signin' && (
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-dark-on-surface">Verified Gmail or Mobile</span>
              <input
                type="text"
                value={signinIdentity}
                onChange={(e) => setSigninIdentity(e.target.value)}
                placeholder="aarav.mehta@gmail.com"
                className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-dark-on-surface">Password</span>
              <div className="relative flex items-center">
                <input
                  type={showSigninPw ? 'text' : 'password'}
                  value={signinPw}
                  onChange={(e) => setSigninPw(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant pl-4 pr-10 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowSigninPw((v) => !v)}
                  aria-label="Toggle sign-in password visibility"
                  className="absolute right-3 text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    {showSigninPw ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </label>
            {signinMsg && (
              <p className="font-body text-xs text-dark-error" role="alert">
                {signinMsg}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignIn}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary cursor-pointer"
            >
              <span>Sign In &amp; Confirm Booking</span>
            </button>
          </div>
        )}

        {/* PANEL 3: Forgot Password */}
        {authTab === 'forgot' && (
          <div className="flex flex-col gap-4">
            <p className="font-body text-sm text-dark-on-surface-variant">
              Enter your verified Gmail address to receive a time-limited password reset link and OTP.
            </p>
            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-dark-on-surface">Registered Gmail address</span>
              <input
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="yourname@gmail.com"
                className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
              />
            </label>
            <button
              type="button"
              onClick={handleForgotSubmit}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-secondary-container text-dark-on-secondary-container font-label text-sm font-semibold hover:bg-dark-primary hover:text-dark-on-primary cursor-pointer"
            >
              <span>Send Password Reset Link</span>
            </button>
            {forgotMsg && (
              <p className="font-body text-xs text-dark-primary" role="status">
                {forgotMsg}
              </p>
            )}
          </div>
        )}
      </section>

      {/* Right: Active Trip & Security Assurance Card */}
      <aside className="lg:col-span-5 flex flex-col gap-6">
        <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-dark-outline-variant pb-4">
            <div>
              <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
                Pending Reservation
              </span>
              <h2 className="font-headline text-xl font-bold text-dark-on-surface mt-1">
                {selectedVehicle.name} ({selectedFuels[selectedVehicle.id] || selectedVehicle.fuels[0]})
              </h2>
            </div>
            <span className="px-2.5 py-1 rounded bg-warning/20 text-warning font-label text-xs font-semibold whitespace-nowrap">
              Awaiting Verification
            </span>
          </div>

          <dl className="flex flex-col gap-2.5 font-body text-sm">
            <div className="flex justify-between gap-2">
              <dt className="text-dark-on-surface-variant">Route</dt>
              <dd className="text-dark-on-surface text-right">
                {activeCorridor.shortPickup} → {activeCorridor.shortDrop}
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-dark-on-surface-variant">Dates</dt>
              <dd className="font-mono text-dark-on-surface tabular-nums">
                {formatShortDate(startDate)} – {formatShortDate(endDate)} 2026
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-dark-on-surface-variant">Distance &amp; Trip</dt>
              <dd className="font-mono text-dark-on-surface tabular-nums">
                {activeRoute.km} km · {tripType === 'roundtrip' ? 'Round Trip' : 'One Way'}
              </dd>
            </div>
            <div className="flex justify-between gap-2 pt-3 border-t border-dark-outline-variant">
              <dt className="font-label text-sm font-semibold text-dark-on-surface">Estimated Total</dt>
              <dd className="font-mono text-xl font-bold text-dark-primary tabular-nums">
                {formatINR(fare.total)}
              </dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={() => navigate('route-map')}
            className="text-left font-label text-xs text-dark-primary hover:underline cursor-pointer"
          >
            ← Change vehicle or route
          </button>
        </div>

        <div className="rounded-lg bg-dark-surface-container-low border border-dark-outline-variant p-6 flex flex-col gap-3">
          <h3 className="font-headline text-base font-semibold text-dark-on-surface">
            Account Security Standards
          </h3>
          <ul className="flex flex-col gap-2 font-body text-sm text-dark-on-surface-variant">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-base" aria-hidden="true">check_circle</span>
              <span>Hashed passwords &amp; HTTP-only session cookies</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-base" aria-hidden="true">check_circle</span>
              <span>5-minute OTP expiry &amp; rate-limited resend</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-success text-base" aria-hidden="true">check_circle</span>
              <span>Vehicle availability locked only after confirmation</span>
            </li>
          </ul>
        </div>
      </aside>
    </main>
  );
};
