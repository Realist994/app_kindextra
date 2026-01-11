'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
    Search, Filter, CheckCircle, XCircle,
    Calendar, Clock, MapPin, User, MoreVertical
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge, StatusBadge } from '@/components/ui/Badge';
import { Modal, ConfirmModal } from '@/components/ui/Modal';
import { useToast } from '@/components/ui/Toast';
import { SESSION_ICONS, SessionType, BookingStatus } from '@/types';

// Mock bookings data
const mockBookings = [
    {
        id: '1',
        userName: 'John Doe',
        userEmail: 'john@example.com',
        sessionTitle: 'Morning Jog',
        sessionType: 'jogging' as SessionType,
        sessionDate: 'Mon, Jan 13, 2026',
        sessionTime: '6:00 AM - 7:00 AM',
        location: 'Jabi Lake Loop Road',
        status: 'pending' as BookingStatus,
        createdAt: '2 hours ago',
    },
    {
        id: '2',
        userName: 'Jane Smith',
        userEmail: 'jane@example.com',
        sessionTitle: 'Power Yoga',
        sessionType: 'yoga' as SessionType,
        sessionDate: 'Wed, Jan 15, 2026',
        sessionTime: '6:00 AM - 7:00 AM',
        location: 'Maitama Hills',
        status: 'pending' as BookingStatus,
        createdAt: '3 hours ago',
    },
    {
        id: '3',
        userName: 'Mike Johnson',
        userEmail: 'mike@example.com',
        sessionTitle: 'HIIT Cardio',
        sessionType: 'cardio' as SessionType,
        sessionDate: 'Mon, Jan 13, 2026',
        sessionTime: '5:00 PM - 6:00 PM',
        location: 'Moshood Abiola Stadium',
        status: 'approved' as BookingStatus,
        createdAt: '5 hours ago',
    },
    {
        id: '4',
        userName: 'Sarah Williams',
        userEmail: 'sarah@example.com',
        sessionTitle: 'Strength Training',
        sessionType: 'strength' as SessionType,
        sessionDate: 'Tue, Jan 14, 2026',
        sessionTime: '7:30 AM - 8:30 AM',
        location: 'Old Parade Ground',
        status: 'declined' as BookingStatus,
        createdAt: '1 day ago',
    },
];

const statusFilters: { value: BookingStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'All Bookings' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'declined', label: 'Declined' },
    { value: 'cancelled', label: 'Cancelled' },
];

