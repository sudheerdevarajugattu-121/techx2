import React, { useEffect, useState } from 'react';
import { formatINR, useTechx } from '../context/TechxContext';

export const OwnerPortalScreen: React.FC = () => {
  const {
    ownerOnline,
    setOwnerOnline,
    ownerAlerts,
    confirmedOwnerTrips,
    ownerStats,
    grabOwnerTrip,
    declineOwnerTrip,
    simulateOwnerRequest,
    navigate,
  } = useTechx();

  const [ownerTab, setOwnerTab] = useState<'login' | 'register'>('login');
  const [ownerLoginId, setOwnerLoginId] = useState('+91 98201 77430');
  const [ownerPw, setOwnerPw] = useState('Owner@Y5S');
  const [showPw, setShowPw] = useState(false);
  const [authToast, setAuthToast] = useState('');

  const [addCarName, setAddCarName] = useState('');
  const [addCarPhone, setAddCarPhone] = useState('');
  const [addCarModel, setAddCarModel] = useState('Innova Crysta (Diesel)');
  const [addCarPlate, setAddCarPlate] = useState('');

  const [timers, setTimers] = useState<Record<string, number>>({});

  useEffect(() => {
    setTimers((prev) => {
      const next = { ...prev };
      ownerAlerts.forEach((a) => {
        if (next[a.id] === undefined) next[a.id] = a.countdownSec;
      });
      return next;
    });
  }, [ownerAlerts]);

  useEffect(() => {
    if (!ownerOnline) return;
    const interval = window.setInterval(() => {
      setTimers((prev) => {
        const next: Record<string, number> = {};
        for (const [k, v] of Object.entries(prev)) {
          next[k] = v > 0 ? v - 1 : 0;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [ownerOnline]);

  const formatCountdown = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Top Summary: Car Owner Earnings */}
      <section
        aria-label="Car Owner Earnings Summary"
        className="lg:col-span-12 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 md:p-8 flex flex-col gap-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
              Partner Earnings · Y5&apos;S Fleet
            </span>
            <h2 className="font-headline text-2xl font-bold text-dark-on-surface mt-1">
              Your Earnings from TECHX TRAVELS
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-success/15 border border-success/40 text-success font-label text-xs font-semibold">
            <span className="material-symbols-outlined text-base" aria-hidden="true">account_balance_wallet</span>
            <span>Direct Bank Payouts · Every Monday</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-xs text-dark-on-surface-variant">Total Earned</span>
            <p className="font-headline text-2xl font-bold text-dark-primary tabular-nums">
              {formatINR(ownerStats.totalEarned)}
            </p>
            <span className="font-body text-xs text-success">Net owner share after platform fee</span>
          </div>

          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-xs text-dark-on-surface-variant">This Month (Dec 2026)</span>
            <p className="font-headline text-2xl font-bold text-dark-on-surface tabular-nums">
              {formatINR(ownerStats.monthEarned)}
            </p>
            <span className="font-body text-xs text-dark-on-surface-variant">+18% vs last month</span>
          </div>

          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-xs text-dark-on-surface-variant">Completed Trips</span>
            <p className="font-headline text-2xl font-bold text-dark-on-surface tabular-nums">
              {ownerStats.completedTrips} Trips
            </p>
            <span className="font-body text-xs text-dark-on-surface-variant">4,860 km driven on Y5&apos;S</span>
          </div>

          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-1">
            <span className="font-label text-xs text-dark-on-surface-variant">Pending Payout</span>
            <p className="font-headline text-2xl font-bold text-warning tabular-nums">
              {formatINR(ownerStats.pendingPayout)}
            </p>
            <span className="font-body text-xs text-dark-on-surface-variant">Clears on next completed trip</span>
          </div>
        </div>
      </section>

      {/* Left Column: Car Owner Login & Fleet Listing */}
      <section className="lg:col-span-5 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 md:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-outline-variant pb-4">
          <div>
            <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
              Car Owner Access Only
            </span>
            <h1 className="font-headline text-2xl font-bold text-dark-on-surface mt-1">
              Partner Login &amp; Fleet Listing
            </h1>
          </div>
          <div role="tablist" aria-label="Owner Portal Mode" className="inline-flex rounded bg-dark-surface-container-lowest p-1 border border-dark-outline-variant">
            <button
              type="button"
              role="tab"
              aria-selected={ownerTab === 'login'}
              onClick={() => setOwnerTab('login')}
              className={`px-3 py-1.5 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                ownerTab === 'login'
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              Owner Login
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={ownerTab === 'register'}
              onClick={() => setOwnerTab('register')}
              className={`px-3 py-1.5 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                ownerTab === 'register'
                  ? 'bg-dark-primary-container text-dark-on-primary-container'
                  : 'text-dark-on-surface-variant hover:text-dark-on-surface'
              }`}
            >
              Add Your Car
            </button>
          </div>
        </div>

        {ownerTab === 'login' ? (
          <div className="flex flex-col gap-4">
            <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex items-center justify-between gap-2">
              <div>
                <p className="font-headline text-base font-semibold text-dark-on-surface">
                  Vikram Patil · Verified Owner
                </p>
                <p className="font-mono text-xs text-dark-on-surface-variant">
                  Innova Crysta (Diesel) · MH 12 TX 4589
                </p>
              </div>
              <span className="px-2.5 py-1 rounded bg-success/20 text-success font-label text-xs font-semibold whitespace-nowrap">
                Active Partner
              </span>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-dark-on-surface">Owner mobile or email</span>
              <input
                type="text"
                value={ownerLoginId}
                onChange={(e) => setOwnerLoginId(e.target.value)}
                className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-sm font-semibold text-dark-on-surface">Password</span>
              <div className="relative flex items-center">
                <input
                  type={showPw ? 'text' : 'password'}
                  value={ownerPw}
                  onChange={(e) => setOwnerPw(e.target.value)}
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant pl-4 pr-10 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 text-dark-on-surface-variant hover:text-dark-on-surface cursor-pointer"
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    {showPw ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </label>

            <button
              type="button"
              onClick={() =>
                setAuthToast('Owner session active. Flip the top ON/OFF switch to control live trip notifications.')
              }
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">login</span>
              <span>Sign In to Owner Dispatch</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('owner-onboarding')}
              className="text-left font-label text-xs text-dark-primary hover:underline cursor-pointer"
            >
              Need to upload RC papers &amp; car photos? Open full onboarding →
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <p className="font-body text-sm text-dark-on-surface-variant">
              Register your car with TECHX TRAVELS to receive instant trip-grab notifications whenever your ON switch is active.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-dark-on-surface">Owner full name</span>
                <input
                  type="text"
                  value={addCarName}
                  onChange={(e) => setAddCarName(e.target.value)}
                  placeholder="Full legal name"
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-dark-on-surface">Mobile number</span>
                <input
                  type="tel"
                  value={addCarPhone}
                  onChange={(e) => setAddCarPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-dark-on-surface">Car model</span>
                <select
                  value={addCarModel}
                  onChange={(e) => setAddCarModel(e.target.value)}
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                >
                  <option>Innova Crysta (Diesel)</option>
                  <option>Ertiga (Petrol / CNG)</option>
                  <option>Swift (Petrol / CNG)</option>
                  <option>Creta (Petrol / Diesel)</option>
                  <option>Aura (Petrol / CNG)</option>
                  <option>XUV700 (Petrol / Diesel)</option>
                  <option>XUV500 (Diesel)</option>
                  <option>Scorpio (Diesel)</option>
                  <option>Kia Sonet (Petrol / Diesel)</option>
                  <option>XL6 (Petrol / CNG)</option>
                  <option>Punch (Petrol / CNG)</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-sm font-semibold text-dark-on-surface">Registration plate</span>
                <input
                  type="text"
                  value={addCarPlate}
                  onChange={(e) => setAddCarPlate(e.target.value.toUpperCase())}
                  placeholder="MH 12 TX 4589"
                  className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface uppercase focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                />
              </label>
            </div>
            <button
              type="button"
              onClick={() =>
                setAuthToast('Vehicle added to TECHX TRAVELS fleet. Turn ON your top switch to receive trip alerts.')
              }
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">directions_car</span>
              <span>Register Car in TECHX Fleet</span>
            </button>
          </div>
        )}

        {authToast && (
          <div className="rounded bg-dark-secondary-container text-dark-on-secondary-container px-4 py-2.5 font-body text-sm" role="status">
            {authToast}
          </div>
        )}
      </section>

      {/* Right Column: Owner-Only Live Trip-Grab Message Notifications */}
      <section className="lg:col-span-7 flex flex-col gap-6">
        <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-outline-variant pb-4">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-electric-blue text-2xl" aria-hidden="true">
                notifications_active
              </span>
              <div>
                <h2 className="font-headline text-xl font-bold text-dark-on-surface">Owner-Only Trip Notifications</h2>
                <p className="font-body text-sm text-dark-on-surface-variant">
                  Triggered automatically after a customer verifies their Gmail &amp; Mobile OTP.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={simulateOwnerRequest}
              className="px-4 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant font-label text-xs font-semibold text-dark-primary hover:border-dark-primary whitespace-nowrap cursor-pointer"
            >
              + Simulate Customer Request
            </button>
          </div>

          {!ownerOnline ? (
            <div className="rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant p-8 text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-dark-outline text-4xl" aria-hidden="true">
                notifications_off
              </span>
              <h3 className="font-headline text-lg font-bold text-dark-on-surface">Your Availability is OFF</h3>
              <p className="font-body text-sm text-dark-on-surface-variant max-w-md">
                You will not receive trip-grab message notifications while offline. Turn ON the switch at the top of the page to start grabbing verified trips.
              </p>
              <button
                type="button"
                onClick={() => setOwnerOnline(true)}
                className="mt-2 px-4 py-2 rounded bg-success text-on-success font-label text-xs font-semibold cursor-pointer"
              >
                Turn Trip Alerts ON
              </button>
            </div>
          ) : ownerAlerts.length === 0 ? (
            <div className="rounded-md bg-dark-surface-container-lowest border border-dark-outline-variant p-8 text-center flex flex-col items-center gap-2">
              <p className="font-headline text-lg font-semibold text-dark-on-surface">No pending trip alerts</p>
              <p className="font-body text-sm text-dark-on-surface-variant">
                Simulate a customer request or complete a customer booking to receive a live alert.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {ownerAlerts.map((alert) => {
                if (alert.grabbed) {
                  return (
                    <article
                      key={alert.id}
                      className="rounded-md bg-dark-surface-container-low border border-success p-5 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex flex-col gap-1">
                        <p className="font-headline text-base font-bold text-success">
                          Trip Grabbed &amp; Confirmed ({alert.bookingId})
                        </p>
                        <p className="font-body text-sm text-dark-on-surface-variant">
                          Pickup: {alert.pickupAddress} · {alert.dateTimeLabel}
                        </p>
                        <p className="font-body text-xs text-dark-on-surface">
                          Customer: {alert.customerName} ·{' '}
                          <a
                            href={`tel:${alert.customerPhone.replace(/\s+/g, '')}`}
                            className="font-mono text-dark-primary hover:underline tabular-nums"
                          >
                            {alert.customerPhone}
                          </a>{' '}
                          (Call for exact location)
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${alert.customerPhone.replace(/\s+/g, '')}`}
                          className="px-4 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-xs font-semibold whitespace-nowrap"
                        >
                          Call Customer
                        </a>
                        <button
                          type="button"
                          onClick={() => navigate('booking-confirmation')}
                          className="px-4 py-2 rounded bg-success text-on-success font-label text-xs font-semibold whitespace-nowrap cursor-pointer"
                        >
                          View Confirmation →
                        </button>
                      </div>
                    </article>
                  );
                }

                const remaining = timers[alert.id] ?? alert.countdownSec;

                return (
                  <article
                    key={alert.id}
                    className="rounded-md bg-dark-surface-container-low border border-electric-blue p-5 flex flex-col gap-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-xs font-semibold">
                          NEW TRIP ALERT
                        </span>
                        <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                          {alert.reqCode}
                        </span>
                      </div>
                      <span className="font-mono text-sm text-warning tabular-nums">
                        Grab within {formatCountdown(remaining)}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="font-label text-xs text-dark-on-surface-variant block">Verified Customer</span>
                        <p className="font-headline text-base font-bold text-dark-on-surface">{alert.customerName}</p>
                        <p className="font-body text-xs text-success">Gmail &amp; Mobile OTP Verified</p>
                        <div className="mt-1 flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs text-dark-primary tabular-nums">
                            {alert.customerPhone}
                          </span>
                          <a
                            href={`tel:${alert.customerPhone.replace(/\s+/g, '')}`}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary font-label text-xs font-semibold"
                          >
                            <span className="material-symbols-outlined text-sm" aria-hidden="true">call</span>
                            <span>Call</span>
                          </a>
                        </div>
                      </div>
                      <div>
                        <span className="font-label text-xs text-dark-on-surface-variant block">Requested Vehicle</span>
                        <p className="font-headline text-base font-bold text-dark-on-surface">{alert.vehicleLabel}</p>
                        <p className="font-mono text-xs text-dark-primary tabular-nums">
                          {alert.distanceKm} km · {alert.tripTypeLabel} · Est. {formatINR(alert.estimatedFare)}
                        </p>
                      </div>
                    </div>

                    <div className="rounded bg-dark-surface-container p-4 flex flex-col gap-1 border border-dark-outline-variant">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-label text-xs font-semibold text-dark-on-surface-variant">
                          Pickup &amp; Trip Details
                        </span>
                        <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                          {alert.dateTimeLabel}
                        </span>
                      </div>
                      <p className="font-body text-sm text-dark-on-surface">
                        <span className="text-dark-primary font-medium">Pickup:</span> {alert.pickupAddress}
                      </p>
                      <p className="font-body text-sm text-dark-on-surface">
                        <span className="text-dark-on-surface-variant font-medium">Drop:</span> {alert.dropAddress}
                      </p>
                      <p className="font-body text-xs text-dark-on-surface-variant">{alert.notes}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => grabOwnerTrip(alert.id)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">bolt</span>
                        <span>Grab Trip Now</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => declineOwnerTrip(alert.id)}
                        className="px-6 py-2.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
                      >
                        Not Free
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Grabbed & Confirmed Trips Log */}
        <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-lg font-bold text-dark-on-surface">
              Your Confirmed Owner Trips &amp; Payouts
            </h2>
            <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">Latest Trips</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {confirmedOwnerTrips.map((trip) => (
              <div
                key={trip.id}
                className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-wrap items-center justify-between gap-2"
              >
                <div className="flex flex-col gap-0.5">
                  <p className="font-mono text-sm text-dark-primary tabular-nums">{trip.bookingId}</p>
                  <p className="font-body text-sm text-dark-on-surface">
                    {trip.routeLabel} · {trip.vehicleLabel}
                  </p>
                  <p className="font-body text-xs text-dark-on-surface-variant">
                    Customer: <span className="text-dark-on-surface">{trip.customerName}</span> ·{' '}
                    <a
                      href={`tel:${trip.customerPhone.replace(/\s+/g, '')}`}
                      className="font-mono text-dark-primary hover:underline tabular-nums"
                    >
                      {trip.customerPhone}
                    </a>{' '}
                    · {trip.passengers} Passengers
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono text-sm tabular-nums ${
                      trip.status === 'Paid' ? 'text-success' : 'text-dark-on-surface'
                    }`}
                  >
                    +{formatINR(trip.payoutAmount)}
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded font-label text-xs font-semibold whitespace-nowrap ${
                      trip.status === 'Paid' ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                    }`}
                  >
                    {trip.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
