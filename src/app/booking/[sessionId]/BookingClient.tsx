'use client';

import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Calendar, Clock, MapPin, Users, ChevronLeft, Check, CalendarPlus, Sparkles } from 'lucide-react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/contexts/AuthContext';
import { useBookingStore } from '@/stores/bookingStore';
import { DEFAULT_SESSIONS } from '@/lib/data/sessions';
import { getLocationById } from '@/lib/data/locations';
import {
    formatTime, getDayName, getAvailableSlots, isSessionFull,
    generateGoogleCalendarUrl, generateICSContent, downloadICSFile
} from '@/lib/utils';
import { Session, SESSION_ICONS, SESSION_LABELS, SessionType } from '@/types';
import Link from 'next/link';

// Get session by ID
const getSession = (id: string): Session | null => {
    const sessions: Session[] = DEFAULT_SESSIONS.map((s, index) => ({
        ...s,
        id: `session-${index + 1}`,
        createdAt: new Date(),
        updatedAt: new Date(),
    }));
    return sessions.find(s => s.id === id) || null;
};

const getSessionBgClass = (type: SessionType): string => {
    const classes: Record<SessionType, string> = {
        jogging: 'session-jogging',
        running: 'session-running',
        road_walk: 'session-roadwalk',
        yoga: 'session-yoga',
        cardio: 'session-cardio',
        strength: 'session-strength',
    };
    return classes[type];
};

