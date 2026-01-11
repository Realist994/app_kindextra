'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Clock, MapPin, Users, ChevronRight } from 'lucide-react';
import { cn, formatTime, getShortDayName, getAvailableSlots, isSessionFull } from '@/lib/utils';
import { getLocationById } from '@/lib/data/locations';
import { DEFAULT_SESSIONS } from '@/lib/data/sessions';
import { Session, SESSION_LABELS, SESSION_ICONS, SessionType } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const days = [1, 2, 3, 4, 5, 6]; // Mon-Sat

// Generate sessions from default data with IDs
const sessions: Session[] = DEFAULT_SESSIONS.map((s, index) => ({
    ...s,
    id: `session-${index + 1}`,
    createdAt: new Date(),
    updatedAt: new Date(),
}));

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

const getSessionLightClass = (type: SessionType): string => {
    const classes: Record<SessionType, string> = {
        jogging: 'session-jogging-light',
        running: 'session-running-light',
        road_walk: 'session-roadwalk-light',
        yoga: 'session-yoga-light',
        cardio: 'session-cardio-light',
        strength: 'session-strength-light',
    };
    return classes[type];
};

interface SessionCardProps {
    session: Session;
    onClick: () => void;
}

function SessionCard({ session, onClick }: SessionCardProps) {
    const location = getLocationById(session.location);
    const availableSlots = getAvailableSlots(session.capacity, session.currentBookings);
    const isFull = isSessionFull(session.capacity, session.currentBookings);

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02, y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={cn(
                'relative p-4 rounded-xl cursor-pointer transition-shadow',
                'border border-white/20 shadow-md hover:shadow-xl',
                getSessionBgClass(session.type),
                'text-white'
            )}
        >
            {/* Session Icon & Type */}
            <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{SESSION_ICONS[session.type]}</span>
                {isFull ? (
                    <Badge variant="destructive" size="sm">Full</Badge>
                ) : (
                    <Badge variant="default" size="sm" className="bg-white/20 text-white">
                        {availableSlots} spots
                    </Badge>
                )}
            </div>

            {/* Session Title */}
            <h4 className="font-bold text-lg mb-1">{session.title}</h4>
            <p className="text-sm text-white/80 mb-3 line-clamp-2">{session.description}</p>

            {/* Time & Location */}
            <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm text-white/90">
                    <Clock className="h-4 w-4" />
                    <span>{formatTime(session.startTime)} - {formatTime(session.endTime)}</span>
                </div>
                {location && (
                    <div className="flex items-center gap-2 text-sm text-white/90">
                        <MapPin className="h-4 w-4" />
                        <span className="truncate">{location.name}</span>
                    </div>
                )}
            </div>
        </motion.div>
    );
}

export default function WeeklyTimetable() {
    const { user } = useAuth();
    const router = useRouter();
    const [selectedSession, setSelectedSession] = useState<Session | null>(null);
    const [filter, setFilter] = useState<SessionType | 'all'>('all');

    const filteredSessions = filter === 'all'
        ? sessions
        : sessions.filter(s => s.type === filter);

    const getFilteredByDay = (day: number) => {
        return filteredSessions.filter(s => s.dayOfWeek === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
    };

    const handleBookSession = (sessionId: string) => {
        // Navigate to booking page - no login check needed here, 
        // the booking page will handle auth
        router.push(`/booking/${sessionId}`);
    };

    return (
        <div className="space-y-6">
            {/* Filters */}
            <div className="flex flex-wrap gap-2 justify-center">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFilter('all')}
                    className={cn(
                        'px-4 py-2 rounded-full font-medium transition-all',
                        filter === 'all'
                            ? 'bg-primary text-primary-foreground shadow-md'
                            : 'bg-muted hover:bg-muted/80'
                    )}
                >
                    All Sessions
                </motion.button>
                {(Object.keys(SESSION_LABELS) as SessionType[]).map((type) => (
                    <motion.button
                        key={type}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setFilter(type)}
                        className={cn(
                            'flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all',
                            filter === type
                                ? cn(getSessionBgClass(type), 'text-white shadow-md')
                                : cn(getSessionLightClass(type), 'border')
                        )}
                    >
                        <span>{SESSION_ICONS[type]}</span>
                        <span>{SESSION_LABELS[type]}</span>
                    </motion.button>
                ))}
            </div>

            {/* Timetable Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {days.map((day) => {
                    const daySessions = getFilteredByDay(day);

                    return (
                        <motion.div
                            key={day}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: day * 0.05 }}
                            className="space-y-3"
                        >
                            {/* Day Header */}
                            <div className="sticky top-0 z-10 py-3 px-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold text-center shadow-md">
                                {getShortDayName(day)}
                            </div>

                            {/* Sessions */}
                            <div className="space-y-3">
                                {daySessions.length > 0 ? (
                                    daySessions.map((session) => (
                                        <SessionCard
                                            key={session.id}
                                            session={session}
                                            onClick={() => setSelectedSession(session)}
                                        />
                                    ))
                                ) : (
                                    <div className="p-4 text-center text-muted-foreground rounded-xl border border-dashed border-border">
                                        No sessions
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Session Detail Modal */}
            <Modal
                isOpen={!!selectedSession}
                onClose={() => setSelectedSession(null)}
                title={selectedSession?.title}
                size="md"
            >
                {selectedSession && (
                    <div className="space-y-6">
                        {/* Session Badge */}
                        <div className="flex items-center gap-3">
                            <div className={cn(
                                'h-14 w-14 rounded-2xl flex items-center justify-center text-3xl',
                                getSessionBgClass(selectedSession.type)
                            )}>
                                {SESSION_ICONS[selectedSession.type]}
                            </div>
                            <div>
                                <Badge className={getSessionBgClass(selectedSession.type)}>
                                    {SESSION_LABELS[selectedSession.type]}
                                </Badge>
                                <p className="text-muted-foreground mt-1">
                                    {getShortDayName(selectedSession.dayOfWeek)} • {formatTime(selectedSession.startTime)} - {formatTime(selectedSession.endTime)}
                                </p>
                            </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground">{selectedSession.description}</p>

                        {/* Details */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-muted/50">
                                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                    <MapPin className="h-4 w-4" />
                                    <span className="text-sm">Location</span>
                                </div>
                                <p className="font-medium">
                                    {getLocationById(selectedSession.location)?.name || selectedSession.location}
                                </p>
                            </div>
                            <div className="p-4 rounded-xl bg-muted/50">
                                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                    <Users className="h-4 w-4" />
                                    <span className="text-sm">Availability</span>
                                </div>
                                <p className="font-medium">
                                    {getAvailableSlots(selectedSession.capacity, selectedSession.currentBookings)} / {selectedSession.capacity} spots
                                </p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3 pt-4">
                            <Button
                                className="w-full"
                                size="lg"
                                disabled={isSessionFull(selectedSession.capacity, selectedSession.currentBookings)}
                                icon={<ChevronRight className="h-5 w-5" />}
                                iconPosition="right"
                                onClick={() => {
                                    setSelectedSession(null);
                                    handleBookSession(selectedSession.id);
                                }}
                            >
                                {isSessionFull(selectedSession.capacity, selectedSession.currentBookings)
                                    ? 'Join Waitlist'
                                    : 'Book This Session'
                                }
                            </Button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
}
