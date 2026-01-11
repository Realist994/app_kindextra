'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { User, Mail, Lock, Phone, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input, Select } from '@/components/ui/Input';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/Toast';
import { ABUJA_LOCATIONS } from '@/lib/data/locations';

const registerSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
    phone: z.string().min(10, 'Please enter a valid phone number'),
    location: z.string().min(1, 'Please select a location'),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

// Animated background orbs
function AnimatedOrbs() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
                className="absolute -top-20 -right-20 w-96 h-96 rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(0, 210, 211, 0.3) 0%, transparent 70%)' }}
                animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0]
                }}
                transition={{ duration: 15, repeat: Infinity }}
            />
            <motion.div
                className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)' }}
                animate={{
                    scale: [1, 1.3, 1],
                    rotate: [0, -90, 0]
                }}
                transition={{ duration: 20, repeat: Infinity }}
            />
        </div>
    );
}

// Progress indicator
function ProgressSteps({ currentStep }: { currentStep: number }) {
    const steps = ['Account', 'Details', 'Complete'];
    return (
        <div className="flex items-center justify-center mb-8 gap-2">
            {steps.map((step, index) => (
                <motion.div
                    key={step}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center"
                >
                    <motion.div
                        className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${index < currentStep
                            ? 'bg-primary text-white'
                            : index === currentStep
                                ? 'bg-primary/20 text-primary border-2 border-primary'
                                : 'bg-muted text-muted-foreground'
                            }`}
                        animate={index === currentStep ? { scale: [1, 1.1, 1] } : {}}
                        transition={{ duration: 1, repeat: Infinity }}
                    >
                        {index < currentStep ? <Check className="h-5 w-5" /> : index + 1}
                    </motion.div>
                    <span className={`ml-2 text-sm font-medium hidden sm:inline ${index <= currentStep ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                        {step}
                    </span>
                    {index < steps.length - 1 && (
                        <motion.div
                            className="w-8 sm:w-16 h-0.5 mx-2 bg-border overflow-hidden"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                        >
                            <motion.div
                                className="h-full bg-primary"
                                initial={{ width: 0 }}
                                animate={{ width: index < currentStep ? '100%' : '0%' }}
                                transition={{ duration: 0.5 }}
                            />
                        </motion.div>
                    )}
                </motion.div>
            ))}
        </div>
    );
}

// Form field animation variants
const fieldVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { delay: i * 0.08, duration: 0.4 },
    }),
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
};

