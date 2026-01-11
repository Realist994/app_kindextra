'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface LocalBooking {
    id: string;
    sessionId: string;
    sessionTitle: string;
    sessionType: string;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    location: string;
    locationName: string;
    bookedAt: string;
    bookedDate: string;
    status: 'pending' | 'approved' | 'declined' | 'cancelled' | 'completed';
    userId: string;
}

interface BookingStore {
    bookings: LocalBooking[];
    addBooking: (booking: Omit<LocalBooking, 'id' | 'bookedAt' | 'status'>) => LocalBooking;
    removeBooking: (id: string) => void;
    getBookingsByUser: (userId: string) => LocalBooking[];
    clearBookings: () => void;
}

export const useBookingStore = create<BookingStore>()(
    persist(
        (set, get) => ({
            bookings: [],

            addBooking: (booking) => {
                const newBooking: LocalBooking = {
                    ...booking,
                    id: `booking-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    bookedAt: new Date().toISOString(),
                    status: 'approved', // Auto-approve for demo
                };

                set((state) => ({
                    bookings: [...state.bookings, newBooking],
                }));

                return newBooking;
            },

            removeBooking: (id) => {
                set((state) => ({
                    bookings: state.bookings.filter((b) => b.id !== id),
                }));
            },

            getBookingsByUser: (userId) => {
                return get().bookings.filter((b) => b.userId === userId);
            },

            clearBookings: () => {
                set({ bookings: [] });
            },
        }),
        {
            name: 'kindextra-bookings',
        }
    )
);
