// User types
export interface User {
    uid: string;
    name: string;
    email: string;
    phone: string;
    location: string;
    role: 'user' | 'admin';
    preferences: UserPreferences;
    badges: string[];
    createdAt: Date;
    updatedAt: Date;
}

export interface UserPreferences {
    notifications: boolean;
    emailUpdates: boolean;
    preferredSessionTypes: SessionType[];
    preferredLocations: string[];
}

// Session types
export type SessionType = 'jogging' | 'running' | 'road_walk' | 'yoga' | 'cardio' | 'strength';

export interface Session {
    id: string;
    type: SessionType;
    title: string;
    description: string;
    dayOfWeek: number; // 1-6 (Mon-Sat)
    startTime: string; // HH:mm format
    endTime: string;
    capacity: number;
    currentBookings: number;
    location: string;
    color: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

// Booking types
export type BookingStatus = 'pending' | 'approved' | 'declined' | 'cancelled' | 'completed';

export interface Booking {
    id: string;
    userId: string;
    sessionId: string;
    sessionDate: Date;
    status: BookingStatus;
    createdAt: Date;
    confirmedAt?: Date;
    cancelledAt?: Date;
}

// Waitlist types
export interface Waitlist {
    id: string;
    userId: string;
    sessionId: string;
    sessionDate: Date;
    position: number;
    createdAt: Date;
}

// Message types
export interface Message {
    id: string;
    senderId: string;
    receiverId: string;
    conversationId: string;
    content: string;
    read: boolean;
    createdAt: Date;
}

export interface Conversation {
    id: string;
    participants: string[];
    lastMessage: string;
    lastMessageAt: Date;
    unreadCount: Record<string, number>;
}

// Notification types
export type NotificationType = 'booking_confirmed' | 'booking_declined' | 'waitlist_moved' | 'announcement' | 'message' | 'achievement';

export interface Notification {
    id: string;
    userId: string;
    type: NotificationType;
    title: string;
    body: string;
    data?: Record<string, unknown>;
    read: boolean;
    createdAt: Date;
}

// Admin log types
export interface AdminLog {
    id: string;
    adminId: string;
    action: string;
    targetId: string;
    targetType: 'booking' | 'session' | 'user' | 'announcement';
    details: string;
    timestamp: Date;
}

// Analytics types
export interface DailyAnalytics {
    date: string;
    totalBookings: number;
    topSessions: { sessionId: string; count: number }[];
    peakTimes: { hour: number; count: number }[];
    userActivity: number;
    newUsers: number;
}

// Location types
export interface Location {
    id: string;
    name: string;
    area: string;
}

// Session color mapping
export const SESSION_COLORS: Record<SessionType, string> = {
    jogging: '#FF6B6B',
    running: '#4ECDC4',
    road_walk: '#45B7D1',
    yoga: '#96CEB4',
    cardio: '#FF8C42',
    strength: '#9B59B6',
};

// Session type labels
export const SESSION_LABELS: Record<SessionType, string> = {
    jogging: 'Jogging',
    running: 'Running',
    road_walk: 'Road Walk',
    yoga: 'Yoga',
    cardio: 'Cardio',
    strength: 'Strength Training',
};

// Session icons (emoji)
export const SESSION_ICONS: Record<SessionType, string> = {
    jogging: '🏃',
    running: '🏃‍♂️',
    road_walk: '🚶',
    yoga: '🧘',
    cardio: '❤️',
    strength: '💪',
};
