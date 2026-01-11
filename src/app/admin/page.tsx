'use client';

import { motion } from 'framer-motion';
import {
    Users, Calendar, TrendingUp, Clock,
    CheckCircle, XCircle, AlertCircle, BarChart3
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SESSION_ICONS, SessionType } from '@/types';
import Link from 'next/link';

// Mock analytics data
const stats = [
    { label: 'Total Users', value: '1,247', icon: Users, change: '+12%', color: 'text-primary' },
    { label: 'Bookings Today', value: '89', icon: Calendar, change: '+8%', color: 'text-success' },
    { label: 'Pending Approvals', value: '23', icon: AlertCircle, change: '', color: 'text-warning' },
    { label: 'Active Sessions', value: '18', icon: Clock, change: '', color: 'text-secondary' },
];

const recentBookings = [
    { id: '1', user: 'John Doe', session: 'Morning Jog', type: 'jogging' as SessionType, time: '5 min ago', status: 'pending' as const },
    { id: '2', user: 'Jane Smith', session: 'Power Yoga', type: 'yoga' as SessionType, time: '12 min ago', status: 'approved' as const },
    { id: '3', user: 'Mike Johnson', session: 'HIIT Cardio', type: 'cardio' as SessionType, time: '25 min ago', status: 'approved' as const },
    { id: '4', user: 'Sarah Williams', session: 'Strength Training', type: 'strength' as SessionType, time: '1 hour ago', status: 'declined' as const },
];

const topSessions = [
    { name: 'Morning Jog', type: 'jogging' as SessionType, bookings: 156, percentage: 85 },
    { name: 'Power Yoga', type: 'yoga' as SessionType, bookings: 142, percentage: 78 },
    { name: 'HIIT Cardio', type: 'cardio' as SessionType, bookings: 128, percentage: 70 },
    { name: 'Strength Training', type: 'strength' as SessionType, bookings: 98, percentage: 54 },
];

const peakHours = [
    { hour: '6:00 AM', bookings: 45 },
    { hour: '7:00 AM', bookings: 62 },
    { hour: '5:00 PM', bookings: 78 },
    { hour: '6:00 PM', bookings: 56 },
];

export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-muted-foreground mt-1">
                    Welcome back! Here&apos;s what&apos;s happening today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                                        <p className="text-3xl font-bold mt-1">{stat.value}</p>
                                        {stat.change && (
                                            <p className="text-sm text-success mt-1">{stat.change} from last week</p>
                                        )}
                                    </div>
                                    <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                                        <Icon className="h-6 w-6" />
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Recent Bookings */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Recent Bookings</CardTitle>
                                <Link href="/admin/bookings">
                                    <Button variant="ghost" size="sm">View All</Button>
                                </Link>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {recentBookings.map((booking) => (
                                    <div
                                        key={booking.id}
                                        className="flex items-center justify-between p-3 rounded-xl bg-muted/50"
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">{SESSION_ICONS[booking.type]}</span>
                                            <div>
                                                <p className="font-medium">{booking.user}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {booking.session} • {booking.time}
                                                </p>
                                            </div>
                                        </div>
                                        <StatusBadge status={booking.status} />
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Top Sessions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart3 className="h-5 w-5" />
                                Top Sessions This Week
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {topSessions.map((session, index) => (
                                    <div key={session.name} className="space-y-2">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <span>{SESSION_ICONS[session.type]}</span>
                                                <span className="font-medium">{session.name}</span>
                                            </div>
                                            <span className="text-muted-foreground">{session.bookings}</span>
                                        </div>
                                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${session.percentage}%` }}
                                                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                                                className="h-full gradient-primary rounded-full"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Peak Hours & Quick Actions */}
            <div className="grid lg:grid-cols-3 gap-8">
                {/* Peak Hours */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="lg:col-span-2"
                >
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="h-5 w-5" />
                                Peak Booking Hours
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-4 gap-4">
                                {peakHours.map((hour, index) => (
                                    <motion.div
                                        key={hour.hour}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.5 + index * 0.1 }}
                                        className="p-4 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-center"
                                    >
                                        <p className="text-2xl font-bold text-primary">{hour.bookings}</p>
                                        <p className="text-sm text-muted-foreground">{hour.hour}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Quick Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Actions</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <Link href="/admin/sessions" className="block">
                                <Button variant="outline" className="w-full justify-start">
                                    <Calendar className="h-4 w-4 mr-2" />
                                    Manage Sessions
                                </Button>
                            </Link>
                            <Link href="/admin/bookings?status=pending" className="block">
                                <Button variant="outline" className="w-full justify-start">
                                    <AlertCircle className="h-4 w-4 mr-2" />
                                    Review Pending (23)
                                </Button>
                            </Link>
                            <Link href="/admin/announcements" className="block">
                                <Button variant="outline" className="w-full justify-start">
                                    <TrendingUp className="h-4 w-4 mr-2" />
                                    Send Announcement
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