export default function BookingClient() {
    const params = useParams();
    const router = useRouter();
    const { user, logout } = useAuth();
    const { success, error: showError } = useToast();
    const { addBooking } = useBookingStore();

    const [session, setSession] = useState<Session | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);

    useEffect(() => {
        const sessionId = params.sessionId as string;
        const foundSession = getSession(sessionId);
        setSession(foundSession);

        // Calculate next occurrence of this day
        if (foundSession) {
            const today = new Date();
            const currentDay = today.getDay() || 7; // Convert Sunday from 0 to 7
            let daysUntilSession = foundSession.dayOfWeek - currentDay;
            if (daysUntilSession <= 0) daysUntilSession += 7;

            const nextDate = new Date(today);
            nextDate.setDate(today.getDate() + daysUntilSession);
            setSelectedDate(nextDate);
        }
    }, [params.sessionId]);

    const handleBooking = async () => {
        if (!user) {
            router.push('/login');
            return;
        }

        if (!session || !selectedDate) return;

        setIsLoading(true);

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Get location info
        const location = getLocationById(session.location);

        // Save booking to store
        addBooking({
            sessionId: session.id,
            sessionTitle: session.title,
            sessionType: session.type,
            dayOfWeek: session.dayOfWeek,
            startTime: session.startTime,
            endTime: session.endTime,
            location: session.location,
            locationName: location?.name || session.location,
            bookedDate: selectedDate.toISOString(),
            userId: user.uid,
        });

        setIsLoading(false);
        setShowSuccess(true);
        success('Booking Confirmed!', 'Your session has been booked successfully.');
    };

    const handleAddToCalendar = (type: 'google' | 'apple') => {
        if (!session || !selectedDate) return;

        const [startHour, startMin] = session.startTime.split(':').map(Number);
        const [endHour, endMin] = session.endTime.split(':').map(Number);

        const startDate = new Date(selectedDate);
        startDate.setHours(startHour, startMin, 0, 0);

        const endDate = new Date(selectedDate);
        endDate.setHours(endHour, endMin, 0, 0);

        const location = getLocationById(session.location);
        const locationName = location ? `${location.name}, ${location.area}, Abuja` : 'Abuja, Nigeria';

        if (type === 'google') {
            const url = generateGoogleCalendarUrl(
                `${session.title} - Kindextra`,
                session.description,
                locationName,
                startDate,
                endDate
            );
            window.open(url, '_blank');
        } else {
            const icsContent = generateICSContent(
                `${session.title} - Kindextra`,
                session.description,
                locationName,
                startDate,
                endDate
            );
            downloadICSFile(icsContent, `kindextra-${session.id}.ics`);
        }
    };

    if (!session) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-muted-foreground mb-4">Session not found</p>
                    <Link href="/timetable">
                        <Button>Back to Timetable</Button>
                    </Link>
                </div>
            </div>
        );
    }

    const location = getLocationById(session.location);
    const availableSlots = getAvailableSlots(session.capacity, session.currentBookings);
    const isFull = isSessionFull(session.capacity, session.currentBookings);

    return (
        <div className="min-h-screen flex flex-col">
            <Navigation user={user} onLogout={logout} />

            <main className="flex-1 container py-8">
                {/* Back Button */}
                <Link href="/timetable">
                    <Button variant="ghost" className="mb-6">
                        <ChevronLeft className="h-5 w-5 mr-1" />
                        Back to Timetable
                    </Button>
                </Link>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Session Details */}
                    <div className="lg:col-span-2 space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card padding="lg">
                                <div className="flex items-start gap-6">
                                    <motion.div
                                        className={`h-20 w-20 rounded-2xl flex items-center justify-center text-5xl ${getSessionBgClass(session.type)}`}
                                        whileHover={{ scale: 1.1, rotate: 5 }}
                                    >
                                        {SESSION_ICONS[session.type]}
                                    </motion.div>
                                    <div className="flex-1">
                                        <Badge className={getSessionBgClass(session.type)}>
                                            {SESSION_LABELS[session.type]}
                                        </Badge>
                                        <h1 className="text-3xl font-bold mt-2">{session.title}</h1>
                                        <p className="text-muted-foreground mt-2">{session.description}</p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>

                        {/* Session Info Grid */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="grid sm:grid-cols-2 gap-4"
                        >
                            <Card>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-xl bg-primary/10">
                                        <Calendar className="h-6 w-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Day</p>
                                        <p className="font-semibold">{getDayName(session.dayOfWeek)}</p>
                                    </div>
                                </div>
                            </Card>

                            <Card>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-xl bg-secondary/10">
                                        <Clock className="h-6 w-6 text-secondary" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Time</p>
                                        <p className="font-semibold">
                                            {formatTime(session.startTime)} - {formatTime(session.endTime)}
                                        </p>
                                    </div>
                                </div>
                            </Card>

                            <Card>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-xl bg-accent/10">
                                        <MapPin className="h-6 w-6 text-accent" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Location</p>
                                        <p className="font-semibold">{location?.name || session.location}</p>
                                        {location && <p className="text-sm text-muted-foreground">{location.area}</p>}
                                    </div>
                                </div>
                            </Card>

                            <Card>
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-xl bg-success/10">
                                        <Users className="h-6 w-6 text-success" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground">Availability</p>
                                        <p className="font-semibold">
                                            {availableSlots} of {session.capacity} spots available
                                        </p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    </div>

                    {/* Booking Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Card variant="bordered" className="sticky top-24">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                Book This Session
                                <Sparkles className="h-5 w-5 text-yellow-500" />
                            </h2>

                            {selectedDate && (
                                <div className="p-4 rounded-xl bg-muted mb-4">
                                    <p className="text-sm text-muted-foreground">Next Available</p>
                                    <p className="font-semibold">
                                        {selectedDate.toLocaleDateString('en-US', {
                                            weekday: 'long',
                                            month: 'short',
                                            day: 'numeric',
                                        })}
                                    </p>
                                </div>
                            )}

                            <div className="space-y-4">
                                {!isFull ? (
                                    <motion.div
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                    >
                                        <Button
                                            size="lg"
                                            className="w-full"
                                            onClick={handleBooking}
                                            loading={isLoading}
                                        >
                                            {user ? 'Confirm Booking' : 'Login to Book'}
                                        </Button>
                                    </motion.div>
                                ) : (
                                    <Button
                                        size="lg"
                                        variant="secondary"
                                        className="w-full"
                                        onClick={handleBooking}
                                        loading={isLoading}
                                    >
                                        Join Waitlist
                                    </Button>
                                )}

                                <p className="text-center text-sm text-muted-foreground">
                                    {isFull
                                        ? `${session.currentBookings} people booked • Waitlist available`
                                        : `${availableSlots} spots remaining`}
                                </p>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </main>

            {/* Success Modal */}
            <Modal isOpen={showSuccess} onClose={() => setShowSuccess(false)} size="md">
                <div className="text-center py-6">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        className="h-20 w-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6"
                    >
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Check className="h-10 w-10 text-success" />
                        </motion.div>
                    </motion.div>

                    <h2 className="text-2xl font-bold mb-2">Booking Confirmed! 🎉</h2>
                    <p className="text-muted-foreground mb-6">
                        Your spot for {session.title} has been reserved.
                    </p>

                    <div className="p-4 rounded-xl bg-muted mb-6 text-left">
                        <p className="font-semibold">{session.title}</p>
                        <p className="text-sm text-muted-foreground">
                            {selectedDate?.toLocaleDateString('en-US', {
                                weekday: 'long',
                                month: 'long',
                                day: 'numeric',
                            })} • {formatTime(session.startTime)}
                        </p>
                        <p className="text-sm text-muted-foreground">{location?.name}</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <p className="text-sm text-muted-foreground">Add to calendar:</p>
                        <div className="flex gap-3 justify-center">
                            <Button
                                variant="outline"
                                size="sm"
                                icon={<CalendarPlus className="h-4 w-4" />}
                                onClick={() => handleAddToCalendar('google')}
                            >
                                Google Calendar
                            </Button>
                            <Button
                                variant="outline"
                                size="sm"
                                icon={<CalendarPlus className="h-4 w-4" />}
                                onClick={() => handleAddToCalendar('apple')}
                            >
                                Apple Calendar
                            </Button>
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <Link href="/dashboard/bookings" className="flex-1">
                            <Button variant="outline" className="w-full">
                                View My Bookings
                            </Button>
                        </Link>
                        <Link href="/timetable" className="flex-1">
                            <Button className="w-full">
                                Book More Sessions
                            </Button>
                        </Link>
                    </div>
                </div>
            </Modal>

            <Footer />
        </div>
    );
}
