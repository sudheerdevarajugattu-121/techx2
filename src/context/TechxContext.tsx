import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ActiveBooking,
  AppScreen,
  ConfirmedOwnerTrip,
  Corridor,
  FuelType,
  OwnerTripAlert,
  PendingVehicleSubmission,
  PricingRules,
  PublishedFleetAddition,
  TripType,
  Vehicle,
} from '../types/fleet';
import {
  INITIAL_BOOKING,
  INITIAL_CONFIRMED_OWNER_TRIPS,
  INITIAL_CORRIDORS,
  INITIAL_OWNER_ALERTS,
  INITIAL_PENDING_SUBMISSIONS,
  INITIAL_PRICING_RULES,
  INITIAL_PUBLISHED_ADDITIONS,
  INITIAL_VEHICLES,
} from '../data/fleetData';

export interface FareBreakdown {
  chargeableKm: number;
  base: number;
  driver: number;
  tolls: number;
  parking: number;
  tax: number;
  total: number;
}

interface TechxContextValue {
  screen: AppScreen;
  navigate: (screen: AppScreen, scrollToId?: string) => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;

  corridors: Record<string, Corridor>;
  corridorKey: string;
  setCorridorKey: (key: string) => void;
  routeVariant: 'primary' | 'alt';
  setRouteVariant: (v: 'primary' | 'alt') => void;
  updateCorridorPrimaryKm: (key: string, km: number) => void;

  pickupInput: string;
  setPickupInput: (val: string) => void;
  dropInput: string;
  setDropInput: (val: string) => void;
  swapLocations: () => void;

  tripType: TripType;
  setTripType: (t: TripType) => void;
  startDate: string;
  setStartDate: (d: string) => void;
  endDate: string;
  setEndDate: (d: string) => void;
  days: number;
  setDays: (d: number) => void;

  vehicles: Vehicle[];
  selectedVehicleId: string;
  setSelectedVehicleId: (id: string) => void;
  selectedFuels: Record<string, FuelType>;
  setVehicleFuel: (vehicleId: string, fuel: FuelType) => void;
  computeFare: (vehicle: Vehicle, overrideKm?: number) => FareBreakdown;

  pricingRules: PricingRules;
  updatePricingRules: (rules: PricingRules) => void;

  activeBooking: ActiveBooking;
  confirmNewBooking: (params: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
  }) => void;
  toggleBookingCompleted: () => void;

  ownerOnline: boolean;
  setOwnerOnline: (online: boolean) => void;
  ownerAlerts: OwnerTripAlert[];
  confirmedOwnerTrips: ConfirmedOwnerTrip[];
  ownerStats: {
    totalEarned: number;
    monthEarned: number;
    completedTrips: number;
    pendingPayout: number;
  };
  grabOwnerTrip: (alertId: string) => void;
  declineOwnerTrip: (alertId: string) => void;
  simulateOwnerRequest: () => void;

  pendingSubmissions: PendingVehicleSubmission[];
  publishedAdditions: PublishedFleetAddition[];
  submitOnboardingVehicle: (sub: Omit<PendingVehicleSubmission, 'id'>) => void;
  approveSubmission: (id: string, rate: number, minKm: number, category: 'car' | 'bus') => void;
  rejectSubmission: (id: string) => void;
}

const TechxContext = createContext<TechxContextValue | null>(null);

const HASH_TO_SCREEN: Record<string, AppScreen> = {
  home: 'home',
  'route-map': 'route-map',
  'verify-otp': 'customer-auth',
  confirmation: 'booking-confirmation',
  'owner-onboarding': 'owner-onboarding',
  'owner-portal': 'owner-portal',
  admin: 'admin-console',
};

const SCREEN_TO_HASH: Record<AppScreen, string> = {
  home: 'home',
  'route-map': 'route-map',
  'customer-auth': 'verify-otp',
  'booking-confirmation': 'confirmation',
  'owner-onboarding': 'owner-onboarding',
  'owner-portal': 'owner-portal',
  'admin-console': 'admin',
};

function readInitialScreen(): AppScreen {
  const hash = window.location.hash.replace('#', '');
  return HASH_TO_SCREEN[hash] || 'home';
}

export function formatINR(amount: number): string {
  return '₹' + Math.round(amount).toLocaleString('en-IN');
}

