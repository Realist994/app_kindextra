'use client';

import { motion } from 'framer-motion';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/contexts/AuthContext';
import WeeklyTimetable from '@/components/timetable/WeeklyTimetable';
import { Calendar, Sparkles } from 'lucide-react';

// Animated background orbs
function AnimatedBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
                className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-30"
                style={{ background: 'radial-gradient(circle, rgba(0, 210, 211, 0.4) 0%, transparent 70%)' }}
                animate={{
                    scale: [1, 1.2, 1],
                    x: [0, 30, 0],
                    y: [0, -20, 0],
                }}
                transition={{ duration: 10, repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full opacity-30"
                style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)' }}
                animate={{
                    scale: [1, 1.3, 1],
                    x: [0, -30, 0],
                    y: [0, 30, 0],
                }}
                transition={{ duration: 12, repeat: Infinity }}
            />
        </div>
    );
}

// Floating fitness emojis
function FloatingEmojis() {
    const emojis = ['🏃', '🧘', '💪', '❤️', '🏋️', '🚴', '🏊', '⚡'];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {emojis.map((emoji, i) => (
                <motion.span
                    key={i}
                    className="absolute text-3xl opacity-20"
                    style={{
                        left: `${5 + i * 12}%`,
                        top: `${10 + Math.sin(i) * 20}%`,
                    }}
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 15, -15, 0],
                        opacity: [0.1, 0.3, 0.1],
                    }}
                    transition={{
                        duration: 4 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.3,
                    }}
                >
                    {emoji}
                </motion.span>
            ))}
        </div>
    );
}

export default function TimetablePage() {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen flex flex-col relative">
            <Navigation user={user} onLogout={logout} />

            {/* Hero Header */}
            <section className="relative py-16 overflow-hidden">
                <AnimatedBackground />
                <FloatingEmojis />

                <div className="container relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center max-w-3xl mx-auto"
                    >
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                            className="mb-6"
                        >
                            <motion.span
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20"
                                animate={{
                                    boxShadow: [
                                        '0 0 0 0 rgba(0, 210, 211, 0.4)',
                                        '0 0 0 10px rgba(0, 210, 211, 0)',
                                    ],
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Calendar className="h-4 w-4" />
                                Weekly Schedule
                                <Sparkles className="h-4 w-4 text-yellow-500" />
                            </motion.span>
                        </motion.div>

                        {/* Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.6 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
                        >
                            Book Your{' '}
                            <motion.span
                                className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-[length:200%_auto]"
                                animate={{ backgroundPosition: ['0% center', '200% center'] }}
                                transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                            >
                                Perfect Session
                            </motion.span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="text-lg text-muted-foreground max-w-2xl mx-auto"
                        >
                            Browse our colorful weekly timetable and find the perfect fitness sessions for your goals.
                            Click any card to book instantly!
                        </motion.p>

                        {/* Animated decorative line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                            className="mt-8 h-1 w-32 mx-auto rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Timetable Section */}
            <motion.section
                className="flex-1 py-8 pb-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
            >
                <div className="container">
                    <WeeklyTimetable />
                </div>
            </motion.section>

            <Footer />
        </div>
    );
}
