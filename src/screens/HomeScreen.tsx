import React, { useState } from 'react';
import { HERO_HIGHWAY_IMG, LOCATION_SUGGESTIONS } from '../data/fleetData';
import { formatINR, useTechx } from '../context/TechxContext';
import { VehicleCard } from '../components/VehicleCard';
import { VehicleImage } from '../components/VehicleImage';

export const HomeScreen: React.FC = () => {
  const {
    navigate,
    corridors,
    corridorKey,
    routeVariant,
    setRouteVariant,
    pickupInput,
    setPickupInput,
    dropInput,
    setDropInput,
    tripType,
    setTripType,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    days,
    setDays,
    vehicles,
    selectedVehicleId,
    setSelectedVehicleId,
    selectedFuels,
    computeFare,
    pricingRules,
  } = useTechx();

  const [dateError, setDateError] = useState(false);

  const activeCorridor = corridors[corridorKey];
  const activeRoute = routeVariant === 'primary' ? activeCorridor.primary : activeCorridor.alt;

  const carFleet = vehicles.filter((v) => v.category === 'car');
  const busFleet = vehicles.filter((v) => v.category === 'bus');

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) ||
    vehicles.find((v) => !v.bookedUntil) ||
    vehicles[0];
  const selectedFare = computeFare(selectedVehicle);

  const handleCalculateRoute = () => {
    if (startDate && endDate && endDate < startDate) {
      setDateError(true);
      return;
    }
    setDateError(false);
    if (startDate && endDate) {
      const diff = Math.max(
        1,
        Math.round((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000) + 1,
      );
      setDays(diff);
    }
    document.getElementById('fare-calculator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="flex-1">
      {/* Top Entry Choice: For Trip Order vs For Rent */}
      <section aria-label="Choose Service Mode" className="bg-dark-surface-container-lowest border-b border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => document.getElementById('booking-engine')?.scrollIntoView({ behavior: 'smooth' })}
            className="rounded-md bg-dark-surface-container border border-electric-blue p-4 flex items-center justify-between gap-4 hover:bg-dark-surface-container-high transition-colors duration-150 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded bg-dark-primary-container text-dark-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">luggage</span>
              </div>
              <div>
                <span className="font-headline text-lg font-semibold text-dark-on-surface block">For Trip Order</span>
                <span className="font-body text-sm text-dark-on-surface-variant">
                  Book a car or luxury bus with live route &amp; fare
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-dark-primary text-xl shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('owner-onboarding')}
            className="rounded-md bg-dark-surface-container border border-dark-outline-variant hover:border-dark-primary p-4 flex items-center justify-between gap-4 hover:bg-dark-surface-container-high transition-colors duration-150 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded bg-dark-secondary-container text-dark-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl" aria-hidden="true">directions_car</span>
              </div>
              <div>
                <span className="font-headline text-lg font-semibold text-dark-on-surface block">
                  For Rent (Car Owners)
                </span>
                <span className="font-body text-sm text-dark-on-surface-variant">
                  Keep your car in TECHX TRAVELS, switch ON/OFF &amp; grab trips
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-dark-on-surface-variant text-xl shrink-0" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Simple 3-Step Flow Strip */}
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin pb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-xs font-semibold text-dark-primary">Book in 3 Steps:</span>
            <span className="font-body text-xs text-dark-on-surface-variant">
              1. Pick Route &amp; Car → 2. Verify OTP → 3. Instant Confirmation
            </span>
          </div>
          <div className="rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-label text-xs font-semibold text-dark-primary">Get Trips in 3 Steps:</span>
            <span className="font-body text-xs text-dark-on-surface-variant">
              1. Upload RC &amp; Car Pic → 2. Flip Top Switch ON → 3. Tap Grab Trip
            </span>
          </div>
        </div>
      </section>

      {/* Cinematic Hero + Glassmorphic Booking Search Dock */}
      <section id="hero" className="relative overflow-hidden border-b border-dark-outline-variant">
        <div className="absolute inset-0">
          <VehicleImage
            src={HERO_HIGHWAY_IMG}
            alt="Luxury SUV travelling along an illuminated expressway at dusk"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-surface via-dark-surface/85 to-dark-surface/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-transparent to-dark-surface/60" />
        </div>

        <div className="relative max-w-7xl mx-auto px-gutter-md md:px-page-margin py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Hero Copy */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <p className="font-label text-xs font-semibold tracking-wider text-dark-primary">
              Y5&apos;S Certified Intercity Fleet · Your Journey. Our Responsibility.
            </p>

            <h1 className="font-headline text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-dark-on-surface text-balance">
              Precision Intercity Travel, Built Around Your Route.
            </h1>

            <p className="font-body text-base text-dark-on-surface-variant max-w-prose text-pretty">
              Book chauffeur-driven SUVs, sedans, and 32-to-42 seater luxury coaches with real-time road distance, transparent per-kilometre pricing, and verified dispatch.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigate('route-map')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">route</span>
                <span>Interactive Route Map</span>
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('cars-fleet')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-sm font-semibold hover:border-dark-primary hover:text-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Explore {vehicles.length} Vehicles</span>
              </button>
            </div>

            {/* Key Telemetry Strip */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-dark-outline-variant">
              <div>
                <p className="font-mono text-2xl font-bold text-dark-primary tabular-nums">{carFleet.length}</p>
                <p className="font-body text-xs text-dark-on-surface-variant">Car Models (Petrol/CNG/Diesel)</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-dark-primary tabular-nums">{busFleet.length}</p>
                <p className="font-body text-xs text-dark-on-surface-variant">AC Coach Buses (32–42 Seats)</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-dark-primary tabular-nums">24/7</p>
                <p className="font-body text-xs text-dark-on-surface-variant">Live Route &amp; OTP Dispatch</p>
              </div>
            </div>
          </div>

          {/* Glassmorphic Live Booking Search Panel */}
          <div id="booking-engine" className="lg:col-span-6">
            <div className="rounded-lg bg-dark-surface-container/90 backdrop-blur-md border border-dark-outline-variant p-6 md:p-8 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dark-outline-variant pb-4">
                <div>
                  <h2 className="font-headline text-2xl font-bold text-dark-on-surface">Route &amp; Fare Estimator</h2>
                  <p className="font-body text-sm text-dark-on-surface-variant">Actual road distance · Dynamic estimate</p>
                </div>
                <div role="group" aria-label="Journey Type" className="inline-flex rounded-lg bg-dark-surface-container-lowest p-1 border border-dark-outline-variant">
                  <button
                    type="button"
                    onClick={() => setTripType('oneway')}
                    className={`px-4 py-1.5 rounded-md font-label text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      tripType === 'oneway'
                        ? 'bg-dark-primary-container text-dark-on-primary-container'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    One Way Trip
                  </button>
                  <button
                    type="button"
                    onClick={() => setTripType('roundtrip')}
                    className={`px-4 py-1.5 rounded-md font-label text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      tripType === 'roundtrip'
                        ? 'bg-dark-primary-container text-dark-on-primary-container'
                        : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    Round Trip
                  </button>
                </div>
              </div>

              {/* Pickup & Drop */}
              <div className="grid grid-cols-1 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Pickup location</span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3 text-electric-blue text-xl pointer-events-none" aria-hidden="true">
                      trip_origin
                    </span>
                    <input
                      type="text"
                      list="location-suggestions"
                      value={pickupInput}
                      onChange={(e) => setPickupInput(e.target.value)}
                      placeholder="Enter pickup address or select on map"
                      className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant pl-10 pr-4 py-2.5 font-body text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Drop location</span>
                  <div className="relative flex items-center">
                    <span className="material-symbols-outlined absolute left-3 text-dark-primary text-xl pointer-events-none" aria-hidden="true">
                      location_on
                    </span>
                    <input
                      type="text"
                      list="location-suggestions"
                      value={dropInput}
                      onChange={(e) => setDropInput(e.target.value)}
                      placeholder="Enter destination address"
                      className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant pl-10 pr-4 py-2.5 font-body text-sm text-dark-on-surface placeholder:text-dark-outline focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </div>
                </label>

                <datalist id="location-suggestions">
                  {LOCATION_SUGGESTIONS.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Journey date</span>
                  <input
                    type="date"
                    min="2026-12-14"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-sm font-semibold text-dark-on-surface">Return / Service end date</span>
                  <input
                    type="date"
                    min="2026-12-14"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2.5 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                  />
                </label>
              </div>

              {dateError && (
                <div className="rounded bg-dark-error-container text-dark-on-error-container px-4 py-2 font-body text-sm" role="alert">
                  Return date cannot be earlier than the journey start date.
                </div>
              )}

              {/* Vehicle Category Switch + Calculate CTA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
                <div role="group" aria-label="Vehicle Category" className="inline-flex rounded bg-dark-surface-container-lowest p-1 border border-dark-outline-variant">
                  <button
                    type="button"
                    onClick={() => document.getElementById('cars-fleet')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-4 py-2 rounded font-label text-sm font-semibold bg-dark-secondary-container text-dark-on-secondary-container whitespace-nowrap cursor-pointer"
                  >
                    Cars ({carFleet.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => document.getElementById('buses-fleet')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-4 py-2 rounded font-label text-sm font-semibold text-dark-on-surface-variant hover:text-dark-on-surface whitespace-nowrap cursor-pointer"
                  >
                    Buses ({busFleet.length})
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCalculateRoute}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg" aria-hidden="true">alt_route</span>
                  <span>Calculate Route &amp; Fare</span>
                </button>
              </div>

              {/* Interactive Route Telemetry Bar */}
              <div className="rounded bg-dark-surface-container-lowest border border-dark-outline-variant p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">map</span>
                  <div>
                    <p className="font-label text-xs text-dark-on-surface-variant">Selected Highway Route</p>
                    <p className="font-body text-sm text-dark-on-surface">
                      {activeCorridor.shortPickup} → {activeCorridor.shortDrop} {activeRoute.name}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div>
                    <span className="font-label text-xs text-dark-on-surface-variant block">Road Distance</span>
                    <span className="font-mono text-base font-semibold text-dark-primary tabular-nums">{activeRoute.km} km</span>
                  </div>
                  <div>
                    <span className="font-label text-xs text-dark-on-surface-variant block">Est. Duration</span>
                    <span className="font-mono text-base font-semibold text-dark-on-surface tabular-nums">{activeRoute.time}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRouteVariant(routeVariant === 'primary' ? 'alt' : 'primary')}
                    className="px-2.5 py-1.5 rounded bg-dark-surface-container-high border border-dark-outline-variant font-label text-xs font-semibold text-dark-primary hover:border-dark-primary whitespace-nowrap cursor-pointer"
                  >
                    {routeVariant === 'primary' ? 'Alt Route (+18 km)' : 'Expressway Route'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Car Booking Section */}
      <section id="cars-fleet" className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-dark-on-surface">
              Executive &amp; Family Cars
            </h2>
            <p className="font-body text-base text-dark-on-surface-variant mt-1 max-w-prose">
              Select your preferred model and genuine fuel variant. Estimates update live from your selected road distance.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded bg-dark-surface-container border border-dark-outline-variant">
            <span className="material-symbols-outlined text-dark-primary text-base" aria-hidden="true">info</span>
            <span className="font-body text-sm text-dark-on-surface-variant">
              Kia Sonet verified in place of &quot;Kia Sonata&quot;
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {carFleet.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} onSelectScrollTo="fare-calculator" />
          ))}
        </div>
      </section>

      {/* Bus Booking Section */}
      <section id="buses-fleet" className="bg-dark-surface-container-low border-y border-dark-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-dark-on-surface">
                Luxury AC Touring Coaches
              </h2>
              <p className="font-body text-base text-dark-on-surface-variant mt-1 max-w-prose">
                Dedicated coach pricing with minimum daily kilometre rules, push-back seating, and undercarriage luggage bays.
              </p>
            </div>
            <span className="font-mono text-sm text-dark-primary bg-dark-surface-container-high px-4 py-2 rounded border border-dark-outline-variant">
              Min. 250 km/day coach policy
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {busFleet.map((bus) => (
              <VehicleCard key={bus.id} vehicle={bus} onSelectScrollTo="fare-calculator" />
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Price Calculator & Vehicle Comparison Table */}
      <section id="fare-calculator" className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-16">
        <div className="mb-8">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-dark-on-surface">
            Dynamic Fare Breakdown &amp; Comparison
          </h2>
          <p className="font-body text-base text-dark-on-surface-variant mt-1">
            All figures are transparent <strong className="text-dark-on-surface">Estimated Fares</strong> until confirmed by TECHX dispatch.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Selected Vehicle Breakdown */}
          <div className="lg:col-span-5 rounded-md bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-dark-outline-variant pb-4">
              <div>
                <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
                  Selected Vehicle
                </span>
                <h3 className="font-headline text-2xl font-bold text-dark-on-surface">
                  {selectedVehicle.name} ({selectedFuels[selectedVehicle.id] || selectedVehicle.fuels[0]})
                </h3>
              </div>
              <span className="px-3 py-1 rounded bg-dark-secondary-container text-dark-on-secondary-container font-label text-xs font-semibold whitespace-nowrap">
                {tripType === 'roundtrip' ? 'Round Trip' : 'One Way'}
              </span>
            </div>

            <dl className="flex flex-col gap-2.5 font-body text-sm">
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">
                  Road Distance ({days} {days === 1 ? 'day' : 'days'})
                </dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{selectedFare.chargeableKm} km</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Base Vehicle Fare (₹{selectedVehicle.rate}/km)</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(selectedFare.base)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Driver Allowance</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(selectedFare.driver)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Estimated Highway Tolls</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(selectedFare.tolls)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Airport / City Parking</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(selectedFare.parking)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Applicable GST ({pricingRules.gstPercent}%)</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(selectedFare.tax)}</dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-dark-outline-variant flex items-center justify-between gap-4">
              <div>
                <span className="font-label text-sm font-semibold text-dark-on-surface block">
                  Estimated Total Amount
                </span>
                <span className="font-body text-xs text-dark-on-surface-variant">
                  Final invoice confirmed on dispatch
                </span>
              </div>
              <span className="font-mono text-3xl font-bold text-dark-primary tabular-nums">
                {formatINR(selectedFare.total)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('customer-auth')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 cursor-pointer"
            >
              <span>Verify Account &amp; Confirm Booking</span>
            </button>
          </div>

          {/* Comparison Table */}
          <div className="lg:col-span-7 overflow-x-auto">
            <div className="w-full rounded-md bg-dark-surface-container border border-dark-outline-variant overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead className="bg-dark-surface-container-high border-b border-dark-outline-variant">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-label text-xs font-semibold tracking-wider text-dark-on-surface-variant">
                      Vehicle
                    </th>
                    <th scope="col" className="px-4 py-3 font-label text-xs font-semibold tracking-wider text-dark-on-surface-variant">
                      Rate Per KM
                    </th>
                    <th scope="col" className="px-4 py-3 font-label text-xs font-semibold tracking-wider text-dark-on-surface-variant text-right">
                      Estimated Fare
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-outline-variant">
                  {vehicles.map((item) => {
                    const itemFare = computeFare(item);
                    const active = item.id === selectedVehicle.id;
                    const booked = Boolean(item.bookedUntil);
                    return (
                      <tr
                        key={item.id}
                        onClick={() => !booked && setSelectedVehicleId(item.id)}
                        className={`transition-colors duration-150 ${
                          booked ? 'opacity-60' : 'cursor-pointer'
                        } ${active ? 'bg-dark-secondary-container/25' : 'hover:bg-dark-surface-container-high'}`}
                      >
                        <td className="px-4 py-3 font-body text-sm text-dark-on-surface">
                          {item.name}{' '}
                          <span className="text-dark-on-surface-variant">({item.fuels.join(' / ')})</span>
                          {booked && (
                            <span className="ml-2 text-xs text-dark-error">· Booked until {item.bookedUntil}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 font-mono text-sm text-dark-on-surface-variant tabular-nums">
                          ₹{item.rate}/km
                        </td>
                        <td className="px-4 py-3 font-mono text-sm text-dark-primary tabular-nums text-right">
                          {formatINR(itemFare.total)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose TECHX TRAVELS & Testimonials */}
      <section id="why-us" className="bg-dark-surface-container-low border-y border-dark-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-dark-on-surface">
              Why Choose TECHX TRAVELS
            </h2>
            <p className="font-body text-base text-dark-on-surface-variant max-w-prose">
              Built for corporate charters, family road trips, and airport transfers that demand punctual vehicles and zero hidden surcharges.
            </p>
            <div className="flex flex-col gap-4 pt-2">
              <div className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-4 flex items-start gap-4">
                <span className="material-symbols-outlined text-electric-blue text-2xl" aria-hidden="true">speed</span>
                <div>
                  <h3 className="font-headline text-base font-semibold text-dark-on-surface">Real Highway Telemetry</h3>
                  <p className="font-body text-sm text-dark-on-surface-variant">
                    Road-distance calculation prevents inflated flat-rate quotes.
                  </p>
                </div>
              </div>
              <div className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-4 flex items-start gap-4">
                <span className="material-symbols-outlined text-electric-blue text-2xl" aria-hidden="true">lock</span>
                <div>
                  <h3 className="font-headline text-base font-semibold text-dark-on-surface">
                    Verified Gmail &amp; Mobile OTP
                  </h3>
                  <p className="font-body text-sm text-dark-on-surface-variant">
                    Every booking is locked to a verified traveler with instant SMS &amp; email invoices.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col justify-between gap-4">
              <p className="font-body text-base text-dark-on-surface">
                &quot;Booked an Innova Crysta from Mumbai Airport to Pune. The route distance and toll estimate matched our final invoice to the rupee.&quot;
              </p>
              <div className="pt-3 border-t border-dark-outline-variant">
                <p className="font-headline text-base font-semibold text-dark-on-surface">Rohan Kulkarni</p>
                <p className="font-body text-xs text-dark-on-surface-variant">Operations Lead · Pune</p>
              </div>
            </article>
            <article className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col justify-between gap-4">
              <p className="font-body text-base text-dark-on-surface">
                &quot;Our 40-seater Y5&apos;S coach for a 3-day corporate offsite arrived 20 minutes early, spotless, and handled the ghat climb effortlessly.&quot;
              </p>
              <div className="pt-3 border-t border-dark-outline-variant">
                <p className="font-headline text-base font-semibold text-dark-on-surface">Ananya Deshmukh</p>
                <p className="font-body text-xs text-dark-on-surface-variant">People Operations · Mumbai</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Quick Customer Verification Gate */}
      <section id="auth-panel" className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-16">
        <div className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-2">
            <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
              Secure Booking Gate
            </span>
            <h2 className="font-headline text-2xl font-bold text-dark-on-surface">
              Verify Your Gmail &amp; Mobile Number to Lock Your Vehicle
            </h2>
            <p className="font-body text-sm text-dark-on-surface-variant max-w-prose">
              TECHX TRAVELS checks real-time vehicle availability and prevents double bookings before issuing your unique{' '}
              <span className="font-mono text-dark-on-surface">TX-2026</span> booking ID.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
            <button
              type="button"
              onClick={() => navigate('customer-auth')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">mark_email_read</span>
              <span>Sign In / Verify OTP</span>
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 px-6 py-3 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface font-label text-sm font-semibold hover:border-dark-primary whitespace-nowrap cursor-pointer"
            >
              <span>Contact Dispatch</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
