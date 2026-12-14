export type AppScreen =
  | 'home'
  | 'route-map'
  | 'customer-auth'
  | 'booking-confirmation'
  | 'owner-onboarding'
  | 'owner-portal'
  | 'admin-console';

export type TripType = 'oneway' | 'roundtrip';
export type VehicleCategory = 'car' | 'bus';
export type FuelType = 'Petrol' | 'CNG' | 'Diesel';

export interface Vehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  typeLabel: string;
  seats: number;
  bags: number;
  ac: string;
  fuels: FuelType[];
  rate: number;
  minKm: number;
  img: string;
  plateNumber?: string;
  ownerName?: string;
  bookedUntil?: string;
}

export interface RouteOption {
  name: string;
  km: number;
  time: string;
  tolls: number;
}

export interface Corridor {
  key: string;
  label: string;
  pickup: string;
  drop: string;
  shortPickup: string;
  shortDrop: string;
  tollPlaza: string;
  primary: RouteOption;
  alt: RouteOption;
}

export interface PricingRules {
  carDriverAllowancePerDay: number;
  busDriverAllowancePerDay: number;
  gstPercent: number;
}

export interface ActiveBooking {
  bookingId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  vehicleId: string;
  vehicleName: string;
  fuel: FuelType;
  plateNumber: string;
  chauffeurName: string;
  ownerName: string;
  ownerPhone: string;
  pickup: string;
  drop: string;
  startDate: string;
  endDate: string;
  tripType: TripType;
  distanceKm: number;
  duration: string;
  totalAmount: number;
  status: 'CONFIRMED' | 'COMPLETED';
}

export interface OwnerTripAlert {
  id: string;
  reqCode: string;
  customerName: string;
  customerPhone: string;
  vehicleLabel: string;
  distanceKm: number;
  tripTypeLabel: string;
  estimatedFare: number;
  ownerShare: number;
  dateTimeLabel: string;
  pickupAddress: string;
  dropAddress: string;
  notes: string;
  countdownSec: number;
  grabbed?: boolean;
  bookingId?: string;
}

export interface ConfirmedOwnerTrip {
  id: string;
  bookingId: string;
  routeLabel: string;
  vehicleLabel: string;
  customerName: string;
  customerPhone: string;
  passengers: number;
  payoutAmount: number;
  status: 'Pending Payout' | 'Paid';
}

export interface PendingVehicleSubmission {
  id: string;
  badgeLabel: string;
  plateNumber: string;
  vehicleName: string;
  fuel: FuelType;
  seats: number;
  bags: number;
  ac: string;
  ownerName: string;
  ownerPhone: string;
  rcFileName: string;
  photoCountLabel: string;
  insuranceLabel: string;
  rate: number;
  minKm: number;
  category: VehicleCategory;
  img: string;
}

export interface PublishedFleetAddition {
  id: string;
  vehicleName: string;
  plateNumber: string;
  rate: number;
  minKm: number;
  statusLabel: string;
  isBooked?: boolean;
}
