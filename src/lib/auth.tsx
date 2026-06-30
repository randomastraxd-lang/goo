"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Booking, User, UserRole, Vehicle } from "@/types";
import { generateBookingCode, generateId } from "@/lib/utils";
import { storage, DATA_VERSION } from "@/lib/storage";
import { getModelImages, withResolvedImages } from "@/lib/vehicle-images";
import { syncFleetVehicles, isFleetVehicle } from "@/lib/fleet";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  vehicles: Vehicle[];
  bookings: Booking[];
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
    role: UserRole;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  addVehicle: (vehicle: Omit<Vehicle, "id" | "createdAt" | "ownerId" | "ownerName" | "ownerVerified" | "fleetSlug" | "isFleetAsset">) => void;
  updateVehicle: (id: string, updates: Partial<Vehicle>) => void;
  deleteVehicle: (id: string) => { success: boolean; error?: string };
  updateFleetVehicle: (id: string, updates: Partial<Pick<Vehicle, "available" | "unavailableDates">>) => void;
  syncFleet: () => void;
  createBooking: (booking: Omit<Booking, "id" | "bookingCode" | "createdAt" | "status">) => Booking;
  updateBookingStatus: (id: string, status: Booking["status"]) => void;
  refreshData: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const seedUsers: User[] = [
  {
    id: "admin-1",
    name: "Rent Go Admin",
    email: "admin@rentgo.in",
    phone: "9876543210",
    password: "admin123",
    role: "admin",
    verified: true,
    createdAt: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "owner-1",
    name: "Rajen Das",
    email: "rajen@example.com",
    phone: "9876543211",
    password: "owner123",
    role: "owner",
    verified: true,
    createdAt: "2025-01-01T00:00:00.000Z",
  },
  {
    id: "customer-1",
    name: "Ankur Saikia",
    email: "ankur@example.com",
    phone: "9876543212",
    password: "customer123",
    role: "customer",
    verified: true,
    createdAt: "2025-01-01T00:00:00.000Z",
  },
];

function persistVehicles(vehicles: Vehicle[]) {
  const synced = syncFleetVehicles(vehicles);
  storage.setVehicles(synced);
  return synced.map((v) => withResolvedImages(v));
}

function migrateIfNeeded() {
  if (storage.getDataVersion() >= DATA_VERSION) return;

  const existing = storage.getVehicles();
  const synced = syncFleetVehicles(existing);
  storage.setVehicles(synced);
  storage.setDataVersion(DATA_VERSION);
}

