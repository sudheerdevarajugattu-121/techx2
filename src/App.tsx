/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TechxProvider, useTechx } from './context/TechxContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeScreen } from './screens/HomeScreen';
import { RouteMapScreen } from './screens/RouteMapScreen';
import { CustomerAuthScreen } from './screens/CustomerAuthScreen';
import { BookingConfirmationScreen } from './screens/BookingConfirmationScreen';
import { OwnerOnboardingScreen } from './screens/OwnerOnboardingScreen';
import { OwnerPortalScreen } from './screens/OwnerPortalScreen';
import { AdminConsoleScreen } from './screens/AdminConsoleScreen';

const AppShell: React.FC = () => {
  const { screen } = useTechx();

  return (
    <>
      <Header />
      {screen === 'home' && <HomeScreen />}
      {screen === 'route-map' && <RouteMapScreen />}
      {screen === 'customer-auth' && <CustomerAuthScreen />}
      {screen === 'booking-confirmation' && <BookingConfirmationScreen />}
      {screen === 'owner-onboarding' && <OwnerOnboardingScreen />}
      {screen === 'owner-portal' && <OwnerPortalScreen />}
      {screen === 'admin-console' && <AdminConsoleScreen />}
      <Footer />
    </>
  );
};

export default function App() {
  return (
    <TechxProvider>
      <AppShell />
    </TechxProvider>
  );
}
