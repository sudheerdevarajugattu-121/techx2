import React from 'react';
import { formatINR, formatShortDate, useTechx } from '../context/TechxContext';
import { CAR_SUV_IMG } from '../data/fleetData';
import { VehicleImage } from '../components/VehicleImage';

export const BookingConfirmationScreen: React.FC = () => {
  const { activeBooking, toggleBookingCompleted, vehicles, navigate, pricingRules } = useTechx();

  const isCompleted = activeBooking.status === 'COMPLETED';
  const bookedVehicle = vehicles.find((v) => v.id === activeBooking.vehicleId);
  const lockDate = formatShortDate(activeBooking.endDate);

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-gutter-md md:px-page-margin py-8 flex flex-col gap-8">
      {/* Top Confirmation Status Banner */}
      <section
        className={`rounded-lg bg-dark-surface-container border p-6 md:p-8 flex flex-wrap items-center justify-between gap-6 ${
          isCompleted ? 'border-dark-primary' : 'border-success'
        }`}
      >
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
              isCompleted ? 'bg-dark-secondary-container text-dark-primary' : 'bg-success/20 text-success'
            }`}
          >
            <span className="material-symbols-outlined text-2xl" aria-hidden="true">
              {isCompleted ? 'task_alt' : 'check_circle'}
            </span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`px-2.5 py-0.5 rounded font-label text-xs font-semibold ${
                  isCompleted
                    ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                    : 'bg-success text-on-success'
                }`}
              >
                {activeBooking.status}
              </span>
              <span className="font-mono text-sm text-dark-primary tabular-nums">
                Booking ID: {activeBooking.bookingId}
              </span>
            </div>
            <h1 className="font-headline text-2xl font-bold text-dark-on-surface mt-1">
              {isCompleted ? 'Trip Completed & Vehicle Unlocked' : 'Journey Confirmed & Vehicle Locked'}
            </h1>
            <p className="font-body text-sm text-dark-on-surface-variant mt-1">
              {isCompleted
                ? 'This trip is marked completed. The vehicle is now listed as Available on the customer website.'
                : 'Both the customer and the car owner have been notified. The booked car is marked Not Available on the website until this trip completes.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleBookingCompleted}
            className="px-5 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            {isCompleted ? 'Re-Lock Vehicle (Simulate Active Booking)' : 'Mark Booking Completed (Unlock Car)'}
          </button>
          <button
            type="button"
            onClick={() => navigate('home', 'cars-fleet')}
            className="px-4 py-3 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary font-label text-sm font-semibold whitespace-nowrap cursor-pointer"
          >
            View Fleet Availability
          </button>
        </div>
      </section>

      {/* Dual Notification Dispatch Cards */}
      <section aria-label="Dual Notification Dispatch" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">
                mark_chat_read
              </span>
              <h2 className="font-headline text-lg font-bold text-dark-on-surface">Customer Notification Sent</h2>
            </div>
            <span className="px-2.5 py-0.5 rounded bg-success/20 text-success font-label text-xs font-semibold whitespace-nowrap">
              SMS + Gmail Delivered
            </span>
          </div>
          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-1.5">
            <p className="font-label text-xs font-semibold text-dark-primary">
              To: {activeBooking.customerName} ({activeBooking.customerPhone} · {activeBooking.customerEmail})
            </p>
            <p className="font-body text-sm text-dark-on-surface">
              &quot;Your TECHX TRAVELS (Y5&apos;S) booking {activeBooking.bookingId} is CONFIRMED.{' '}
              {activeBooking.vehicleName} ({activeBooking.plateNumber}) with chauffeur {activeBooking.chauffeurName}{' '}
              will arrive on {formatShortDate(activeBooking.startDate)} 2026 at {activeBooking.pickup}.&quot;
            </p>
          </div>
        </article>

        <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">
                notifications_active
              </span>
              <h2 className="font-headline text-lg font-bold text-dark-on-surface">Car Owner Notification Sent</h2>
            </div>
            <span className="px-2.5 py-0.5 rounded bg-success/20 text-success font-label text-xs font-semibold whitespace-nowrap">
              SMS + Owner Console
            </span>
          </div>
          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant p-4 flex flex-col gap-1.5">
            <p className="font-label text-xs font-semibold text-dark-primary">
              To: {activeBooking.ownerName} ({activeBooking.ownerPhone} · {activeBooking.plateNumber})
            </p>
            <p className="font-body text-sm text-dark-on-surface">
              &quot;Trip {activeBooking.bookingId} locked to your {activeBooking.vehicleName}. {activeBooking.pickup} →{' '}
              {activeBooking.drop} ({formatShortDate(activeBooking.startDate)}–{lockDate} 2026). Your vehicle is marked
              Not Available on TECHX TRAVELS until trip completion.&quot;
            </p>
          </div>
        </article>
      </section>

      {/* Complete Booking Summary & Live Website Availability Lock */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
          <h2 className="font-headline text-2xl font-bold text-dark-on-surface border-b border-dark-outline-variant pb-4">
            Confirmed Journey Summary
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-body text-sm">
            <div>
              <dt className="text-dark-on-surface-variant text-xs">Customer</dt>
              <dd className="text-dark-on-surface font-semibold">{activeBooking.customerName}</dd>
            </div>
            <div>
              <dt className="text-dark-on-surface-variant text-xs">Vehicle &amp; Plate</dt>
              <dd className="text-dark-on-surface font-semibold">
                {activeBooking.vehicleName} · {activeBooking.plateNumber}
              </dd>
            </div>
            <div>
              <dt className="text-dark-on-surface-variant text-xs">Pickup Address</dt>
              <dd className="text-dark-on-surface">{activeBooking.pickup}</dd>
            </div>
            <div>
              <dt className="text-dark-on-surface-variant text-xs">Destination Address</dt>
              <dd className="text-dark-on-surface">{activeBooking.drop}</dd>
            </div>
            <div>
              <dt className="text-dark-on-surface-variant text-xs">Travel Dates &amp; Type</dt>
              <dd className="font-mono text-dark-on-surface tabular-nums">
                {formatShortDate(activeBooking.startDate)} – {lockDate} 2026 ·{' '}
                {activeBooking.tripType === 'roundtrip' ? 'Round Trip' : 'One Way'}
              </dd>
            </div>
            <div>
              <dt className="text-dark-on-surface-variant text-xs">Distance &amp; Duration</dt>
              <dd className="font-mono text-dark-on-surface tabular-nums">
                {activeBooking.distanceKm} km · ~{activeBooking.duration}
              </dd>
            </div>
          </dl>

          <div className="pt-4 border-t border-dark-outline-variant flex items-center justify-between gap-4">
            <span className="font-label text-sm font-semibold text-dark-on-surface">
              Confirmed Estimated Total (incl. {pricingRules.gstPercent}% GST)
            </span>
            <span className="font-mono text-2xl font-bold text-dark-primary tabular-nums">
              {formatINR(activeBooking.totalAmount)}
            </span>
          </div>
        </div>

        <aside className="lg:col-span-5 rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden">
          <div className="relative h-44 bg-dark-surface-container-lowest">
            <VehicleImage
              src={bookedVehicle?.img || CAR_SUV_IMG}
              alt={activeBooking.vehicleName}
              className="w-full h-full object-cover opacity-75"
              fallbackTitle={activeBooking.vehicleName}
            />
            <span
              className={`absolute top-3 right-3 px-3 py-1 rounded font-label text-xs font-semibold ${
                isCompleted
                  ? 'bg-success text-on-success'
                  : 'bg-dark-error-container text-dark-on-error-container'
              }`}
            >
              {isCompleted ? 'Available on Website' : `Not Available · Booked until ${lockDate}`}
            </span>
          </div>
          <div className="p-6 flex flex-col gap-2">
            <h2 className="font-headline text-lg font-bold text-dark-on-surface">Live Website Fleet Status</h2>
            <p className="font-body text-sm text-dark-on-surface-variant">
              {isCompleted
                ? `Trip completed! ${activeBooking.vehicleName} (${activeBooking.plateNumber}) is now unlocked and shown as Available on TECHX TRAVELS.`
                : `${activeBooking.vehicleName} (${activeBooking.plateNumber}) is locked from active booking on the customer website until this trip is marked Completed. Double-booking is blocked automatically.`}
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
};
