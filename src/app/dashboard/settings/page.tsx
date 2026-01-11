'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Bell, Moon, Sun, Globe, Shield, LogOut } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/Toast';

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const { logout } = useAuth();
    const router = useRouter();
    const { success } = useToast();

    const [notifications, setNotifications] = useState(true);
    const [emailUpdates, setEmailUpdates] = useState(true);

    const handleLogout = async () => {
        await logout();
        router.push('/');
    };

    return (
        <div className="space-y-6 max-w-2xl">
            <div>
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-muted-foreground mt-1">
                    Manage your account preferences
                </p>
            </div>

            {/* Appearance */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Sun className="h-5 w-5" />
                            Appearance
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Theme</p>
                                <p className="text-sm text-muted-foreground">
                                    Choose your preferred color scheme
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    variant={theme === 'light' ? 'primary' : 'outline'}
                                    size="sm"
                                    onClick={() => setTheme('light')}
                                >
                                    <Sun className="h-4 w-4 mr-1" />
                                    Light
                                </Button>
                                <Button
                                    variant={theme === 'dark' ? 'primary' : 'outline'}
                                    size="sm"
                                    onClick={() => setTheme('dark')}
                                >
                                    <Moon className="h-4 w-4 mr-1" />
                                    Dark
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Notifications */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Bell className="h-5 w-5" />
                            Notifications
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Push Notifications</p>
                                <p className="text-sm text-muted-foreground">
                                    Get notified about bookings and updates
                                </p>
                            </div>
                            <button
                                onClick={() => {
                                    setNotifications(!notifications);
                                    success('Settings Updated', `Push notifications ${!notifications ? 'enabled' : 'disabled'}`);
                                }}
                                className={`relative w-12 h-6 rounded-full transition-colors ${notifications ? 'bg-primary' : 'bg-muted'
                                    }`}
                            >
                                <span
                                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${notifications ? 'translate-x-6' : ''
                                        }`}
                                />
                            </button>
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium">Email Updates</p>
                                <p className="text-sm text-muted-foreground">
                                    Receive booking confirmations via email
                                </p>
                            </div>
                            <button
                                onClick={() => {
                                    setEmailUpdates(!emailUpdates);
                                    success('Settings Updated', `Email updates ${!emailUpdates ? 'enabled' : 'disabled'}`);
                                }}
                                className={`relative w-12 h-6 rounded-full transition-colors ${emailUpdates ? 'bg-primary' : 'bg-muted'
                                    }`}
                            >
                                <span
                                    className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${emailUpdates ? 'translate-x-6' : ''
                                        }`}
                                />
                            </button>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Account Actions */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Shield className="h-5 w-5" />
                            Account
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Button
                            variant="outline"
                            className="w-full justify-start text-destructive hover:bg-destructive/10"
                            onClick={handleLogout}
                        >
                            <LogOut className="h-4 w-4 mr-2" />
                            Log Out
                        </Button>
                    </CardContent>
                </Card>
            </motion.div>
        </div>
    );
}
