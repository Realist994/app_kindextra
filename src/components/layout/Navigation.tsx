'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
    Menu, X, Home, Calendar, User, MessageSquare,
    Settings, LogOut, Bell, ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Button } from '@/components/ui/Button';

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
}

const navItems: NavItem[] = [
    { label: 'Home', href: '/', icon: <Home className="h-5 w-5" /> },
    { label: 'Timetable', href: '/timetable', icon: <Calendar className="h-5 w-5" /> },
    { label: 'My Bookings', href: '/dashboard/bookings', icon: <Calendar className="h-5 w-5" /> },
];

interface NavigationProps {
    user?: {
        name: string;
        email: string;
        role: 'user' | 'admin';
    } | null;
    onLogout?: () => void;
}

export function Navigation({ user, onLogout }: NavigationProps) {
    const pathname = usePathname();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-40 w-full border-b border-border glass">
            <div className="container flex h-16 items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <motion.div
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className="flex items-center justify-center h-10 w-10 rounded-xl gradient-primary"
                    >
                        <span className="text-xl font-bold text-white">K</span>
                    </motion.div>
                    <span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        Kindextra
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-1">
                    {navItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className={cn(
                                        'flex items-center gap-2 px-4 py-2 rounded-xl transition-colors',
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

                {/* Right Side Actions */}
                <div className="flex items-center gap-2">
                    <ThemeToggle />

                    {user ? (
                        <>
                            {/* Notifications */}
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative p-2 rounded-xl hover:bg-muted transition-colors"
                            >
                                <Bell className="h-5 w-5" />
                                <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
                            </motion.button>

                            {/* Profile Dropdown */}
                            <div className="relative">
                                <motion.button
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-muted transition-colors"
                                >
                                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                                        <span className="text-sm font-bold text-white">
                                            {user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="hidden lg:block font-medium">{user.name}</span>
                                    <ChevronDown className={cn(
                                        'h-4 w-4 transition-transform',
                                        isProfileOpen && 'rotate-180'
                                    )} />
                                </motion.button>

                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute right-0 mt-2 w-56 rounded-xl border border-border bg-card shadow-xl overflow-hidden"
                                        >
                                            <div className="p-4 border-b border-border">
                                                <p className="font-semibold">{user.name}</p>
                                                <p className="text-sm text-muted-foreground">{user.email}</p>
                                            </div>
                                            <div className="p-2">
                                                <Link href="/dashboard">
                                                    <motion.div
                                                        whileHover={{ x: 4 }}
                                                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                                                    >
                                                        <User className="h-4 w-4" />
                                                        <span>Dashboard</span>
                                                    </motion.div>
                                                </Link>
                                                <Link href="/dashboard/messages">
                                                    <motion.div
                                                        whileHover={{ x: 4 }}
                                                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                                                    >
                                                        <MessageSquare className="h-4 w-4" />
                                                        <span>Messages</span>
                                                    </motion.div>
                                                </Link>
                                                <Link href="/dashboard/settings">
                                                    <motion.div
                                                        whileHover={{ x: 4 }}
                                                        className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                                                    >
                                                        <Settings className="h-4 w-4" />
                                                        <span>Settings</span>
                                                    </motion.div>
                                                </Link>
                                                {user.role === 'admin' && (
                                                    <Link href="/admin">
                                                        <motion.div
                                                            whileHover={{ x: 4 }}
                                                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-primary"
                                                        >
                                                            <Settings className="h-4 w-4" />
                                                            <span>Admin Panel</span>
                                                        </motion.div>
                                                    </Link>
                                                )}
                                                <hr className="my-2 border-border" />
                                                <motion.button
                                                    whileHover={{ x: 4 }}
                                                    onClick={onLogout}
                                                    className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-destructive/10 text-destructive w-full transition-colors"
                                                >
                                                    <LogOut className="h-4 w-4" />
                                                    <span>Log Out</span>
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </>
                    ) : (
                        <div className="hidden sm:flex items-center gap-2">
                            <Link href="/login">
                                <Button variant="ghost">Log In</Button>
                            </Link>
                            <Link href="/register">
                                <Button>Sign Up</Button>
                            </Link>
                        </div>
                    )}

                    {/* Mobile Menu Toggle */}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden p-2 rounded-xl hover:bg-muted transition-colors"
                    >
                        {isMobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </motion.button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-t border-border bg-background"
                    >
                        <nav className="container py-4 space-y-2">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link key={item.href} href={item.href}>
                                        <motion.div
                                            whileTap={{ scale: 0.98 }}
                                            className={cn(
                                                'flex items-center gap-3 px-4 py-3 rounded-xl transition-colors',
                                                isActive
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'hover:bg-muted'
                                            )}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                        >
                                            {item.icon}
                                            <span className="font-medium">{item.label}</span>
                                        </motion.div>
                                    </Link>
                                );
                            })}
                            {!user && (
                                <div className="flex flex-col gap-2 pt-4 border-t border-border">
                                    <Link href="/login">
                                        <Button variant="outline" className="w-full">Log In</Button>
                                    </Link>
                                    <Link href="/register">
                                        <Button className="w-full">Sign Up</Button>
                                    </Link>
                                </div>
                            )}
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
