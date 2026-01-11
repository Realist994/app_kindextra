import {
    collection,
    doc,
    getDoc,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    onSnapshot,
    serverTimestamp,
    Timestamp,
    DocumentReference,
} from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { Session, Booking, BookingStatus, Waitlist, Message, Notification } from '@/types';

// ===== Sessions =====

export async function getSessions(): Promise<Session[]> {
    const sessionsRef = collection(db, 'sessions');
    const q = query(sessionsRef, where('isActive', '==', true), orderBy('dayOfWeek'), orderBy('startTime'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
        updatedAt: doc.data().updatedAt?.toDate(),
    })) as Session[];
}

export async function getSessionById(sessionId: string): Promise<Session | null> {
    const sessionDoc = await getDoc(doc(db, 'sessions', sessionId));
    if (!sessionDoc.exists()) return null;

    const data = sessionDoc.data();
    return {
        id: sessionDoc.id,
        ...data,
        createdAt: data.createdAt?.toDate(),
        updatedAt: data.updatedAt?.toDate(),
    } as Session;
}

export async function createSession(session: Omit<Session, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'sessions'), {
        ...session,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
    return docRef.id;
}

export async function updateSession(sessionId: string, data: Partial<Session>): Promise<void> {
    await updateDoc(doc(db, 'sessions', sessionId), {
        ...data,
        updatedAt: serverTimestamp(),
    });
}

export async function deleteSession(sessionId: string): Promise<void> {
    await deleteDoc(doc(db, 'sessions', sessionId));
}

// ===== Bookings =====

export async function getUserBookings(userId: string): Promise<Booking[]> {
    const bookingsRef = collection(db, 'bookings');
    const q = query(bookingsRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        sessionDate: doc.data().sessionDate?.toDate(),
        createdAt: doc.data().createdAt?.toDate(),
        confirmedAt: doc.data().confirmedAt?.toDate(),
        cancelledAt: doc.data().cancelledAt?.toDate(),
    })) as Booking[];
}

export async function getBookingsBySession(sessionId: string, date: Date): Promise<Booking[]> {
    const bookingsRef = collection(db, 'bookings');
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const q = query(
        bookingsRef,
        where('sessionId', '==', sessionId),
        where('sessionDate', '>=', Timestamp.fromDate(startOfDay)),
        where('sessionDate', '<=', Timestamp.fromDate(endOfDay)),
        where('status', 'in', ['pending', 'approved'])
    );
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        sessionDate: doc.data().sessionDate?.toDate(),
        createdAt: doc.data().createdAt?.toDate(),
    })) as Booking[];
}

export async function createBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'bookings'), {
        ...booking,
        sessionDate: Timestamp.fromDate(booking.sessionDate),
        createdAt: serverTimestamp(),
    });
    return docRef.id;
}

export async function updateBookingStatus(
    bookingId: string,
    status: BookingStatus
): Promise<void> {
    const updateData: Record<string, unknown> = { status };

    if (status === 'approved') {
        updateData.confirmedAt = serverTimestamp();
    } else if (status === 'cancelled' || status === 'declined') {
        updateData.cancelledAt = serverTimestamp();
    }

    await updateDoc(doc(db, 'bookings', bookingId), updateData);
}

// ===== Waitlist =====

export async function addToWaitlist(
    userId: string,
    sessionId: string,
    sessionDate: Date
): Promise<string> {
    // Get current position
    const waitlistRef = collection(db, 'waitlists');
    const q = query(
        waitlistRef,
        where('sessionId', '==', sessionId),
        orderBy('position', 'desc'),
        limit(1)
    );
    const snapshot = await getDocs(q);
    const nextPosition = snapshot.empty ? 1 : (snapshot.docs[0].data().position || 0) + 1;

    const docRef = await addDoc(waitlistRef, {
        userId,
        sessionId,
        sessionDate: Timestamp.fromDate(sessionDate),
        position: nextPosition,
        createdAt: serverTimestamp(),
    });

    return docRef.id;
}

export async function removeFromWaitlist(waitlistId: string): Promise<void> {
    await deleteDoc(doc(db, 'waitlists', waitlistId));
}

export async function getUserWaitlistEntries(userId: string): Promise<Waitlist[]> {
    const waitlistRef = collection(db, 'waitlists');
    const q = query(waitlistRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        sessionDate: doc.data().sessionDate?.toDate(),
        createdAt: doc.data().createdAt?.toDate(),
    })) as Waitlist[];
}

// ===== Messages =====

export async function sendMessage(
    senderId: string,
    receiverId: string,
    content: string
): Promise<string> {
    // Get or create conversation
    const conversationId = [senderId, receiverId].sort().join('_');

    const docRef = await addDoc(collection(db, 'messages'), {
        senderId,
        receiverId,
        conversationId,
        content,
        read: false,
        createdAt: serverTimestamp(),
    });

    return docRef.id;
}

export function subscribeToMessages(
    conversationId: string,
    callback: (messages: Message[]) => void
): () => void {
    const messagesRef = collection(db, 'messages');
    const q = query(
        messagesRef,
        where('conversationId', '==', conversationId),
        orderBy('createdAt', 'asc')
    );

    return onSnapshot(q, (snapshot) => {
        const messages = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate(),
        })) as Message[];
        callback(messages);
    });
}

export async function markMessageAsRead(messageId: string): Promise<void> {
    await updateDoc(doc(db, 'messages', messageId), { read: true });
}

// ===== Notifications =====

export async function createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Promise<string> {
    const docRef = await addDoc(collection(db, 'notifications'), {
        ...notification,
        createdAt: serverTimestamp(),
    });
    return docRef.id;
}

export function subscribeToNotifications(
    userId: string,
    callback: (notifications: Notification[]) => void
): () => void {
    const notificationsRef = collection(db, 'notifications');
    const q = query(
        notificationsRef,
        where('userId', '==', userId),
        orderBy('createdAt', 'desc'),
        limit(20)
    );

    return onSnapshot(q, (snapshot) => {
        const notifications = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            createdAt: doc.data().createdAt?.toDate(),
        })) as Notification[];
        callback(notifications);
    });
}

export async function markNotificationAsRead(notificationId: string): Promise<void> {
    await updateDoc(doc(db, 'notifications', notificationId), { read: true });
}

// ===== Admin Functions =====

export async function getAllBookings(status?: BookingStatus): Promise<Booking[]> {
    const bookingsRef = collection(db, 'bookings');
    let q = query(bookingsRef, orderBy('createdAt', 'desc'));

    if (status) {
        q = query(bookingsRef, where('status', '==', status), orderBy('createdAt', 'desc'));
    }

    const snapshot = await getDocs(q);

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        sessionDate: doc.data().sessionDate?.toDate(),
        createdAt: doc.data().createdAt?.toDate(),
    })) as Booking[];
}

export async function logAdminAction(
    adminId: string,
    action: string,
    targetId: string,
    targetType: 'booking' | 'session' | 'user' | 'announcement',
    details: string
): Promise<void> {
    await addDoc(collection(db, 'admin_logs'), {
        adminId,
        action,
        targetId,
        targetType,
        details,
        timestamp: serverTimestamp(),
    });
}
