'use client';

import { ChatWindow } from '@/components/messaging/ChatWindow';

export default function MessagesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Messages</h1>
                <p className="text-muted-foreground mt-1">
                    Chat with the Kindextra support team
                </p>
            </div>

            <ChatWindow />
        </div>
    );
}
