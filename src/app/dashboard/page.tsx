'use client';

import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, ChevronRight, TrendingUp, Bell, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useBookingStore } from '@/stores/bookingStore';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/Badge';
import { SESSION_ICONS, SessionType } from '@/types';
import { formatTime } from '@/lib/utils';

// Animated counter
function AnimatedNumber({ value, duration = 1500 }: { value: number; duration?: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const increment = value / (duration / 16);
            const timer = setInterval(() => {
                start += increment;
                if (start >= value) {
                    setCount(value);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 16);
            return () => clearInterval(timer);
        }
    }, [isInView, value, duration]);

    return <span ref={ref}>{count}</span>;
}

// Floating particles
function FloatingParticles() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-50">
            {[...Array(8)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-2 h-2 rounded-full bg-primary/30"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                        duration: 3 + Math.random() * 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                    }}
                />
            ))}
        </div>
    );
}

// Time-based greeting
function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return { text: 'Good Morning', emoji: '🌅' };
    if (hour < 17) return { text: 'Good Afternoon', emoji: '☀️' };
    return { text: 'Good Evening', emoji: '🌙' };
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1 },
    },
} as const;

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
} as const;

export default function DashboardPage() {
    const { user } = useAuth();
    const { bookings } = useBookingStore();
    const greeting = getGreeting();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Get user's bookings
    const userBookings = mounted && user
        ? bookings.filter(b => b.userId === user.uid)
        : [];

    // Get upcoming bookings (next 3)
    const upcomingBookings = userBookings
        .filter(b => new Date(b.bookedDate) >= new Date())
        .sort((a, b) => new Date(a.bookedDate).getTime() - new Date(b.bookedDate).getTime())
        .slice(0, 3);

    // Get this month's bookings
    const now = new Date();
    const thisMonthBookings = userBookings.filter(b => {
        const date = new Date(b.bookedDate);
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    });

    const quickStats = [
        { label: 'Total Bookings', value: userBookings.length, icon: Calendar, color: 'from-cyan-500 to-blue-500' },
        { label: 'This Month', value: thisMonthBookings.length, icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
    ];

    const formatBookingDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <motion.div
            className="space-y-8 relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <FloatingParticles />

            {/* Welcome Header */}
            <motion.div
                variants={itemVariants}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
                <div>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-2 text-muted-foreground mb-2"
                    >
                        <motion.span
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-2xl"
                        >
                            {greeting.emoji}
                        </motion.span>
                        <span>{greeting.text}</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-3xl md:text-4xl font-bold"
                    >
                        Welcome back,{' '}
                        <motion.span
                            className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-[length:200%_auto]"
                            animate={{ backgroundPosition: ['0% center', '200% center'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        >
                            {user?.name?.split(' ')[0] || 'there'}
                        </motion.span>
                        !
                        <motion.span
                            animate={{ rotate: [0, 20, 0] }}
                            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                            className="inline-block ml-2"
                        >
                            👋
                        </motion.span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-muted-foreground mt-1"
                    >
                        Ready for your next workout session?
                    </motion.p>
                </div>
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <Link href="/timetable">
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur-lg opacity-50 group-hover:opacity-100 transition-opacity" />
                            <Button icon={<Calendar className="h-5 w-5" />} className="relative">
                                Browse Sessions
                                <Sparkles className="h-4 w-4 ml-2" />
                            </Button>
                        </div>
                    </Link>
                </motion.div>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
                variants={itemVariants}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
                {quickStats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 30, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ delay: 0.2 + index * 0.1 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="relative group"
                        >
                            <div className={`absolute -inset-0.5 bg-gradient-to-r ${stat.color} rounded-2xl blur opacity-0 group-hover:opacity-50 transition-all duration-300`} />
                            <Card variant="bordered" padding="md" className="relative">
                                <div className="flex items-center gap-4">
                                    <motion.div
                                        className={`p-4 rounded-xl bg-gradient-to-br ${stat.color}`}
                                        whileHover={{ rotate: [0, -10, 10, 0] }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <Icon className="h-6 w-6 text-white" />
                                    </motion.div>
                                    <div>
                                        <motion.p
                                            className="text-4xl font-bold"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                        >
                                            {mounted ? <AnimatedNumber value={stat.value} /> : 0}
                                        </motion.p>
                                        <p className="text-muted-foreground text-sm">{stat.label}</p>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Upcoming Bookings */}
            <motion.div variants={itemVariants}>
                <Card className="overflow-hidden">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle as="h2" className="flex items-center gap-2">
                                <motion.span
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    📅
                                </motion.span>
                                Upcoming Bookings
                            </CardTitle>
                            <Link href="/dashboard/bookings">
                                <motion.div whileHover={{ x: 5 }}>
                                    <Button variant="ghost" size="sm">
                                        View All <ChevronRight className="h-4 w-4 ml-1" />
                                    </Button>
                                </motion.div>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        {!mounted ? (
                            <div className="text-center py-12">
                                <div className="h-16 w-16 rounded-full bg-muted animate-pulse mx-auto mb-4" />
                            </div>
                        ) : upcomingBookings.length > 0 ? (
                            <div className="space-y-4">
                                {upcomingBookings.map((booking, index) => (
                                    <motion.div
                                        key={booking.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        whileHover={{ x: 8, backgroundColor: 'var(--muted)' }}
                                        className="flex items-start gap-4 p-4 rounded-xl border border-border transition-colors cursor-pointer"
                                    >
                                        <motion.div
                                            className="text-3xl"
                                            whileHover={{ scale: 1.2, rotate: 10 }}
                                        >
                                            {SESSION_ICONS[booking.sessionType as SessionType] || '🏃'}
                                        </motion.div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-semibold truncate">{booking.sessionTitle}</h3>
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
                                            </div>
                                            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                                <MapPin className="h-4 w-4" />
                                                {booking.locationName}
                                            </p>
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
                                    🏃
                                </motion.div>
                                <h3 className="font-semibold text-xl mb-2">No bookings yet</h3>
                                <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                                    Browse our weekly schedule and book your first fitness session!
                                </p>
                                <Link href="/timetable">
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="inline-block"
                                    >
                                        <Button size="lg">
                                            <Calendar className="h-5 w-5 mr-2" />
                                            Explore Timetable
                                            <ArrowRight className="h-5 w-5 ml-2" />
                                        </Button>
                                    </motion.div>
                                </Link>
                            </motion.div>
                        )}
                    </CardContent>
                </Card>
            </motion.div>

            {/* Notifications */}
            <motion.div variants={itemVariants}>
                <Card>
                    <CardHeader>
                        <CardTitle as="h2" className="flex items-center gap-2">
                            <motion.div
                                animate={{ rotate: [0, 15, -15, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                            >
                                <Bell className="h-5 w-5" />
                            </motion.div>
                            Notifications
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <motion.div
                            className="text-center py-12 text-muted-foreground"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <motion.div
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-5xl mb-4"
                            >
                                🔔
                            </motion.div>
                            <p>No notifications yet</p>
                            <p className="text-sm mt-1">We'll notify you about booking updates</p>
                        </motion.div>
                    </CardContent>
                </Card>
            </motion.div>
        </motion.div>
    );
}
