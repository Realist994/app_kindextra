'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Send, Search, MoreVertical, User, Check, CheckCheck } from 'lucide-react';
import { cn, formatTime } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/contexts/AuthContext';

interface Message {
    id: string;
    senderId: string;
    content: string;
    timestamp: Date;
    read: boolean;
}

interface Conversation {
    id: string;
    participantName: string;
    participantRole: 'user' | 'admin';
    lastMessage: string;
    lastMessageTime: Date;
    unreadCount: number;
}

// Mock data
const mockConversations: Conversation[] = [
    {
        id: '1',
        participantName: 'Admin Support',
        participantRole: 'admin',
        lastMessage: 'Your booking has been confirmed!',
        lastMessageTime: new Date(Date.now() - 3600000),
        unreadCount: 1,
    },
    {
        id: '2',
        participantName: 'Kindextra Team',
        participantRole: 'admin',
        lastMessage: 'Welcome to Kindextra! Let us know if you have questions.',
        lastMessageTime: new Date(Date.now() - 86400000),
        unreadCount: 0,
    },
];

const mockMessages: Record<string, Message[]> = {
    '1': [
        { id: '1', senderId: 'admin', content: 'Hello! How can I help you today?', timestamp: new Date(Date.now() - 7200000), read: true },
        { id: '2', senderId: 'user', content: 'I wanted to ask about the Morning Jog session on Monday.', timestamp: new Date(Date.now() - 7100000), read: true },
        { id: '3', senderId: 'admin', content: 'Sure! The Morning Jog starts at 6:00 AM at Jabi Lake. What would you like to know?', timestamp: new Date(Date.now() - 7000000), read: true },
        { id: '4', senderId: 'user', content: 'Great! Can I book for 2 people?', timestamp: new Date(Date.now() - 6900000), read: true },
        { id: '5', senderId: 'admin', content: 'Yes, you can book multiple spots! Just make sure each person has their own account registered.', timestamp: new Date(Date.now() - 6800000), read: true },
        { id: '6', senderId: 'admin', content: 'Your booking has been confirmed!', timestamp: new Date(Date.now() - 3600000), read: false },
    ],
    '2': [
        { id: '1', senderId: 'admin', content: 'Welcome to Kindextra! 🎉', timestamp: new Date(Date.now() - 172800000), read: true },
        { id: '2', senderId: 'admin', content: 'We\'re excited to have you join our fitness community in Abuja.', timestamp: new Date(Date.now() - 172700000), read: true },
        { id: '3', senderId: 'admin', content: 'Let us know if you have any questions. Happy training!', timestamp: new Date(Date.now() - 86400000), read: true },
    ],
};

interface ChatWindowProps {
    className?: string;
}

export function ChatWindow({ className }: ChatWindowProps) {
    const { user } = useAuth();
    const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
    const [selectedConv, setSelectedConv] = useState<Conversation | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (selectedConv) {
            setMessages(mockMessages[selectedConv.id] || []);
        }
    }, [selectedConv]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = () => {
        if (!newMessage.trim() || !selectedConv) return;

        const message: Message = {
            id: Date.now().toString(),
            senderId: 'user',
            content: newMessage,
            timestamp: new Date(),
            read: false,
        };

        setMessages((prev) => [...prev, message]);
        setNewMessage('');

        // Simulate response
        setTimeout(() => {
            const response: Message = {
                id: (Date.now() + 1).toString(),
                senderId: 'admin',
                content: 'Thanks for your message! Our team will get back to you shortly.',
                timestamp: new Date(),
                read: false,
            };
            setMessages((prev) => [...prev, response]);
        }, 2000);
    };

    const filteredConversations = conversations.filter((conv) =>
        conv.participantName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className={cn('flex h-[600px] rounded-2xl border border-border overflow-hidden bg-card', className)}>
            {/* Conversations List */}
            <div className="w-80 border-r border-border flex flex-col">
                <div className="p-4 border-b border-border">
                    <Input
                        placeholder="Search conversations..."
                        icon={<Search className="h-4 w-4" />}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="flex-1 overflow-y-auto">
                    {filteredConversations.map((conv) => (
                        <motion.button
                            key={conv.id}
                            whileHover={{ backgroundColor: 'var(--muted)' }}
                            onClick={() => setSelectedConv(conv)}
                            className={cn(
                                'w-full p-4 flex items-start gap-3 text-left transition-colors',
                                selectedConv?.id === conv.id && 'bg-muted'
                            )}
                        >
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center flex-shrink-0">
                                <User className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                    <p className="font-medium truncate">{conv.participantName}</p>
                                    <span className="text-xs text-muted-foreground">
                                        {conv.lastMessageTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                                <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                            </div>
                            {conv.unreadCount > 0 && (
                                <span className="h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                                    {conv.unreadCount}
                                </span>
                            )}
                        </motion.button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            {selectedConv ? (
                <div className="flex-1 flex flex-col">
                    {/* Header */}
                    <div className="p-4 border-b border-border flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                <User className="h-5 w-5 text-white" />
                            </div>
                            <div>
                                <p className="font-medium">{selectedConv.participantName}</p>
                                <p className="text-xs text-muted-foreground">Online</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon">
                            <MoreVertical className="h-5 w-5" />
                        </Button>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        <AnimatePresence>
                            {messages.map((msg) => {
                                const isOwn = msg.senderId === 'user';
                                return (
                                    <motion.div
                                        key={msg.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className={cn('flex', isOwn ? 'justify-end' : 'justify-start')}
                                    >
                                        <div
                                            className={cn(
                                                'max-w-[70%] px-4 py-2 rounded-2xl',
                                                isOwn
                                                    ? 'bg-primary text-primary-foreground rounded-br-sm'
                                                    : 'bg-muted rounded-bl-sm'
                                            )}
                                        >
                                            <p>{msg.content}</p>
                                            <div className={cn(
                                                'flex items-center gap-1 mt-1',
                                                isOwn ? 'justify-end' : 'justify-start'
                                            )}>
                                                <span className="text-xs opacity-70">
                                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                                {isOwn && (
                                                    msg.read ? (
                                                        <CheckCheck className="h-3 w-3 opacity-70" />
                                                    ) : (
                                                        <Check className="h-3 w-3 opacity-70" />
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-border">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSend();
                            }}
                            className="flex gap-2"
                        >
                            <Input
                                placeholder="Type your message..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                className="flex-1"
                            />
                            <Button type="submit" icon={<Send className="h-5 w-5" />}>
                                Send
                            </Button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="flex-1 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                        <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                        <p>Select a conversation to start messaging</p>
                    </div>
                </div>
            )}
        </div>
    );
}
