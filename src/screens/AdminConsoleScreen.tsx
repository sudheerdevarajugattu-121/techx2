import React, { useState } from 'react';
import { useTechx } from '../context/TechxContext';
import { VehicleImage } from '../components/VehicleImage';

export const AdminConsoleScreen: React.FC = () => {
  const {
    vehicles,
    pendingSubmissions,
    publishedAdditions,
    approveSubmission,
    rejectSubmission,
    pricingRules,
    updatePricingRules,
  } = useTechx();

  const [rateOverrides, setRateOverrides] = useState<Record<string, number>>({});
  const [minKmOverrides, setMinKmOverrides] = useState<Record<string, number>>({});
  const [catOverrides, setCatOverrides] = useState<Record<string, 'car' | 'bus'>>({});

  const [carAllowance, setCarAllowance] = useState(pricingRules.carDriverAllowancePerDay);
  const [busAllowance, setBusAllowance] = useState(pricingRules.busDriverAllowancePerDay);
  const [gstPercent, setGstPercent] = useState(pricingRules.gstPercent);
  const [rulesSaved, setRulesSaved] = useState(false);

  const handleSaveRules = () => {
    updatePricingRules({
      carDriverAllowancePerDay: carAllowance,
      busDriverAllowancePerDay: busAllowance,
      gstPercent,
    });
    setRulesSaved(true);
    window.setTimeout(() => setRulesSaved(false), 3000);
  };

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-8 flex flex-col gap-8">
      {/* Top KPI Strip */}
      <section aria-label="Admin Telemetry" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-6">
          <span className="font-label text-xs font-semibold tracking-wider text-dark-on-surface-variant">
            Pending Owner Vehicles
          </span>
          <p className="font-mono text-3xl font-bold text-warning tabular-nums mt-1">
            {pendingSubmissions.length}
          </p>
        </article>
        <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-6">
          <span className="font-label text-xs font-semibold tracking-wider text-dark-on-surface-variant">
            Live Website Fleet
          </span>
          <p className="font-mono text-3xl font-bold text-dark-primary tabular-nums mt-1">
            {vehicles.length}
          </p>
        </article>
        <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-6">
          <span className="font-label text-xs font-semibold tracking-wider text-dark-on-surface-variant">
            Active Bookings
          </span>
          <p className="font-mono text-3xl font-bold text-success tabular-nums mt-1">18</p>
        </article>
        <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-6">
          <span className="font-label text-xs font-semibold tracking-wider text-dark-on-surface-variant">
            Monthly Revenue
          </span>
          <p className="font-mono text-3xl font-bold text-dark-on-surface tabular-nums mt-1">₹4,82,900</p>
        </article>
      </section>

      {/* Main Split: Pending New Vehicle Approvals + Pricing Config */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 flex flex-col gap-6">
          <div>
            <h1 className="font-headline text-2xl font-bold text-dark-on-surface">New Owner Vehicle Submissions</h1>
            <p className="font-body text-sm text-dark-on-surface-variant mt-1">
              Inspect RC papers, car photos, and phone verification before publishing new vehicles to the website.
            </p>
          </div>

          {pendingSubmissions.length === 0 ? (
            <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-8 text-center">
              <p className="font-headline text-lg font-semibold text-dark-on-surface">
                All pending submissions reviewed
              </p>
              <p className="font-body text-sm text-dark-on-surface-variant mt-1">
                New owner vehicles submitted from Car Owner Onboarding will appear here for approval.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              {pendingSubmissions.map((sub) => {
                const rateVal = rateOverrides[sub.id] ?? sub.rate;
                const minKmVal = minKmOverrides[sub.id] ?? sub.minKm;
                const catVal = catOverrides[sub.id] ?? sub.category;

                return (
                  <article
                    key={sub.id}
                    className="rounded-lg bg-dark-surface-container border border-warning p-6 flex flex-col gap-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-dark-outline-variant pb-4">
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-16 rounded overflow-hidden bg-dark-surface-container-lowest shrink-0">
                          <VehicleImage src={sub.img} alt={sub.vehicleName} fallbackTitle={sub.vehicleName} />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded bg-warning/20 text-warning font-label text-xs font-semibold">
                              {sub.badgeLabel}
                            </span>
                            <span className="font-mono text-xs text-dark-primary">{sub.plateNumber}</span>
                          </div>
                          <h2 className="font-headline text-lg font-bold text-dark-on-surface mt-1">
                            {sub.vehicleName} ({sub.fuel})
                          </h2>
                          <p className="font-body text-sm text-dark-on-surface-variant">
                            {sub.seats} Seats · {sub.bags} Bags · {sub.ac} · Submitted by {sub.ownerName}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Document Verification Items */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-success/20 text-success font-label text-xs font-semibold">
                        <span className="material-symbols-outlined text-sm" aria-hidden="true">check_circle</span>
                        Phone OTP Verified
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-xs">
                        <span className="material-symbols-outlined text-sm text-dark-primary" aria-hidden="true">
                          description
                        </span>
                        {sub.rcFileName}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-xs">
                        <span className="material-symbols-outlined text-sm text-dark-primary" aria-hidden="true">
                          photo_library
                        </span>
                        {sub.photoCountLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-xs">
                        <span className="material-symbols-outlined text-sm text-dark-primary" aria-hidden="true">
                          verified
                        </span>
                        {sub.insuranceLabel}
                      </span>
                    </div>

                    {/* Admin Rate Assignment */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-dark-surface-container-low rounded p-4 border border-dark-outline-variant">
                      <label className="flex flex-col gap-1">
                        <span className="font-label text-xs text-dark-on-surface-variant">Assign Rate (₹/km)</span>
                        <input
                          type="number"
                          value={rateVal}
                          onChange={(e) =>
                            setRateOverrides((prev) => ({
                              ...prev,
                              [sub.id]: Number(e.target.value) || 15,
                            }))
                          }
                          className="rounded bg-dark-surface-container border border-dark-outline-variant px-3 py-1.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="font-label text-xs text-dark-on-surface-variant">Min. KM Rule</span>
                        <input
                          type="number"
                          value={minKmVal}
                          onChange={(e) =>
                            setMinKmOverrides((prev) => ({
                              ...prev,
                              [sub.id]: Number(e.target.value) || 100,
                            }))
                          }
                          className="rounded bg-dark-surface-container border border-dark-outline-variant px-3 py-1.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                        />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="font-label text-xs text-dark-on-surface-variant">Website Category</span>
                        <select
                          value={catVal}
                          onChange={(e) =>
                            setCatOverrides((prev) => ({
                              ...prev,
                              [sub.id]: e.target.value as 'car' | 'bus',
                            }))
                          }
                          className="rounded bg-dark-surface-container border border-dark-outline-variant px-3 py-1.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                        >
                          <option value="car">Cars (SUV / Sedan)</option>
                          <option value="bus">Buses (Coach)</option>
                        </select>
                      </label>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => approveSubmission(sub.id, rateVal, minKmVal, catVal)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-lg" aria-hidden="true">publish</span>
                        <span>Verify &amp; Publish to Website</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => rejectSubmission(sub.id)}
                        className="px-6 py-2.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-error hover:border-dark-error font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
                      >
                        Reject Submission
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Published Fleet Additions */}
          <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
            <h2 className="font-headline text-lg font-bold text-dark-on-surface">
              Published Fleet Additions (Live on Website)
            </h2>
            <div className="flex flex-col gap-2.5">
              {publishedAdditions.map((pub) => (
                <div
                  key={pub.id}
                  className={`rounded bg-dark-surface-container-low border p-4 flex flex-wrap items-center justify-between gap-2 ${
                    pub.isBooked ? 'border-dark-outline-variant' : 'border-success'
                  }`}
                >
                  <div>
                    <p className="font-headline text-base font-semibold text-dark-on-surface">
                      {pub.vehicleName} · {pub.plateNumber}
                    </p>
                    <p className={`font-body text-xs ${pub.isBooked ? 'text-dark-on-surface-variant' : 'text-success'}`}>
                      Verified by Admin · ₹{pub.rate}/km · Min {pub.minKm} km
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded font-label text-xs font-semibold whitespace-nowrap ${
                      pub.isBooked
                        ? 'bg-dark-error-container text-dark-on-error-container'
                        : 'bg-success/20 text-success'
                    }`}
                  >
                    {pub.statusLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right: Global Pricing & Policy Configuration */}
        <aside className="lg:col-span-4 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
          <h2 className="font-headline text-lg font-bold text-dark-on-surface border-b border-dark-outline-variant pb-3">
            Global Pricing &amp; Tax Rules
          </h2>

          <label className="flex flex-col gap-1">
            <span className="font-label text-sm font-semibold text-dark-on-surface">
              Car Driver Allowance (₹/day)
            </span>
            <input
              type="number"
              value={carAllowance}
              onChange={(e) => setCarAllowance(Number(e.target.value) || 0)}
              className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-sm font-semibold text-dark-on-surface">
              Bus Driver Allowance (₹/day)
            </span>
            <input
              type="number"
              value={busAllowance}
              onChange={(e) => setBusAllowance(Number(e.target.value) || 0)}
              className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-sm font-semibold text-dark-on-surface">Applicable GST (%)</span>
            <input
              type="number"
              value={gstPercent}
              onChange={(e) => setGstPercent(Number(e.target.value) || 0)}
              className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
            />
          </label>

          <button
            type="button"
            onClick={handleSaveRules}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded bg-dark-secondary-container text-dark-on-secondary-container font-label text-sm font-semibold hover:bg-dark-primary hover:text-dark-on-primary transition-colors cursor-pointer"
          >
            <span>Save Pricing Rules</span>
          </button>

          {rulesSaved && (
            <p className="font-body text-xs text-success" role="status">
              Pricing configuration updated across website calculator.
            </p>
          )}
        </aside>
      </div>
    </main>
  );
};
