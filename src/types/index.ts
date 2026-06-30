export type UserRole = "customer" | "owner" | "admin";

export type VehicleType = "car" | "bike";
export type Transmission = "manual" | "automatic";
export type FuelType = "petrol" | "diesel" | "electric" | "cng";
export type PaymentMethod = "upi" | "cod";
export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type RentalDuration = "6h" | "12h" | "24h" | "multi";

export interface VehiclePricing {
  hours6: number;
  hours12: number;
  hours24: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  verified: boolean;
  avatar?: string;
  createdAt: string;
}

export interface Vehicle {
  id: string;
  fleetSlug: string;
  ownerId: string;
  ownerName: string;
  ownerAvatar?: string;
  ownerVerified: boolean;
  name: string;
  brand: string;
  model: string;
  type: VehicleType;
  year: number;
  transmission: Transmission;
  fuelType: FuelType;
  seats?: number;
  /** Official tiered pricing — source of truth for fleet vehicles */
  pricing: VehiclePricing;
  /** 24-hour rate; used for filters and multi-day bookings */
  pricePerDay: number;
  location: string;
  images: string[];
  description: string;
  features: string[];
  rating: number;
  reviewCount: number;
  available: boolean;
  featured: boolean;
  /** Company-owned Rent Go fleet — cannot be deleted */
  isFleetAsset: boolean;
  unavailableDates: string[];
  createdAt: string;
}

export interface Booking {
  id: string;
  bookingCode: string;
  vehicleId: string;
  vehicleName: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  startDate: string;
  endDate: string;
  rentalDuration: RentalDuration;
  totalDays: number;
  pricePerDay: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: BookingStatus;
  pickupLocation: string;
  notes?: string;
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  vehicleId?: string;
  rating: number;
  comment: string;
  location: string;
  createdAt: string;
}

export interface VehicleFilters {
  search: string;
  type: VehicleType | "all";
  brand: string;
  transmission: Transmission | "all";
  fuelType: FuelType | "all";
  minPrice: number;
  maxPrice: number;
  location: string;
  fleetOnly: boolean;
}
