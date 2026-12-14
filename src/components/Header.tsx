import React from 'react';
import { useTechx } from '../context/TechxContext';
import { Y5sLogo } from './Y5sLogo';
import { AppScreen } from '../types/fleet';

export const Header: React.FC = () => {
  const { screen, navigate, ownerOnline, setOwnerOnline, pendingSubmissions } = useTechx();

  const navItems: { label: string; target: AppScreen; scrollId?: string }[] = [
    { label: 'Home', target: 'home' },
    { label: 'Route Map', target: 'route-map' },
    { label: 'Fleet', target: 'home', scrollId: 'cars-fleet' },
    { label: 'Owner Portal', target: 'owner-portal' },
    { label: 'Admin', target: 'admin-console' },
  ];

  const isNavActive = (item: { label: string; target: AppScreen; scrollId?: string }) => {
    if (item.label === 'Fleet') return false;
    if (item.label === 'Owner Portal') return screen === 'owner-portal' || screen === 'owner-onboarding';
    return screen === item.target;
  };

  return (
    <header className="sticky top-0 z-40 bg-dark-surface/85 backdrop-blur-md border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Lockup */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary rounded shrink-0"
        >
          <Y5sLogo />
          <span className="font-headline text-lg sm:text-xl font-bold text-dark-on-surface tracking-tight whitespace-nowrap shrink-0">
            TECHX TRAVELS
          </span>
        </button>

        {/* Zone 2: Single-line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const active = isNavActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigate(item.target, item.scrollId)}
                className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'text-dark-primary underline underline-offset-8 decoration-2 decoration-electric-blue'
                    : 'text-dark-on-surface-variant hover:text-dark-on-surface hover:underline underline-offset-8'
                }`}
              >
                {item.label}
                {item.target === 'admin-console' && pendingSubmissions.length > 0 && (
                  <span className="ml-1.5 font-mono text-xs text-warning tabular-nums">
                    ({pendingSubmissions.length})
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (contextual to active portal) */}
        <div className="flex items-center gap-3 shrink-0">
          {screen === 'owner-portal' ? (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-surface-container-high border border-dark-outline-variant">
              <span className="hidden sm:inline font-label text-sm text-dark-on-surface whitespace-nowrap">
                Trip Alerts: {ownerOnline ? 'ON' : 'OFF'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={ownerOnline}
                aria-label="Toggle car availability ON or OFF"
                onClick={() => setOwnerOnline(!ownerOnline)}
                className={`inline-flex items-center px-3 py-1 rounded font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary ${
                  ownerOnline
                    ? 'bg-success text-on-success'
                    : 'bg-dark-surface-container text-dark-on-surface-variant border border-dark-outline-variant'
                }`}
              >
                {ownerOnline ? 'ON' : 'OFF'}
              </button>
            </div>
          ) : screen === 'customer-auth' ? (
            <button
              type="button"
              onClick={() => navigate('route-map')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">arrow_back</span>
              <span>Back to Route</span>
            </button>
          ) : screen === 'owner-onboarding' ? (
            <button
              type="button"
              onClick={() => navigate('owner-portal')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-dark-primary-container text-dark-on-primary-container hover:bg-dark-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-base" aria-hidden="true">notifications_active</span>
              <span>Owner Console</span>
            </button>
          ) : screen === 'admin-console' ? (
            <button
              type="button"
              onClick={() => navigate('home')}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface hover:border-dark-primary font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
            >
              <span>Public Fleet</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate('home', 'booking-engine')}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded bg-dark-primary-container text-dark-on-primary-container font-label text-sm font-semibold hover:bg-dark-primary whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <span>Book Your Journey</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Compact Navigation Bar */}
      <div className="lg:hidden border-t border-dark-outline-variant/60 bg-dark-surface-container-lowest/90 px-gutter-md py-2 flex items-center gap-4 overflow-x-auto">
        {navItems.map((item) => {
          const active = isNavActive(item);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => navigate(item.target, item.scrollId)}
              className={`font-label text-xs font-semibold whitespace-nowrap shrink-0 py-1 ${
                active ? 'text-dark-primary' : 'text-dark-on-surface-variant'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};
