'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card } from '@/components/ui/Card';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/Toast';

const loginSchema = z.object({
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

// Floating shapes component
function FloatingShapes() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                        width: 100 + Math.random() * 200,
                        height: 100 + Math.random() * 200,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        background: `linear-gradient(135deg, 
              hsl(${170 + i * 20}, 80%, 50%, 0.1),
              hsl(${200 + i * 20}, 80%, 50%, 0.05))`,
                        filter: 'blur(40px)',
                    }}
                    animate={{
                        x: [0, 30 * Math.sin(i), 0],
                        y: [0, 30 * Math.cos(i), 0],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 10 + i * 2,
                        repeat: Infinity,
                    }}
                />
            ))}
        </div>
    );
}

// Animated input field wrapper
const formItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: (i: number) => ({
        opacity: 1,
        x: 0,
        transition: {
            delay: 0.3 + i * 0.1,
            duration: 0.5,
        },
    }),
};

export default function LoginPage() {
    const router = useRouter();
    const { login, loginWithGoogle, loading } = useAuth();
    const { error: showError } = useToast();
    const [isHovered, setIsHovered] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormData) => {
        try {
            await login(data.email, data.password);
            router.push('/dashboard');
        } catch (err) {
            showError('Login Failed', 'Invalid email or password. Please try again.');
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await loginWithGoogle();
            router.push('/dashboard');
        } catch (err) {
            showError('Google Login Failed', 'Could not sign in with Google.');
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Animated Visual */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="hidden lg:flex lg:w-1/2 relative overflow-hidden gradient-hero"
            >
                <FloatingShapes />

                <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="text-center max-w-md"
                    >
                        <motion.div
                            animate={{
                                rotate: [0, 5, -5, 0],
                                scale: [1, 1.05, 1]
                            }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="text-8xl mb-8"
                        >
                            🎯
                        </motion.div>
                        <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
                        <p className="text-white/80 text-lg">
                            Continue your fitness journey with Kindextra. Your sessions are waiting!
                        </p>
                    </motion.div>

                    {/* Animated fitness icons */}
                    <motion.div
                        className="absolute bottom-20 flex gap-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        {['🏃', '🧘', '💪', '❤️'].map((emoji, i) => (
                            <motion.span
                                key={i}
                                className="text-4xl"
                                animate={{ y: [0, -10, 0] }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    delay: i * 0.2
                                }}
                            >
                                {emoji}
                            </motion.span>
                        ))}
                    </motion.div>
                </div>
            </motion.div>

            {/* Right Side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-background relative">
                <FloatingShapes />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md relative z-10"
                >
                    {/* Logo */}
                    <motion.div
                        className="flex items-center gap-2 mb-8"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                        <motion.div
                            className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center"
                            whileHover={{ rotate: 360, scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                        >
                            <span className="text-white font-bold text-xl">K</span>
                        </motion.div>
                        <span className="text-2xl font-bold">Kindextra</span>
                    </motion.div>

                    {/* Title */}
                    <motion.div
                        className="mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-3xl font-bold mb-2">Sign In</h1>
                        <p className="text-muted-foreground">
                            Enter your credentials to access your account
                        </p>
                    </motion.div>

                    {/* Google Sign In */}
                    <motion.div
                        custom={0}
                        variants={formItemVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <motion.button
                            onClick={handleGoogleLogin}
                            disabled={loading}
                            whileHover={{ scale: 1.02, y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl border-2 border-border hover:border-primary/50 hover:bg-muted/50 transition-all font-medium group"
                        >
                            <motion.svg
                                className="h-5 w-5"
                                viewBox="0 0 24 24"
                                whileHover={{ rotate: 360 }}
                                transition={{ duration: 0.5 }}
                            >
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </motion.svg>
                            <span className="group-hover:text-primary transition-colors">Continue with Google</span>
                        </motion.button>
                    </motion.div>

                    {/* Divider */}
                    <motion.div
                        className="relative my-6"
                        initial={{ opacity: 0, scaleX: 0 }}
                        animate={{ opacity: 1, scaleX: 1 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                    >
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="bg-background px-4 text-muted-foreground">or</span>
                        </div>
                    </motion.div>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <motion.div
                            custom={1}
                            variants={formItemVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <Input
                                label="Email"
                                type="email"
                                icon={<Mail className="h-5 w-5" />}
                                placeholder="you@example.com"
                                error={errors.email?.message}
                                {...register('email')}
                            />
                        </motion.div>

                        <motion.div
                            custom={2}
                            variants={formItemVariants}
                            initial="hidden"
                            animate="visible"
                        >
                            <Input
                                label="Password"
                                type="password"
                                icon={<Lock className="h-5 w-5" />}
                                placeholder="••••••••"
                                error={errors.password?.message}
                                {...register('password')}
                            />
                        </motion.div>

                        <motion.div
                            custom={3}
                            variants={formItemVariants}
                            initial="hidden"
                            animate="visible"
                            onHoverStart={() => setIsHovered(true)}
                            onHoverEnd={() => setIsHovered(false)}
                            className="relative"
                        >
                            <AnimatePresence>
                                {isHovered && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-xl blur-lg opacity-50"
                                    />
                                )}
                            </AnimatePresence>
                            <Button
                                type="submit"
                                size="lg"
                                className="w-full relative"
                                loading={isSubmitting || loading}
                                icon={<ArrowRight className="h-5 w-5" />}
                                iconPosition="right"
                            >
                                Sign In
                            </Button>
                        </motion.div>
                    </form>

                    {/* Sign Up Link */}
                    <motion.p
                        className="text-center mt-8 text-muted-foreground"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        Don't have an account?{' '}
                        <Link href="/register">
                            <motion.span
                                className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                                whileHover={{ x: 3 }}
                            >
                                Create one free
                                <Sparkles className="h-4 w-4" />
                            </motion.span>
                        </Link>
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}
