import React from 'react';
import { FuelType, Vehicle } from '../types/fleet';
import { formatINR, useTechx } from '../context/TechxContext';
import { VehicleImage } from './VehicleImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  compact?: boolean;
  onSelectScrollTo?: string;
}

export const VehicleCard: React.FC<VehicleCardProps> = ({
  vehicle,
  compact = false,
  onSelectScrollTo,
}) => {
  const {
    selectedVehicleId,
    setSelectedVehicleId,
    selectedFuels,
    setVehicleFuel,
    computeFare,
  } = useTechx();

  const fare = computeFare(vehicle);
  const isBooked = Boolean(vehicle.bookedUntil);
  const isSelected = !isBooked && selectedVehicleId === vehicle.id;
  const activeFuel: FuelType = selectedFuels[vehicle.id] || vehicle.fuels[0];

  const handleSelect = () => {
    if (isBooked) return;
    setSelectedVehicleId(vehicle.id);
    if (onSelectScrollTo) {
      document.getElementById(onSelectScrollTo)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <article
      className={`rounded-md bg-dark-surface-container border overflow-hidden flex flex-col justify-between transition-colors duration-150 ${
        isSelected
          ? 'border-electric-blue ring-1 ring-electric-blue'
          : 'border-dark-outline-variant hover:border-dark-primary'
      } ${isBooked ? 'opacity-75' : ''}`}
    >
      <div>
        <div className={`relative ${compact ? 'h-40' : 'h-44'} overflow-hidden bg-dark-surface-container-lowest`}>
          <VehicleImage src={vehicle.img} alt={vehicle.name} fallbackTitle={vehicle.name} />
          {isBooked && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-dark-error-container text-dark-on-error-container font-label text-xs font-semibold">
              Not Available · Booked until {vehicle.bookedUntil}
            </span>
          )}
        </div>

        <header className="p-6 pb-4 flex items-start justify-between gap-2">
          <div>
            <span className="font-label text-xs font-semibold tracking-wide text-dark-primary">
              {vehicle.typeLabel}
            </span>
            <h3 className="font-headline text-xl font-semibold text-dark-on-surface mt-1">
              {vehicle.name}
            </h3>
            <p className="font-body text-sm text-dark-on-surface-variant">
              {vehicle.seats} Seats · {vehicle.bags} Bags · {vehicle.ac}
            </p>
          </div>
          <span className="font-mono text-sm font-medium text-dark-primary bg-dark-surface-container-high px-2.5 py-1 rounded tabular-nums whitespace-nowrap shrink-0">
            ₹{vehicle.rate}/km
          </span>
        </header>

        <div className="px-6 pb-4 flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="font-label text-xs text-dark-on-surface-variant mr-1">Fuel:</span>
            {vehicle.fuels.map((f) => {
              const active = f === activeFuel;
              return (
                <button
                  key={f}
                  type="button"
                  disabled={isBooked}
                  onClick={() => setVehicleFuel(vehicle.id, f)}
                  className={`px-3 py-1 rounded-md font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isBooked ? 'cursor-not-allowed' : 'cursor-pointer'
                  } ${
                    active
                      ? 'bg-dark-secondary-container text-dark-on-secondary-container'
                      : 'bg-dark-surface-container-high text-dark-on-surface-variant hover:text-dark-on-surface'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>

          <div className="flex items-baseline justify-between pt-3 border-t border-dark-outline-variant">
            <span className="font-body text-sm text-dark-on-surface-variant">
              Est. Fare (min {vehicle.minKm} km)
            </span>
            <span className="font-mono text-xl font-medium text-dark-on-surface tabular-nums">
              {formatINR(fare.total)}
            </span>
          </div>
        </div>
      </div>

      <footer className="p-6 pt-0">
        <button
          type="button"
          disabled={isBooked}
          onClick={handleSelect}
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded font-label text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
            isBooked
              ? 'bg-dark-surface-container-highest text-dark-outline cursor-not-allowed'
              : isSelected
              ? 'bg-dark-primary text-dark-on-primary cursor-pointer'
              : 'bg-dark-primary-container text-dark-on-primary-container hover:bg-dark-primary cursor-pointer'
          }`}
        >
          <span>
            {isBooked
              ? 'Not Available (Booked)'
              : isSelected
              ? onSelectScrollTo
                ? 'Selected · View Breakdown'
                : 'Selected Vehicle'
              : `Select ${vehicle.name}`}
          </span>
        </button>
      </footer>
    </article>
  );
};