function initializeStorage() {
  if (!storage.isInitialized()) {
    storage.setUsers(seedUsers);
    storage.setVehicles(syncFleetVehicles([]));
    storage.setBookings([]);
    storage.setInitialized();
    storage.setDataVersion(DATA_VERSION);
    return;
  }
  migrateIfNeeded();
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const refreshData = useCallback(() => {
    initializeStorage();
    const synced = persistVehicles(storage.getVehicles());
    setVehicles(synced);
    setBookings(storage.getBookings());
    const sessionId = storage.getSession();
    if (sessionId) {
      const users = storage.getUsers();
      setUser(users.find((u) => u.id === sessionId) ?? null);
    }
  }, []);

  useEffect(() => {
    refreshData();
    setLoading(false);
  }, [refreshData]);

  const login = useCallback(async (email: string, password: string) => {
    initializeStorage();
    const users = storage.getUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) return { success: false, error: "Invalid email or password" };
    storage.setSession(found.id);
    setUser(found);
    return { success: true };
  }, []);

  const register = useCallback(
    async (data: {
      name: string;
      email: string;
      phone: string;
      password: string;
      role: UserRole;
    }) => {
      initializeStorage();
      const users = storage.getUsers();
      if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
        return { success: false, error: "Email already registered" };
      }
      const newUser: User = {
        id: generateId(),
        ...data,
        verified: data.role === "customer",
        createdAt: new Date().toISOString(),
      };
      const updated = [...users, newUser];
      storage.setUsers(updated);
      storage.setSession(newUser.id);
      setUser(newUser);
      return { success: true };
    },
    []
  );

  const logout = useCallback(() => {
    storage.setSession(null);
    setUser(null);
  }, []);

  const addVehicle = useCallback(
    (
      vehicle: Omit<
        Vehicle,
        "id" | "createdAt" | "ownerId" | "ownerName" | "ownerVerified" | "fleetSlug" | "isFleetAsset"
      >
    ) => {
      if (!user) return;
      const dayRate = vehicle.pricing?.hours24 ?? vehicle.pricePerDay;
      const newVehicle: Vehicle = {
        ...vehicle,
        id: generateId(),
        fleetSlug: `user-${generateId()}`,
        ownerId: user.id,
        ownerName: user.name,
        ownerVerified: user.verified,
        isFleetAsset: false,
        pricing: vehicle.pricing ?? {
          hours6: Math.round(dayRate * 0.45),
          hours12: Math.round(dayRate * 0.65),
          hours24: dayRate,
        },
        pricePerDay: dayRate,
        images:
          vehicle.images.length > 0
            ? vehicle.images
            : getModelImages(vehicle.brand, vehicle.model, vehicle.name),
        createdAt: new Date().toISOString(),
      };
      const updated = persistVehicles([...storage.getVehicles(), newVehicle]);
      setVehicles(updated);
    },
    [user]
  );

  const updateVehicle = useCallback((id: string, updates: Partial<Vehicle>) => {
    const target = storage.getVehicles().find((v) => v.id === id);
    if (target && isFleetVehicle(target)) {
      return;
    }
    const updated = storage
      .getVehicles()
      .map((v) => (v.id === id ? withResolvedImages({ ...v, ...updates }) : v));
    const synced = persistVehicles(updated);
    setVehicles(synced);
  }, []);

  const updateFleetVehicle = useCallback(
    (id: string, updates: Partial<Pick<Vehicle, "available" | "unavailableDates">>) => {
      const updated = storage.getVehicles().map((v) => {
        if (v.id !== id || !v.isFleetAsset) return v;
        return { ...v, ...updates };
      });
      storage.setVehicles(updated);
      setVehicles(updated.map((v) => withResolvedImages(v)));
    },
    []
  );

  const syncFleet = useCallback(() => {
    const synced = persistVehicles(storage.getVehicles());
    setVehicles(synced);
  }, []);

  const deleteVehicle = useCallback((id: string) => {
    const target = storage.getVehicles().find((v) => v.id === id);
    if (target && isFleetVehicle(target)) {
      return { success: false, error: "Rent Go fleet vehicles cannot be deleted." };
    }
    const updated = storage.getVehicles().filter((v) => v.id !== id);
    const synced = persistVehicles(updated);
    setVehicles(synced);
    return { success: true };
  }, []);

  const createBooking = useCallback(
    (booking: Omit<Booking, "id" | "bookingCode" | "createdAt" | "status">) => {
      const newBooking: Booking = {
        ...booking,
        id: generateId(),
        bookingCode: generateBookingCode(),
        status: "confirmed",
        createdAt: new Date().toISOString(),
      };
      const updated = [...storage.getBookings(), newBooking];
      storage.setBookings(updated);
      setBookings(updated);
      return newBooking;
    },
    []
  );

  const updateBookingStatus = useCallback((id: string, status: Booking["status"]) => {
    const updated = storage.getBookings().map((b) => (b.id === id ? { ...b, status } : b));
    storage.setBookings(updated);
    setBookings(updated);
  }, []);

  const value = useMemo(
    () => ({
      user,
      loading,
      vehicles,
      bookings,
      login,
      register,
      logout,
      addVehicle,
      updateVehicle,
      deleteVehicle,
      updateFleetVehicle,
      syncFleet,
      createBooking,
      updateBookingStatus,
      refreshData,
    }),
    [
      user,
      loading,
      vehicles,
      bookings,
      login,
      register,
      logout,
      addVehicle,
      updateVehicle,
      deleteVehicle,
      updateFleetVehicle,
      syncFleet,
      createBooking,
      updateBookingStatus,
      refreshData,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