export default function RegisterPage() {
    const router = useRouter();
    const { register: registerUser, loginWithGoogle, loading } = useAuth();
    const { success, error: showError } = useToast();
    const [step, setStep] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

    const locationOptions = ABUJA_LOCATIONS.map((loc) => ({
        value: loc.id,
        label: `${loc.name} (${loc.area})`,
    }));

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        watch,
        trigger,
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterFormData) => {
        try {
            await registerUser({
                name: data.name,
                email: data.email,
                password: data.password,
                phone: data.phone,
                location: data.location,
            });
            setStep(2);
            success('Account Created!', 'Welcome to Kindextra! Your journey begins now.');
            setTimeout(() => router.push('/dashboard'), 1500);
        } catch (err) {
            showError('Registration Failed', 'Could not create account. Please try again.');
        }
    };

    const handleGoogleSignup = async () => {
        try {
            await loginWithGoogle();
            router.push('/dashboard');
        } catch (err) {
            showError('Google Signup Failed', 'Could not sign up with Google.');
        }
    };

    const nextStep = async () => {
        const fieldsToValidate = step === 0 ? ['name', 'email'] : ['password', 'confirmPassword'];
        const isValid = await trigger(fieldsToValidate as any);
        if (isValid) setStep(step + 1);
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Visual */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="hidden lg:flex lg:w-1/2 relative overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #00d2d3 0%, #8b5cf6 50%, #ec4899 100%)' }}
            >
                <AnimatedOrbs />

                <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                        className="text-center max-w-md"
                    >
                        <motion.div
                            animate={{
                                rotate: [0, 360],
                                scale: [1, 1.1, 1]
                            }}
                            transition={{ duration: 8, repeat: Infinity }}
                            className="text-8xl mb-8 inline-block"
                        >
                            🎯
                        </motion.div>
                        <h2 className="text-4xl font-bold mb-4">Start Your Journey Today</h2>
                        <p className="text-white/80 text-lg mb-8">
                            Create your free account and unlock access to jogging, yoga, cardio, and more!
                        </p>

                        {/* Animated benefits */}
                        <div className="space-y-4 text-left">
                            {[
                                '✓ Free to join',
                                '✓ Book any session',
                                '✓ Join the community',
                            ].map((benefit, i) => (
                                <motion.div
                                    key={benefit}
                                    initial={{ opacity: 0, x: -30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.8 + i * 0.15 }}
                                    className="flex items-center gap-2 text-white/90"
                                >
                                    <motion.span
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                                    >
                                        {benefit}
                                    </motion.span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Floating emojis */}
                    <div className="absolute inset-0 pointer-events-none">
                        {['🏃', '🧘', '💪', '❤️', '🏋️', '🚴'].map((emoji, i) => (
                            <motion.span
                                key={i}
                                className="absolute text-4xl"
                                style={{
                                    left: `${15 + (i * 15)}%`,
                                    top: `${20 + Math.sin(i) * 30}%`,
                                }}
                                animate={{
                                    y: [0, -20, 0],
                                    rotate: [0, 10, -10, 0],
                                    opacity: [0.6, 1, 0.6],
                                }}
                                transition={{
                                    duration: 3 + i * 0.5,
                                    repeat: Infinity,
                                    delay: i * 0.3,
                                }}
                            >
                                {emoji}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-8 bg-background relative overflow-hidden">
                <AnimatedOrbs />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md relative z-10"
                >
                    {/* Logo */}
                    <motion.div
                        className="flex items-center gap-2 mb-6"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 200 }}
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

                    <motion.div className="mb-6">
                        <h1 className="text-3xl font-bold mb-2">Create Account</h1>
                        <p className="text-muted-foreground">Join the fitness community in Abuja</p>
                    </motion.div>

                    {/* Progress */}
                    <ProgressSteps currentStep={step} />

                    {/* Google Sign Up */}
                    <AnimatePresence mode="wait">
                        {step === 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                            >
                                <motion.button
                                    onClick={handleGoogleSignup}
                                    disabled={loading}
                                    whileHover={{ scale: 1.02, y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full flex items-center justify-center gap-3 px-4 py-3.5 rounded-xl border-2 border-border hover:border-primary/50 hover:bg-muted/50 transition-all font-medium mb-6"
                                >
                                    <svg className="h-5 w-5" viewBox="0 0 24 24">
                                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                                    </svg>
                                    Sign up with Google
                                </motion.button>

                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-border" />
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="bg-background px-4 text-muted-foreground">or</span>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <AnimatePresence mode="wait">
                            {step === 0 && (
                                <motion.div
                                    key="step0"
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    className="space-y-4"
                                >
                                    <motion.div custom={0} variants={fieldVariants} initial="hidden" animate="visible">
                                        <Input
                                            label="Full Name"
                                            icon={<User className="h-5 w-5" />}
                                            placeholder="John Doe"
                                            error={errors.name?.message}
                                            {...register('name')}
                                        />
                                    </motion.div>
                                    <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible">
                                        <Input
                                            label="Email"
                                            type="email"
                                            icon={<Mail className="h-5 w-5" />}
                                            placeholder="you@example.com"
                                            error={errors.email?.message}
                                            {...register('email')}
                                        />
                                    </motion.div>
                                    <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible">
                                        <Button type="button" size="lg" className="w-full" onClick={nextStep}>
                                            Continue <ArrowRight className="h-5 w-5 ml-2" />
                                        </Button>
                                    </motion.div>
                                </motion.div>
                            )}

                            {step === 1 && (
                                <motion.div
                                    key="step1"
                                    initial={{ opacity: 0, x: 30 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -30 }}
                                    className="space-y-4"
                                >
                                    <motion.div custom={0} variants={fieldVariants} initial="hidden" animate="visible">
                                        <Input
                                            type="password"
                                            icon={<Lock className="h-5 w-5" />}
                                            placeholder="••••••••"
                                            error={errors.password?.message}
                                            {...register('password')}
                                        />
                                    </motion.div>
                                    <motion.div custom={1} variants={fieldVariants} initial="hidden" animate="visible">
                                        <Input
                                            label="Confirm Password"
                                            type="password"
                                            icon={<Lock className="h-5 w-5" />}
                                            placeholder="••••••••"
                                            error={errors.confirmPassword?.message}
                                            {...register('confirmPassword')}
                                        />
                                    </motion.div>
                                    <motion.div custom={2} variants={fieldVariants} initial="hidden" animate="visible">
                                        <Input
                                            label="Phone Number"
                                            icon={<Phone className="h-5 w-5" />}
                                            placeholder="0801 234 5678"
                                            error={errors.phone?.message}
                                            {...register('phone')}
                                        />
                                    </motion.div>
                                    <motion.div custom={3} variants={fieldVariants} initial="hidden" animate="visible">
                                        <Select
                                            label="Preferred Location"
                                            options={locationOptions}
                                            error={errors.location?.message}
                                            {...register('location')}
                                        />
                                    </motion.div>
                                    <motion.div
                                        custom={4}
                                        variants={fieldVariants}
                                        initial="hidden"
                                        animate="visible"
                                        className="flex gap-3"
                                    >
                                        <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(0)}>
                                            Back
                                        </Button>
                                        <motion.div
                                            className="flex-1 relative"
                                            onHoverStart={() => setIsHovered(true)}
                                            onHoverEnd={() => setIsHovered(false)}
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
                                            <Button type="submit" className="w-full relative" loading={isSubmitting || loading}>
                                                Create Account
                                            </Button>
                                        </motion.div>
                                    </motion.div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div
                                    key="step2"
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-8"
                                >
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                        className="h-24 w-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center mx-auto mb-6"
                                    >
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ duration: 1, repeat: Infinity }}
                                        >
                                            <Check className="h-12 w-12 text-white" />
                                        </motion.div>
                                    </motion.div>
                                    <h2 className="text-2xl font-bold mb-2">Welcome to Kindextra! 🎉</h2>
                                    <p className="text-muted-foreground">Redirecting to your dashboard...</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>

                    {/* Sign In Link */}
                    {step < 2 && (
                        <motion.p
                            className="text-center mt-8 text-muted-foreground"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            Already have an account?{' '}
                            <Link href="/login" className="text-primary font-semibold hover:underline">
                                Sign in
                            </Link>
                        </motion.p>
                    )}
                </motion.div>
            </div>
        </div>
    );
}
