"use client";

import type { Booking, User, Vehicle } from "@/types";

const KEYS = {
  users: "rentgo_users",
  vehicles: "rentgo_vehicles",
  bookings: "rentgo_bookings",
  session: "rentgo_session",
  initialized: "rentgo_initialized",
  dataVersion: "rentgo_data_version",
} as const;

export const DATA_VERSION = 7;

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
}

export const storage = {
  getUsers: () => read<User[]>(KEYS.users, []),
  setUsers: (users: User[]) => write(KEYS.users, users),

  getVehicles: () => read<Vehicle[]>(KEYS.vehicles, []),
  setVehicles: (vehicles: Vehicle[]) => write(KEYS.vehicles, vehicles),

  getBookings: () => read<Booking[]>(KEYS.bookings, []),
  setBookings: (bookings: Booking[]) => write(KEYS.bookings, bookings),

  getSession: () => read<string | null>(KEYS.session, null),
  setSession: (userId: string | null) => write(KEYS.session, userId),

  isInitialized: () => read<boolean>(KEYS.initialized, false),
  setInitialized: () => write(KEYS.initialized, true),

  getDataVersion: () => read<number>(KEYS.dataVersion, 0),
  setDataVersion: (v: number) => write(KEYS.dataVersion, v),
};