export default function AdminBookingsPage() {
    const { success, error } = useToast();
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');
    const [selectedBooking, setSelectedBooking] = useState<typeof mockBookings[0] | null>(null);
    const [confirmAction, setConfirmAction] = useState<{ booking: typeof mockBookings[0]; action: 'approve' | 'decline' } | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const filteredBookings = mockBookings.filter((booking) => {
        const matchesSearch =
            booking.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.sessionTitle.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleAction = async (bookingId: string, action: 'approve' | 'decline') => {
        setIsLoading(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setIsLoading(false);
        setConfirmAction(null);

        if (action === 'approve') {
            success('Booking Approved', 'The user has been notified.');
        } else {
            success('Booking Declined', 'The user has been notified.');
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Booking Management</h1>
                    <p className="text-muted-foreground mt-1">
                        Review and manage all session bookings
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Badge variant="warning">{mockBookings.filter(b => b.status === 'pending').length} Pending</Badge>
                </div>
            </div>

            {/* Filters */}
            <Card>
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Search by name or session..."
                            icon={<Search className="h-5 w-5" />}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        {statusFilters.map((filter) => (
                            <motion.button
                                key={filter.value}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setStatusFilter(filter.value)}
                                className={`px-4 py-2 rounded-xl font-medium transition-colors ${statusFilter === filter.value
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-muted hover:bg-muted/80'
                                    }`}
                            >
                                {filter.label}
                            </motion.button>
                        ))}
                    </div>
                </div>
            </Card>

            {/* Bookings List */}
            <div className="space-y-4">
                {filteredBookings.map((booking, index) => (
                    <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                    >
                        <Card variant="bordered" hoverable onClick={() => setSelectedBooking(booking)}>
                            <div className="flex flex-col md:flex-row md:items-center gap-4">
                                {/* Session Info */}
                                <div className="flex items-center gap-4 flex-1">
                                    <span className="text-4xl">{SESSION_ICONS[booking.sessionType]}</span>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold">{booking.sessionTitle}</h3>
                                            <StatusBadge status={booking.status} />
                                        </div>
                                        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mt-1">
                                            <span className="flex items-center gap-1">
                                                <User className="h-4 w-4" />
                                                {booking.userName}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar className="h-4 w-4" />
                                                {booking.sessionDate}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-4 w-4" />
                                                {booking.sessionTime}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                {booking.status === 'pending' && (
                                    <div className="flex gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="text-success border-success hover:bg-success/10"
                                            icon={<CheckCircle className="h-4 w-4" />}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setConfirmAction({ booking, action: 'approve' });
                                            }}
                                        >
                                            Approve
                                        </Button>
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            className="text-destructive border-destructive hover:bg-destructive/10"
                                            icon={<XCircle className="h-4 w-4" />}
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setConfirmAction({ booking, action: 'decline' });
                                            }}
                                        >
                                            Decline
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </Card>
                    </motion.div>
                ))}

                {filteredBookings.length === 0 && (
                    <div className="text-center py-12">
                        <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">No bookings found</p>
                    </div>
                )}
            </div>

            {/* Booking Detail Modal */}
            <Modal
                isOpen={!!selectedBooking}
                onClose={() => setSelectedBooking(null)}
                title="Booking Details"
                size="md"
            >
                {selectedBooking && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-4">
                            <span className="text-5xl">{SESSION_ICONS[selectedBooking.sessionType]}</span>
                            <div>
                                <h3 className="text-xl font-bold">{selectedBooking.sessionTitle}</h3>
                                <StatusBadge status={selectedBooking.status} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="p-4 rounded-xl bg-muted">
                                <p className="text-sm text-muted-foreground">User</p>
                                <p className="font-medium">{selectedBooking.userName}</p>
                                <p className="text-sm text-muted-foreground">{selectedBooking.userEmail}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-muted">
                                <p className="text-sm text-muted-foreground">Booked</p>
                                <p className="font-medium">{selectedBooking.createdAt}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-muted">
                                <p className="text-sm text-muted-foreground">Date & Time</p>
                                <p className="font-medium">{selectedBooking.sessionDate}</p>
                                <p className="text-sm text-muted-foreground">{selectedBooking.sessionTime}</p>
                            </div>
                            <div className="p-4 rounded-xl bg-muted">
                                <p className="text-sm text-muted-foreground">Location</p>
                                <p className="font-medium">{selectedBooking.location}</p>
                            </div>
                        </div>

                        {selectedBooking.status === 'pending' && (
                            <div className="flex gap-3 pt-4">
                                <Button
                                    className="flex-1"
                                    variant="outline"
                                    icon={<XCircle className="h-5 w-5" />}
                                    onClick={() => {
                                        setSelectedBooking(null);
                                        setConfirmAction({ booking: selectedBooking, action: 'decline' });
                                    }}
                                >
                                    Decline
                                </Button>
                                <Button
                                    className="flex-1"
                                    icon={<CheckCircle className="h-5 w-5" />}
                                    onClick={() => {
                                        setSelectedBooking(null);
                                        setConfirmAction({ booking: selectedBooking, action: 'approve' });
                                    }}
                                >
                                    Approve
                                </Button>
                            </div>
                        )}
                    </div>
                )}
            </Modal>

            {/* Confirm Action Modal */}
            <ConfirmModal
                isOpen={!!confirmAction}
                onClose={() => setConfirmAction(null)}
                onConfirm={() => confirmAction && handleAction(confirmAction.booking.id, confirmAction.action)}
                title={confirmAction?.action === 'approve' ? 'Approve Booking?' : 'Decline Booking?'}
                description={
                    confirmAction?.action === 'approve'
                        ? `Are you sure you want to approve ${confirmAction.booking.userName}'s booking for ${confirmAction.booking.sessionTitle}?`
                        : `Are you sure you want to decline ${confirmAction?.booking.userName}'s booking? They will be notified.`
                }
                confirmText={confirmAction?.action === 'approve' ? 'Approve' : 'Decline'}
                variant={confirmAction?.action === 'approve' ? 'default' : 'destructive'}
                loading={isLoading}
            />
        </div>
    );
}
