'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
    Home, Calendar, MessageSquare, Settings,
    LogOut, User
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { Navigation } from '@/components/layout/Navigation';
import { Skeleton } from '@/components/ui/Skeleton';

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
}

const dashboardNav: NavItem[] = [
    { label: 'Overview', href: '/dashboard', icon: <Home className="h-5 w-5" /> },
    { label: 'My Bookings', href: '/dashboard/bookings', icon: <Calendar className="h-5 w-5" /> },
    { label: 'Messages', href: '/dashboard/messages', icon: <MessageSquare className="h-5 w-5" /> },
    { label: 'Profile', href: '/dashboard/profile', icon: <User className="h-5 w-5" /> },
    { label: 'Settings', href: '/dashboard/settings', icon: <Settings className="h-5 w-5" /> },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const { user, loading, logout } = useAuth();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    const handleLogout = async () => {
        await logout();
        router.push('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="space-y-4 text-center">
                    <div className="h-12 w-12 rounded-xl gradient-primary animate-pulse mx-auto" />
                    <Skeleton className="h-4 w-32 mx-auto" />
                </div>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navigation user={user} onLogout={handleLogout} />

            <div className="flex-1 flex">
                {/* Sidebar - Desktop */}
                <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-card p-4">
                    <nav className="flex-1 space-y-1">
                        {dashboardNav.map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link key={item.href} href={item.href}>
                                    <motion.div
                                        whileHover={{ x: 4 }}
                                        whileTap={{ scale: 0.98 }}
                                        className={cn(
                                            'flex items-center gap-3 px-4 py-3 rounded-xl transition-colors',
                                            isActive
                                                ? 'bg-primary text-primary-foreground'
                                                : 'hover:bg-muted text-foreground'
                                        )}
                                    >
                                        {item.icon}
                                        <span className="font-medium">{item.label}</span>
                                    </motion.div>
                                </Link>
                            );
                        })}
                    </nav>

                    <motion.button
                        whileHover={{ x: 4 }}
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        <span className="font-medium">Log Out</span>
                    </motion.button>
                </aside>

                {/* Mobile Nav */}
                <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-card border-t border-border p-2">
                    <div className="flex justify-around">
                        {dashboardNav.slice(0, 5).map((item) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link key={item.href} href={item.href}>
                                    <motion.div
                                        whileTap={{ scale: 0.95 }}
                                        className={cn(
                                            'flex flex-col items-center gap-1 p-2 rounded-xl transition-colors',
                                            isActive
                                                ? 'text-primary'
                                                : 'text-muted-foreground'
                                        )}
                                    >
                                        {item.icon}
                                        <span className="text-xs font-medium">{item.label.split(' ')[0]}</span>
                                    </motion.div>
                                </Link>
                            );
                        })}
                    </div>
                </div>

                {/* Main Content */}
                <main className="flex-1 p-6 lg:p-8 pb-24 lg:pb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {children}
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
