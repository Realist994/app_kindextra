'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Clock, MapPin, Filter, Trash2, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/contexts/AuthContext';
import { useBookingStore, LocalBooking } from '@/stores/bookingStore';
import { SESSION_ICONS, SessionType } from '@/types';
import { formatTime, getDayName } from '@/lib/utils';

export default function BookingsPage() {
    const { user } = useAuth();
    const { bookings, removeBooking } = useBookingStore();
    const { success } = useToast();
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
    const [mounted, setMounted] = useState(false);
    const [bookingToCancel, setBookingToCancel] = useState<LocalBooking | null>(null);

    // Handle hydration
    useEffect(() => {
        setMounted(true);
    }, []);

    // Get user's bookings
    const userBookings = mounted && user
        ? bookings.filter(b => b.userId === user.uid)
        : [];

    // Filter bookings
    const filteredBookings = userBookings.filter(booking => {
        const bookingDate = new Date(booking.bookedDate);
        const now = new Date();

        if (filter === 'all') return true;
        if (filter === 'upcoming') return bookingDate >= now;
        if (filter === 'past') return bookingDate < now;
        return true;
    }).sort((a, b) => new Date(a.bookedDate).getTime() - new Date(b.bookedDate).getTime());

    const handleCancelBooking = () => {
        if (bookingToCancel) {
            removeBooking(bookingToCancel.id);
            success('Booking Cancelled', 'Your booking has been cancelled successfully.');
            setBookingToCancel(null);
        }
    };

    const formatBookingDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-3xl font-bold"
                    >
                        My Bookings
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-muted-foreground mt-1"
                    >
                        View and manage your session bookings
                    </motion.p>
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <Link href="/timetable">
                        <Button icon={<Calendar className="h-5 w-5" />}>
                            Book New Session
                        </Button>
                    </Link>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-2"
            >
                {(['all', 'upcoming', 'past'] as const).map((f, index) => (
                    <motion.button
                        key={f}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-xl font-medium capitalize transition-all ${filter === f
                            ? 'bg-primary text-primary-foreground shadow-lg'
                            : 'bg-muted hover:bg-muted/80'
                            }`}
                    >
                        {f}
                        {f !== 'all' && mounted && (
                            <span className="ml-2 text-xs opacity-70">
                                ({userBookings.filter(b => {
                                    const date = new Date(b.bookedDate);
                                    const now = new Date();
                                    return f === 'upcoming' ? date >= now : date < now;
                                }).length})
                            </span>
                        )}
                    </motion.button>
                ))}
            </motion.div>

            {/* Bookings List */}
            <Card>
                <CardContent className="p-0">
                    {!mounted ? (
                        <div className="text-center py-16">
                            <div className="h-16 w-16 rounded-full bg-muted animate-pulse mx-auto mb-4" />
                            <div className="h-4 w-32 bg-muted animate-pulse mx-auto" />
                        </div>
                    ) : filteredBookings.length > 0 ? (
                        <div className="divide-y divide-border">
                            {filteredBookings.map((booking, index) => (
                                <motion.div
                                    key={booking.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    whileHover={{ backgroundColor: 'var(--muted)', x: 4 }}
                                    className="p-4 transition-colors"
                                >
                                    <div className="flex items-start gap-4">
                                        <motion.div
                                            className="text-3xl"
                                            whileHover={{ scale: 1.2, rotate: 10 }}
                                        >
                                            {SESSION_ICONS[booking.sessionType as SessionType] || '🏃'}
                                        </motion.div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                <h3 className="font-semibold">{booking.sessionTitle}</h3>
                                                <StatusBadge status={booking.status} />
                                            </div>
                                            <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="h-4 w-4" />
                                                    {formatBookingDate(booking.bookedDate)}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" />
                                                    {formatTime(booking.startTime)}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="h-4 w-4" />
                                                    {booking.locationName}
                                                </span>
                                            </div>
                                        </div>
                                        <motion.button
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.9 }}
                                            onClick={() => setBookingToCancel(booking)}
                                            className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </motion.button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <motion.div
                            className="text-center py-16"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                        >
                            <motion.div
                                animate={{
                                    y: [0, -10, 0],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="text-6xl mb-6"
                            >
                                📅
                            </motion.div>
                            <h3 className="font-semibold text-xl mb-2">
                                {filter === 'all' ? 'No bookings yet' : `No ${filter} bookings`}
                            </h3>
                            <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                                {filter === 'all'
                                    ? 'Browse our weekly timetable and book your first fitness session!'
                                    : `You don't have any ${filter} sessions.`
                                }
                            </p>
                            <Link href="/timetable">
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button>
                                        <Calendar className="h-4 w-4 mr-2" />
                                        Browse Sessions
                                    </Button>
                                </motion.div>
                            </Link>
                        </motion.div>
                    )}
                </CardContent>
            </Card>

            {/* Cancel Confirmation Modal */}
            <ConfirmModal
                isOpen={!!bookingToCancel}
                onClose={() => setBookingToCancel(null)}
                onConfirm={handleCancelBooking}
                title="Cancel Booking"
                description={`Are you sure you want to cancel your booking for "${bookingToCancel?.sessionTitle}"?`}
                confirmText="Yes, Cancel"
                cancelText="Keep Booking"
                variant="destructive"
            />
        </div>
    );
}
