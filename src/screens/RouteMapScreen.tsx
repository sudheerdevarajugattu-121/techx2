import React, { useState } from 'react';
import { LOCATION_SUGGESTIONS } from '../data/fleetData';
import { formatINR, useTechx } from '../context/TechxContext';
import { VehicleCard } from '../components/VehicleCard';
import { FuelType } from '../types/fleet';

export const RouteMapScreen: React.FC = () => {
  const {
    navigate,
    corridors,
    corridorKey,
    setCorridorKey,
    routeVariant,
    setRouteVariant,
    updateCorridorPrimaryKm,
    pickupInput,
    setPickupInput,
    dropInput,
    setDropInput,
    swapLocations,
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
    selectedFuels,
    computeFare,
    pricingRules,
  } = useTechx();

  const [filterCat, setFilterCat] = useState<'all' | 'car' | 'bus'>('all');
  const [filterFuel, setFilterFuel] = useState<'all' | FuelType>('all');
  const [pinMode, setPinMode] = useState(false);
  const [dropPinPos, setDropPinPos] = useState<{ x: number; y: number }>({ x: 585, y: 255 });
  const [dateError, setDateError] = useState(false);

  const activeCorridor = corridors[corridorKey];
  const activeRoute = routeVariant === 'primary' ? activeCorridor.primary : activeCorridor.alt;

  const filteredVehicles = vehicles.filter((v) => {
    const catOk = filterCat === 'all' || v.category === filterCat;
    const fuelOk = filterFuel === 'all' || v.fuels.includes(filterFuel);
    return catOk && fuelOk;
  });

  const selectedVehicle =
    vehicles.find((v) => v.id === selectedVehicleId) ||
    vehicles.find((v) => !v.bookedUntil) ||
    vehicles[0];
  const summaryFare = computeFare(selectedVehicle);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!pinMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(220, Math.min(640, Math.round(((e.clientX - rect.left) / rect.width) * 720)));
    const y = Math.max(70, Math.min(320, Math.round(((e.clientY - rect.top) / rect.height) * 380)));
    setDropPinPos({ x, y });
    const newKm = Math.max(85, Math.round(Math.hypot(x - 135, y - 125) * 0.42));
    updateCorridorPrimaryKm(corridorKey, newKm);
    setRouteVariant('primary');
  };

  const handleApplyRoute = () => {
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
  };

  const primaryPathD = `M 135 125 C 230 190, 410 245, ${dropPinPos.x} ${dropPinPos.y}`;
  const altPathD = `M 135 125 C 210 65, 410 75, ${dropPinPos.x} ${dropPinPos.y}`;

  return (
    <main className="flex-1">
      {/* Interactive Route & Trip Configurator */}
      <section id="route-workspace" className="border-b border-dark-outline-variant bg-dark-surface-container-lowest">
        <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
                Step 1 · Route &amp; Vehicle Selection
              </span>
              <h1 className="font-headline text-3xl md:text-4xl font-bold text-dark-on-surface mt-1">
                Interactive Highway Route &amp; Fleet Picker
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-xs text-dark-on-surface-variant">Quick Corridors:</span>
              {Object.values(corridors).map((c) => {
                const active = c.key === corridorKey;
                return (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => {
                      setCorridorKey(c.key);
                      setDropPinPos({ x: 585, y: 255 });
                    }}
                    className={`px-3 py-1 rounded-md font-label text-xs font-semibold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
                      active
                        ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                        : 'bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Interactive Dark-Mode SVG Route Map */}
            <div className="lg:col-span-7 rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden flex flex-col justify-between min-h-96">
              {/* Map Top Bar */}
              <div className="px-4 py-3 bg-dark-surface-container-high border-b border-dark-outline-variant flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-electric-blue text-xl" aria-hidden="true">explore</span>
                  <span className="font-headline text-base font-semibold text-dark-on-surface">
                    {activeCorridor.shortPickup} → {activeCorridor.shortDrop} ({activeRoute.km} km · {activeRoute.time})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setPinMode((prev) => !prev)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded border font-label text-xs font-semibold transition-colors cursor-pointer ${
                    pinMode
                      ? 'bg-dark-primary-container text-dark-on-primary-container border-electric-blue'
                      : 'bg-dark-surface-container border-dark-outline-variant text-dark-primary hover:border-dark-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-base" aria-hidden="true">add_location_alt</span>
                  <span>{pinMode ? 'Pin Mode Active' : 'Drop Pin on Map'}</span>
                </button>
              </div>

              {/* Interactive SVG Vector Map Canvas */}
              <div className="relative flex-1 bg-dark-surface-container-lowest p-4 flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 720 380"
                  onClick={handleSvgClick}
                  className={`w-full h-auto max-h-96 select-none ${pinMode ? 'cursor-crosshair' : ''}`}
                  role="img"
                  aria-label="Interactive highway route map showing primary and alternative road paths"
                >
                  <defs>
                    <pattern id="map-grid-react" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1B2025" strokeWidth="1" />
                    </pattern>
                  </defs>
                  <rect width="720" height="380" fill="url(#map-grid-react)" />

                  {/* Terrain & Coastline Contour */}
                  <path d="M0 90 C 90 120, 120 210, 85 380 L 0 380 Z" fill="#171C21" opacity="0.75" />
                  <path d="M220 40 C 310 120, 390 180, 520 340" stroke="#252A30" strokeWidth="14" strokeLinecap="round" fill="none" />

                  {/* Alternative Route Path */}
                  <g onClick={() => !pinMode && setRouteVariant('alt')} className="cursor-pointer">
                    <path
                      d={altPathD}
                      stroke={routeVariant === 'alt' ? '#00A8FF' : '#88929D'}
                      strokeWidth="4"
                      strokeDasharray={routeVariant === 'alt' ? undefined : '8 6'}
                      fill="none"
                    />
                    <rect
                      x="306"
                      y="64"
                      width="148"
                      height="28"
                      rx="6"
                      fill={routeVariant === 'alt' ? '#002B45' : '#1B2025'}
                      stroke={routeVariant === 'alt' ? '#00A8FF' : '#3E4852'}
                    />
                    <text
                      x="380"
                      y="82"
                      textAnchor="middle"
                      fill={routeVariant === 'alt' ? '#95CCFF' : '#BEC7D3'}
                      fontFamily="Spline Sans Mono, monospace"
                      fontSize="11"
                    >
                      Alt · {activeCorridor.alt.km} km · {activeCorridor.alt.time}
                    </text>
                  </g>

                  {/* Primary Highway Route Path */}
                  <g onClick={() => !pinMode && setRouteVariant('primary')} className="cursor-pointer">
                    {routeVariant === 'primary' && (
                      <path
                        d={primaryPathD}
                        stroke="#00A8FF"
                        strokeWidth="10"
                        strokeOpacity="0.22"
                        strokeLinecap="round"
                        fill="none"
                      />
                    )}
                    <path
                      d={primaryPathD}
                      stroke={routeVariant === 'primary' ? '#00A8FF' : '#88929D'}
                      strokeWidth="4"
                      strokeDasharray={routeVariant === 'primary' ? undefined : '8 6'}
                      strokeLinecap="round"
                      fill="none"
                    />
                    <rect
                      x="285"
                      y="206"
                      width="150"
                      height="28"
                      rx="6"
                      fill={routeVariant === 'primary' ? '#002B45' : '#1B2025'}
                      stroke={routeVariant === 'primary' ? '#00A8FF' : '#3E4852'}
                    />
                    <text
                      x="360"
                      y="224"
                      textAnchor="middle"
                      fill={routeVariant === 'primary' ? '#95CCFF' : '#BEC7D3'}
                      fontFamily="Spline Sans Mono, monospace"
                      fontSize="11"
                    >
                      Primary · {activeCorridor.primary.km} km
                    </text>
                  </g>

                  {/* Waypoint / Toll Plaza Marker */}
                  <circle cx="350" cy="212" r="5" fill="#DEE3EA" stroke="#0F1419" strokeWidth="2" />
                  <text x="350" y="198" textAnchor="middle" fill="#88929D" fontFamily="Instrument Sans, sans-serif" fontSize="11">
                    {activeCorridor.tollPlaza}
                  </text>

                  {/* Pickup Pin */}
                  <g transform="translate(135, 125)">
                    <circle r="14" fill="#00A8FF" fillOpacity="0.22" />
                    <circle r="7" fill="#00A8FF" stroke="#DEE3EA" strokeWidth="2" />
                    <rect x="-56" y="-36" width="112" height="22" rx="4" fill="#171C21" stroke="#3E4852" />
                    <text x="0" y="-21" textAnchor="middle" fill="#DEE3EA" fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="600">
                      Pickup: {activeCorridor.shortPickup}
                    </text>
                  </g>

                  {/* Drop Pin */}
                  <g transform={`translate(${dropPinPos.x}, ${dropPinPos.y})`}>
                    <circle r="14" fill="#95CCFF" fillOpacity="0.22" />
                    <circle r="7" fill="#95CCFF" stroke="#0F1419" strokeWidth="2" />
                    <rect x="-54" y="14" width="108" height="22" rx="4" fill="#171C21" stroke="#3E4852" />
                    <text x="0" y="29" textAnchor="middle" fill="#DEE3EA" fontFamily="Instrument Sans, sans-serif" fontSize="11" fontWeight="600">
                      Drop: {activeCorridor.shortDrop}
                    </text>
                  </g>
                </svg>

                {pinMode && (
                  <div className="absolute top-3 left-3 right-3 rounded bg-dark-secondary-container text-dark-on-secondary-container px-4 py-2 flex items-center justify-between gap-2">
                    <span className="font-body text-sm">
                      Click anywhere on the map to adjust your destination pin and recalculate road distance.
                    </span>
                    <button
                      type="button"
                      onClick={() => setPinMode(false)}
                      className="font-label text-xs font-semibold underline cursor-pointer shrink-0"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>

              {/* Route Options Selector Footer */}
              <div className="p-4 bg-dark-surface-container border-t border-dark-outline-variant grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setRouteVariant('primary')}
                  className={`text-left rounded p-3 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    routeVariant === 'primary'
                      ? 'bg-dark-surface-container-high border border-electric-blue'
                      : 'bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary'
                  }`}
                >
                  <div>
                    <span className={`font-label text-xs font-semibold block ${routeVariant === 'primary' ? 'text-dark-primary' : 'text-dark-on-surface-variant'}`}>
                      Fastest Highway Route
                    </span>
                    <span className="font-body text-sm text-dark-on-surface">{activeCorridor.primary.name}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-sm text-dark-primary tabular-nums block">
                      {activeCorridor.primary.km} km
                    </span>
                    <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                      {activeCorridor.primary.time}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setRouteVariant('alt')}
                  className={`text-left rounded p-3 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                    routeVariant === 'alt'
                      ? 'bg-dark-surface-container-high border border-electric-blue'
                      : 'bg-dark-surface-container-low border border-dark-outline-variant hover:border-dark-primary'
                  }`}
                >
                  <div>
                    <span className={`font-label text-xs font-semibold block ${routeVariant === 'alt' ? 'text-dark-primary' : 'text-dark-on-surface-variant'}`}>
                      Alternative Route
                    </span>
                    <span className="font-body text-sm text-dark-on-surface">{activeCorridor.alt.name}</span>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-mono text-sm text-dark-on-surface tabular-nums block">
                      {activeCorridor.alt.km} km
                    </span>
                    <span className="font-mono text-xs text-dark-on-surface-variant tabular-nums">
                      {activeCorridor.alt.time}
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Right: Trip & Address Controls */}
            <div className="lg:col-span-5 rounded-lg bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2 border-b border-dark-outline-variant pb-4">
                  <h2 className="font-headline text-2xl font-bold text-dark-on-surface">Trip Parameters</h2>
                  <div role="group" aria-label="Journey Type" className="inline-flex rounded-lg bg-dark-surface-container-lowest p-1 border border-dark-outline-variant">
                    <button
                      type="button"
                      onClick={() => setTripType('oneway')}
                      className={`px-3 py-1 rounded-md font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        tripType === 'oneway'
                          ? 'bg-dark-primary-container text-dark-on-primary-container'
                          : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      One Way
                    </button>
                    <button
                      type="button"
                      onClick={() => setTripType('roundtrip')}
                      className={`px-3 py-1 rounded-md font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                        tripType === 'roundtrip'
                          ? 'bg-dark-primary-container text-dark-on-primary-container'
                          : 'text-dark-on-surface-variant hover:text-dark-on-surface'
                      }`}
                    >
                      Round Trip
                    </button>
                  </div>
                </div>

                {/* Pickup + Swap + Drop */}
                <div className="flex flex-col gap-2">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-sm font-semibold text-dark-on-surface">Pickup address</span>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-3 text-electric-blue text-xl pointer-events-none" aria-hidden="true">
                        trip_origin
                      </span>
                      <input
                        type="text"
                        list="places-list"
                        value={pickupInput}
                        onChange={(e) => setPickupInput(e.target.value)}
                        className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant pl-10 pr-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                      />
                    </div>
                  </label>

                  <div className="flex justify-end -my-1">
                    <button
                      type="button"
                      onClick={swapLocations}
                      aria-label="Swap pickup and destination"
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary hover:text-dark-primary transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-base" aria-hidden="true">swap_vert</span>
                    </button>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="font-label text-sm font-semibold text-dark-on-surface">Destination address</span>
                    <div className="relative flex items-center">
                      <span className="material-symbols-outlined absolute left-3 text-dark-primary text-xl pointer-events-none" aria-hidden="true">
                        location_on
                      </span>
                      <input
                        type="text"
                        list="places-list"
                        value={dropInput}
                        onChange={(e) => setDropInput(e.target.value)}
                        className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant pl-10 pr-4 py-2.5 font-body text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                      />
                    </div>
                  </label>

                  <datalist id="places-list">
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
                      className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-sm font-semibold text-dark-on-surface">Return date</span>
                    <input
                      type="date"
                      min="2026-12-14"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full rounded bg-dark-surface-container-low border border-dark-outline-variant px-4 py-2 font-mono text-sm text-dark-on-surface focus:border-dark-primary focus:ring-1 focus:ring-dark-primary focus:outline-none"
                    />
                  </label>
                </div>

                {dateError && (
                  <div className="rounded bg-dark-error-container text-dark-on-error-container px-4 py-2 font-body text-sm" role="alert">
                    Return date cannot be earlier than the journey start date.
                  </div>
                )}

                {/* Filters */}
                <div className="flex flex-col gap-3 pt-2 border-t border-dark-outline-variant">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-dark-on-surface-variant">Category</span>
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: 'all', label: `All (${vehicles.length})` },
                          { id: 'car', label: `Cars (${vehicles.filter((v) => v.category === 'car').length})` },
                          { id: 'bus', label: `Buses (${vehicles.filter((v) => v.category === 'bus').length})` },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setFilterCat(opt.id)}
                          className={`px-3 py-1 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                            filterCat === opt.id
                              ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                              : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-label text-xs font-semibold text-dark-on-surface-variant">Fuel Filter</span>
                    <div className="flex items-center gap-1.5">
                      {(['all', 'Petrol', 'CNG', 'Diesel'] as const).map((fuel) => (
                        <button
                          key={fuel}
                          type="button"
                          onClick={() => setFilterFuel(fuel)}
                          className={`px-3 py-1 rounded font-label text-xs font-semibold whitespace-nowrap cursor-pointer ${
                            filterFuel === fuel
                              ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                              : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                          }`}
                        >
                          {fuel === 'all' ? 'All' : fuel}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleApplyRoute}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">alt_route</span>
                <span>Update Route &amp; Recalculate Fares</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Selection Grid + Sticky Live Fare Summary */}
      <section id="vehicle-results" className="max-w-7xl mx-auto px-gutter-md md:px-page-margin py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-headline text-2xl font-bold text-dark-on-surface">Available Fleet for Your Route</h2>
                <p className="font-body text-sm text-dark-on-surface-variant">
                  Showing {filteredVehicles.length} {filteredVehicles.length === 1 ? 'vehicle' : 'vehicles'} · Actual road distance pricing
                </p>
              </div>
              <span className="font-mono text-xs text-dark-primary bg-dark-surface-container px-3 py-1 rounded border border-dark-outline-variant tabular-nums">
                Active Route: {activeRoute.km} km
              </span>
            </div>

            {filteredVehicles.length === 0 ? (
              <div className="rounded-md bg-dark-surface-container border border-dark-outline-variant p-8 text-center">
                <p className="font-headline text-lg text-dark-on-surface">No vehicles match those filters</p>
                <p className="font-body text-sm text-dark-on-surface-variant mt-1">
                  Try switching Category or Fuel Filter back to All.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterCat('all');
                    setFilterFuel('all');
                  }}
                  className="mt-4 px-4 py-2 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {filteredVehicles.map((v) => (
                  <VehicleCard key={v.id} vehicle={v} compact />
                ))}
              </div>
            )}
          </div>

          {/* Sticky Live Fare Summary */}
          <aside
            id="fare-summary"
            className="lg:col-span-4 lg:sticky lg:top-24 rounded-md bg-dark-surface-container border border-dark-outline-variant p-6 flex flex-col gap-4"
          >
            <div className="border-b border-dark-outline-variant pb-4">
              <span className="font-label text-xs font-semibold tracking-wider text-dark-primary">
                Live Fare Estimate
              </span>
              <h2 className="font-headline text-2xl font-bold text-dark-on-surface mt-1">
                {selectedVehicle.name} ({selectedFuels[selectedVehicle.id] || selectedVehicle.fuels[0]})
              </h2>
              <p className="font-body text-sm text-dark-on-surface-variant mt-1">
                {activeCorridor.shortPickup} → {activeCorridor.shortDrop} ·{' '}
                {tripType === 'roundtrip' ? 'Round Trip' : 'One Way'}
              </p>
            </div>

            <dl className="flex flex-col gap-2.5 font-body text-sm">
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">
                  Chargeable Distance ({days} {days === 1 ? 'day' : 'days'})
                </dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{summaryFare.chargeableKm} km</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Base Fare (₹{selectedVehicle.rate}/km)</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(summaryFare.base)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Driver Allowance</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(summaryFare.driver)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Highway Tolls</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(summaryFare.tolls)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">Parking Charges</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(summaryFare.parking)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-dark-on-surface-variant">GST ({pricingRules.gstPercent}%)</dt>
                <dd className="font-mono text-dark-on-surface tabular-nums">{formatINR(summaryFare.tax)}</dd>
              </div>
            </dl>

            <div className="pt-4 border-t border-dark-outline-variant flex items-center justify-between gap-4">
              <div>
                <span className="font-label text-sm font-semibold text-dark-on-surface block">Estimated Total</span>
                <span className="font-body text-xs text-dark-on-surface-variant">Confirmed after OTP &amp; dispatch</span>
              </div>
              <span className="font-mono text-2xl font-bold text-dark-primary tabular-nums">
                {formatINR(summaryFare.total)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate('customer-auth')}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">verified_user</span>
              <span>Proceed to Verify &amp; Book</span>
            </button>
          </aside>
        </div>
      </section>
    </main>
  );
};