export function formatShortDate(isoDate: string): string {
  if (!isoDate) return '19 Dec';
  const d = new Date(isoDate + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export const TechxProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<AppScreen>(readInitialScreen);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [corridors, setCorridors] = useState<Record<string, Corridor>>(INITIAL_CORRIDORS);
  const [corridorKey, setCorridorKeyState] = useState<string>('mumbai-pune');
  const [routeVariant, setRouteVariant] = useState<'primary' | 'alt'>('primary');
  const [pickupInput, setPickupInput] = useState<string>(INITIAL_CORRIDORS['mumbai-pune'].pickup);
  const [dropInput, setDropInput] = useState<string>(INITIAL_CORRIDORS['mumbai-pune'].drop);

  const [tripType, setTripType] = useState<TripType>('oneway');
  const [startDate, setStartDate] = useState<string>('2026-12-18');
  const [endDate, setEndDate] = useState<string>('2026-12-19');
  const [days, setDays] = useState<number>(2);

  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('xuv700');
  const [selectedFuels, setSelectedFuels] = useState<Record<string, FuelType>>(() => {
    const map: Record<string, FuelType> = {};
    INITIAL_VEHICLES.forEach((v) => {
      map[v.id] = v.id === 'innova' || v.id === 'xuv500' || v.id === 'xuv700' || v.id === 'scorpio' || v.category === 'bus' ? 'Diesel' : v.fuels[0];
    });
    return map;
  });

  const [pricingRules, setPricingRules] = useState<PricingRules>(INITIAL_PRICING_RULES);
  const [activeBooking, setActiveBooking] = useState<ActiveBooking>(INITIAL_BOOKING);

  const [ownerOnline, setOwnerOnline] = useState<boolean>(true);
  const [ownerAlerts, setOwnerAlerts] = useState<OwnerTripAlert[]>(INITIAL_OWNER_ALERTS);
  const [confirmedOwnerTrips, setConfirmedOwnerTrips] = useState<ConfirmedOwnerTrip[]>(INITIAL_CONFIRMED_OWNER_TRIPS);
  const [ownerStats, setOwnerStats] = useState({
    totalEarned: 148650,
    monthEarned: 34200,
    completedTrips: 24,
    pendingPayout: 5240,
  });

  const [pendingSubmissions, setPendingSubmissions] = useState<PendingVehicleSubmission[]>(INITIAL_PENDING_SUBMISSIONS);
  const [publishedAdditions, setPublishedAdditions] = useState<PublishedFleetAddition[]>(INITIAL_PUBLISHED_ADDITIONS);

  useEffect(() => {
    const onHashChange = () => {
      setScreen(readInitialScreen());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextScreen: AppScreen, scrollToId?: string) => {
    setScreen(nextScreen);
    const nextHash = '#' + SCREEN_TO_HASH[nextScreen];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (scrollToId) {
      window.setTimeout(() => {
        document.getElementById(scrollToId)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  };

  const setCorridorKey = (key: string) => {
    setCorridorKeyState(key);
    setRouteVariant('primary');
    const c = corridors[key];
    if (c) {
      setPickupInput(c.pickup);
      setDropInput(c.drop);
    }
  };

  const updateCorridorPrimaryKm = (key: string, km: number) => {
    setCorridors((prev) => {
      const target = prev[key];
      if (!target) return prev;
      return {
        ...prev,
        [key]: {
          ...target,
          primary: {
            ...target.primary,
            km,
            time: `${Math.max(1, Math.floor(km / 54))}h ${Math.round(((km / 54) % 1) * 60)}m`,
          },
        },
      };
    });
  };

  const swapLocations = () => {
    setPickupInput(dropInput);
    setDropInput(pickupInput);
  };

  const setVehicleFuel = (vehicleId: string, fuel: FuelType) => {
    setSelectedFuels((prev) => ({ ...prev, [vehicleId]: fuel }));
  };

  const computeFare = useMemo(() => {
    return (vehicle: Vehicle, overrideKm?: number): FareBreakdown => {
      const activeCorridor = corridors[corridorKey] || INITIAL_CORRIDORS['mumbai-pune'];
      const activeRoute = routeVariant === 'primary' ? activeCorridor.primary : activeCorridor.alt;
      const baseDistance = overrideKm ?? activeRoute.km;
      const effectiveDistance = tripType === 'roundtrip' ? baseDistance * 2 : baseDistance;
      const chargeableKm = Math.max(effectiveDistance, vehicle.minKm);
      const base = chargeableKm * vehicle.rate;
      const perDayAllowance =
        vehicle.category === 'bus' ? pricingRules.busDriverAllowancePerDay : pricingRules.carDriverAllowancePerDay;
      const driver = perDayAllowance * days;
      const tolls = tripType === 'roundtrip' ? activeRoute.tolls * 2 : activeRoute.tolls;
      const parking = vehicle.category === 'bus' ? 400 : 150;
      const subtotal = base + driver + tolls + parking;
      const tax = subtotal * (pricingRules.gstPercent / 100);
      return {
        chargeableKm,
        base,
        driver,
        tolls,
        parking,
        tax,
        total: subtotal + tax,
      };
    };
  }, [corridors, corridorKey, routeVariant, tripType, days, pricingRules]);

  const confirmNewBooking = ({
    customerName,
    customerEmail,
    customerPhone,
  }: {
    customerName: string;
    customerEmail: string;
    customerPhone: string;
  }) => {
    const v = vehicles.find((item) => item.id === selectedVehicleId) || vehicles.find((item) => !item.bookedUntil) || vehicles[0];
    const fuel = selectedFuels[v.id] || v.fuels[0];
    const fare = computeFare(v);
    const activeCorridor = corridors[corridorKey] || INITIAL_CORRIDORS['mumbai-pune'];
    const activeRoute = routeVariant === 'primary' ? activeCorridor.primary : activeCorridor.alt;
    const bookingId = `TX-2026-${Math.floor(8422 + Math.random() * 500)}`;
    const lockUntil = formatShortDate(endDate);

    setVehicles((prev) =>
      prev.map((item) => (item.id === v.id ? { ...item, bookedUntil: lockUntil } : item)),
    );

    setActiveBooking({
      bookingId,
      customerName: customerName || 'Aarav Mehta',
      customerEmail: customerEmail || 'aarav.mehta@gmail.com',
      customerPhone: customerPhone || '+91 98204 51120',
      vehicleId: v.id,
      vehicleName: `${v.name} (${fuel})`,
      fuel,
      plateNumber: v.plateNumber || 'MH 12 TX 4589',
      chauffeurName: 'Rajesh Shinde',
      ownerName: v.ownerName || 'Vikram Patil',
      ownerPhone: '+91 98201 77430',
      pickup: pickupInput || activeCorridor.pickup,
      drop: dropInput || activeCorridor.drop,
      startDate,
      endDate,
      tripType,
      distanceKm: fare.chargeableKm,
      duration: activeRoute.time,
      totalAmount: Math.round(fare.total),
      status: 'CONFIRMED',
    });

    const newAlert: OwnerTripAlert = {
      id: `trip-alert-${Date.now()}`,
      reqCode: `REQ #${bookingId.slice(-4)}`,
      customerName: customerName || 'Aarav Mehta',
      customerPhone: customerPhone || '+91 98204 51120',
      vehicleLabel: `${v.name} (${fuel})`,
      distanceKm: fare.chargeableKm,
      tripTypeLabel: tripType === 'roundtrip' ? 'Round Trip' : 'One Way',
      estimatedFare: Math.round(fare.total),
      ownerShare: Math.round(fare.total * 0.85),
      dateTimeLabel: `${formatShortDate(startDate)} 2026 · 09:30 AM`,
      pickupAddress: pickupInput || activeCorridor.pickup,
      dropAddress: dropInput || activeCorridor.drop,
      notes: 'Verified OTP traveler · Call customer before arrival',
      countdownSec: 180,
    };

    setOwnerAlerts((prev) => [newAlert, ...prev]);

    navigate('booking-confirmation');
  };

  const toggleBookingCompleted = () => {
    setActiveBooking((prev) => {
      const nextStatus = prev.status === 'CONFIRMED' ? 'COMPLETED' : 'CONFIRMED';
      const lockUntil = nextStatus === 'CONFIRMED' ? formatShortDate(prev.endDate) : undefined;
      setVehicles((vList) =>
        vList.map((v) => (v.id === prev.vehicleId ? { ...v, bookedUntil: lockUntil } : v)),
      );
      setPublishedAdditions((pubs) =>
        pubs.map((p) =>
          p.plateNumber === prev.plateNumber
            ? {
                ...p,
                isBooked: nextStatus === 'CONFIRMED',
                statusLabel: nextStatus === 'CONFIRMED' ? `Booked until ${formatShortDate(prev.endDate)}` : 'Available on Website',
              }
            : p,
        ),
      );
      return { ...prev, status: nextStatus };
    });
  };

  const grabOwnerTrip = (alertId: string) => {
    const target = ownerAlerts.find((a) => a.id === alertId);
    if (!target || target.grabbed) return;

    const bookingCode = `TX-2026-${target.reqCode.replace(/\D/g, '') || '8425'}`;
    setOwnerAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, grabbed: true, bookingId: bookingCode } : a)),
    );
    setOwnerStats((prev) => ({
      ...prev,
      pendingPayout: prev.pendingPayout + target.ownerShare,
    }));
    setConfirmedOwnerTrips((prev) => [
      {
        id: `ot-${Date.now()}`,
        bookingId: bookingCode,
        routeLabel: `${target.pickupAddress.split(',')[0]} → ${target.dropAddress.split(',')[0]}`,
        vehicleLabel: target.vehicleLabel,
        customerName: target.customerName,
        customerPhone: target.customerPhone,
        passengers: 4,
        payoutAmount: target.ownerShare,
        status: 'Pending Payout',
      },
      ...prev,
    ]);
  };

  const declineOwnerTrip = (alertId: string) => {
    setOwnerAlerts((prev) => prev.filter((a) => a.id !== alertId));
  };

  const simulateOwnerRequest = () => {
    if (!ownerOnline) setOwnerOnline(true);
    const id = `trip-alert-${Date.now()}`;
    const num = Math.floor(8425 + Math.random() * 90);
    setOwnerAlerts((prev) => [
      {
        id,
        reqCode: `REQ #${num}`,
        customerName: 'Priya Nair',
        customerPhone: '+91 98192 55310',
        vehicleLabel: 'Innova Crysta (Diesel)',
        distanceKm: 168,
        tripTypeLabel: 'Round Trip',
        estimatedFare: 8940,
        ownerShare: 7450,
        dateTimeLabel: '19 Dec 2026 · 07:00 AM',
        pickupAddress: '14th Road, Bandra West, Mumbai',
        dropAddress: 'Alibaug Beach Resort',
        notes: '5 Passengers · 4 Bags · Call customer for gate entry pin',
        countdownSec: 180,
      },
      ...prev,
    ]);
  };

  const submitOnboardingVehicle = (sub: Omit<PendingVehicleSubmission, 'id'>) => {
    const newSub: PendingVehicleSubmission = {
      ...sub,
      id: `sub-${Date.now()}`,
    };
    setPendingSubmissions((prev) => [newSub, ...prev]);
  };

  const approveSubmission = (id: string, rate: number, minKm: number, category: 'car' | 'bus') => {
    const target = pendingSubmissions.find((s) => s.id === id);
    if (!target) return;

    setPendingSubmissions((prev) => prev.filter((s) => s.id !== id));
    setPublishedAdditions((prev) => [
      {
        id: `pub-${Date.now()}`,
        vehicleName: `${target.vehicleName} (${target.fuel})`,
        plateNumber: target.plateNumber,
        rate,
        minKm,
        statusLabel: 'Live & Available',
        isBooked: false,
      },
      ...prev,
    ]);

    const newVehicle: Vehicle = {
      id: `custom-${Date.now()}`,
      name: target.vehicleName,
      category,
      typeLabel: category === 'bus' ? `${target.seats}-Seater Coach` : `${target.seats}-Seater Verified Vehicle`,
      seats: target.seats,
      bags: target.bags,
      ac: target.ac,
      fuels: [target.fuel],
      rate,
      minKm,
      img: target.img,
      plateNumber: target.plateNumber,
      ownerName: target.ownerName,
    };

    setVehicles((prev) => [...prev, newVehicle]);
    setSelectedFuels((prev) => ({ ...prev, [newVehicle.id]: target.fuel }));
  };

  const rejectSubmission = (id: string) => {
    setPendingSubmissions((prev) => prev.filter((s) => s.id !== id));
  };

  const updatePricingRules = (rules: PricingRules) => {
    setPricingRules(rules);
  };

  const toggleReducedMotion = () => {
    setReducedMotion((prev) => !prev);
  };

  return (
    <TechxContext.Provider
      value={{
        screen,
        navigate,
        reducedMotion,
        toggleReducedMotion,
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
        setSelectedVehicleId,
        selectedFuels,
        setVehicleFuel,
        computeFare,
        pricingRules,
        updatePricingRules,
        activeBooking,
        confirmNewBooking,
        toggleBookingCompleted,
        ownerOnline,
        setOwnerOnline,
        ownerAlerts,
        confirmedOwnerTrips,
        ownerStats,
        grabOwnerTrip,
        declineOwnerTrip,
        simulateOwnerRequest,
        pendingSubmissions,
        publishedAdditions,
        submitOnboardingVehicle,
        approveSubmission,
        rejectSubmission,
      }}
    >
      <div className={reducedMotion ? 'reduce-motion min-h-screen flex flex-col' : 'min-h-screen flex flex-col'}>
        {children}
      </div>
    </TechxContext.Provider>
  );
};

export function useTechx(): TechxContextValue {
  const ctx = useContext(TechxContext);
  if (!ctx) throw new Error('useTechx must be used inside TechxProvider');
  return ctx;
}
