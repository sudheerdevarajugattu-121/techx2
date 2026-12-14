import React from 'react';
import { useTechx } from '../context/TechxContext';

export const Footer: React.FC = () => {
  const { navigate, reducedMotion, toggleReducedMotion } = useTechx();

  return (
    <footer id="contact" className="bg-dark-surface-container-lowest border-t border-dark-outline-variant py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-page-margin grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="md:col-span-2 flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-2">
            <span className="font-headline text-title-lg font-bold text-dark-on-surface">TECHX TRAVELS</span>
            <span className="font-mono text-sm text-dark-primary">· Y5&apos;S Certified</span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
            Your Journey. Our Responsibility. Intercity SUVs, sedans, and luxury AC coaches with transparent road-distance pricing.
          </p>
          <div className="pt-2">
            <button
              type="button"
              aria-pressed={reducedMotion}
              onClick={toggleReducedMotion}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-dark-surface-container-high border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface font-label text-xs transition-colors duration-150 cursor-pointer"
            >
              <span className="material-symbols-outlined text-sm" aria-hidden="true">motion_photos_paused</span>
              <span>{reducedMotion ? 'Motion: Reduced' : 'Motion: Standard'}</span>
            </button>
          </div>
        </div>

        <div>
          <h3 className="font-headline text-title-md font-semibold text-dark-on-surface mb-gutter-sm">
            Dispatch &amp; Support
          </h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            <li>Hotline: +91 22 4890 5500</li>
            <li>Email: dispatch@techxtravels.in</li>
            <li>WhatsApp: 24/7 Enquiry Desk</li>
          </ul>
        </div>

        <div>
          <h3 className="font-headline text-title-md font-semibold text-dark-on-surface mb-gutter-sm">Portals</h3>
          <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-dark-on-surface-variant">
            <li>
              <button type="button" onClick={() => navigate('home', 'booking-engine')} className="hover:text-dark-primary cursor-pointer text-left">
                Book a Journey
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('route-map')} className="hover:text-dark-primary cursor-pointer text-left">
                Interactive Route Map
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('owner-onboarding')} className="hover:text-dark-primary cursor-pointer text-left">
                Car Owner Onboarding
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('owner-portal')} className="hover:text-dark-primary cursor-pointer text-left">
                Car Owner Trip Portal
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('admin-console')} className="hover:text-dark-primary cursor-pointer text-left">
                Admin Fleet Console
              </button>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
