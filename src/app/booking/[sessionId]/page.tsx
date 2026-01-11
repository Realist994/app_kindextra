import { DEFAULT_SESSIONS } from '@/lib/data/sessions';
import BookingClient from './BookingClient';

// Generate static params for export
export function generateStaticParams() {
    return DEFAULT_SESSIONS.map((_, index) => ({
        sessionId: `session-${index + 1}`,
    }));
}

export default function BookingPage() {
    return <BookingClient />;
}
