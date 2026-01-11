'use client';

import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import Link from 'next/link';
import { useRef, useEffect, useState } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import WeeklyTimetable from '@/components/timetable/WeeklyTimetable';
import { useAuth } from '@/contexts/AuthContext';
import {
  Calendar, Users, MapPin, Zap,
  ChevronRight, Star, ArrowDown, Sparkles
} from 'lucide-react';

// Animated Counter Component
function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

// Floating Particle Component
function FloatingParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: `hsl(${180 + Math.random() * 60}, 80%, 60%)`,
            boxShadow: `0 0 ${10 + Math.random() * 20}px hsl(${180 + Math.random() * 60}, 80%, 60%)`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>
  );
}

// Glowing Orb Component
function GlowingOrbs() {
  return (
    <>
      <motion.div
        className="absolute top-20 right-[10%] w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(0, 210, 211, 0.3) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />
      <motion.div
        className="absolute bottom-40 left-[5%] w-96 h-96 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          delay: 1,
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
      />
    </>
  );
}

const features = [
  {
    icon: Calendar,
    title: 'Easy Booking',
    description: 'Book your favorite fitness sessions with just a few taps.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: MapPin,
    title: 'Best Locations',
    description: 'Train at the most scenic and fitness-friendly spots in Abuja.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: Users,
    title: 'Community',
    description: 'Join a vibrant community of fitness enthusiasts.',
    gradient: 'from-orange-500 to-red-500',
  },
  {
    icon: Zap,
    title: 'Real-time Updates',
    description: 'Get instant notifications and live slot availability.',
    gradient: 'from-green-500 to-emerald-500',
  },
];

const stats = [
  { value: 1000, label: 'Active Members', suffix: '+' },
  { value: 50, label: 'Weekly Sessions', suffix: '+' },
  { value: 14, label: 'Premium Locations', suffix: '' },
  { value: 4.9, label: 'User Rating', suffix: '' },
];

const sessionTypes = [
  { emoji: '🏃', name: 'Jogging', color: 'session-jogging' },
  { emoji: '🏃‍♂️', name: 'Running', color: 'session-running' },
  { emoji: '🚶', name: 'Road Walk', color: 'session-roadwalk' },
  { emoji: '🧘', name: 'Yoga', color: 'session-yoga' },
  { emoji: '❤️', name: 'Cardio', color: 'session-cardio' },
  { emoji: '💪', name: 'Strength', color: 'session-strength' },
];

// Text reveal animation variants
const textRevealVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
    },
  }),
};

// Stagger container
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

// Feature card variants
const featureCardVariants = {
  hidden: { opacity: 0, y: 60, rotateX: -15 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function HomePage() {
  const { user, logout } = useAuth();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);
  const smoothY = useSpring(heroY, { stiffness: 100, damping: 30 });

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navigation user={user} onLogout={logout} />

      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 gradient-mesh opacity-30" />
        <GlowingOrbs />
        <FloatingParticles />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale, y: smoothY }}
          className="container relative z-10 py-20"
        >
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Badge with pulse animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 15,
                delay: 0.2
              }}
            >
              <motion.span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20 backdrop-blur-sm"
                animate={{
                  boxShadow: [
                    '0 0 0 0 rgba(0, 210, 211, 0.4)',
                    '0 0 0 10px rgba(0, 210, 211, 0)',
                    '0 0 0 0 rgba(0, 210, 211, 0)',
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Star className="h-4 w-4 fill-primary" />
                #1 Fitness Booking Platform in Abuja
                <Sparkles className="h-4 w-4 text-yellow-500" />
              </motion.span>
            </motion.div>

            {/* Main heading with character animation */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.4,
                  ease: [0.215, 0.61, 0.355, 1]
                }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
              >
                Transform Your
              </motion.h1>
            </div>
            <div className="overflow-hidden -mt-4">
              <motion.h1
                initial={{ opacity: 0, y: 100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.5,
                  ease: [0.215, 0.61, 0.355, 1]
                }}
                className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight"
              >
                <motion.span
                  className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-[length:200%_auto]"
                  animate={{ backgroundPosition: ['0% center', '200% center'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                >
                  Fitness Journey
                </motion.span>
              </motion.h1>
            </div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto"
            >
              Book jogging, yoga, cardio, and strength training sessions at the best
              outdoor locations across Abuja.
            </motion.p>

            {/* CTA Buttons with hover glow */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap justify-center gap-4"
            >
              <Link href="/timetable">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group"
                >
                  <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity" />
                  <Button size="lg" icon={<Calendar className="h-5 w-5" />} className="relative">
                    View Timetable
                  </Button>
                </motion.div>
              </Link>
              {!user && (
                <Link href="/register">
                  <motion.div
                    whileHover={{ scale: 1.05, x: 5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button size="lg" variant="outline" icon={<ChevronRight className="h-5 w-5" />} iconPosition="right">
                      Get Started Free
                    </Button>
                  </motion.div>
                </Link>
              )}
            </motion.div>

            {/* Session Type Pills with wave animation */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-wrap justify-center gap-3 pt-8"
            >
              {sessionTypes.map((session, index) => (
                <motion.div
                  key={session.name}
                  variants={{
                    hidden: { opacity: 0, scale: 0, rotate: -180 },
                    visible: {
                      opacity: 1,
                      scale: 1,
                      rotate: 0,
                      transition: {
                        type: 'spring',
                        stiffness: 200,
                        damping: 15,
                        delay: 0.9 + index * 0.08,
                      }
                    },
                  }}
                  whileHover={{
                    scale: 1.15,
                    y: -8,
                    rotate: [0, -5, 5, 0],
                    transition: { duration: 0.3 }
                  }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full ${session.color} text-white font-medium shadow-lg cursor-pointer`}
                >
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    className="text-xl"
                  >
                    {session.emoji}
                  </motion.span>
                  <span>{session.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* Stats Section with animated counters */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5" />
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center group cursor-default"
              >
                <motion.div
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <p className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </p>
                </motion.div>
                <p className="text-muted-foreground mt-2 group-hover:text-foreground transition-colors">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Weekly Timetable Section */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-medium mb-4"
            >
              📅 Browse Schedule
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Weekly{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Session Schedule
              </span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Tap any session to book your spot instantly!
            </p>
          </motion.div>

          <WeeklyTimetable />
        </div>
      </section>

      {/* Features Section with 3D cards */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-transparent" />
        <div className="container relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-4"
            >
              ✨ Why Us
            </motion.span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Kindextra
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  variants={featureCardVariants}
                  whileHover={{
                    y: -12,
                    rotateY: 5,
                    transition: { duration: 0.3 }
                  }}
                  className="relative group perspective-1000"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${feature.gradient} rounded-2xl blur opacity-0 group-hover:opacity-75 transition-all duration-500`} />
                  <div className="relative p-8 rounded-2xl bg-card border border-border hover:border-transparent transition-all duration-300">
                    <motion.div
                      className={`h-14 w-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon className="h-7 w-7 text-white" />
                    </motion.div>
                    <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA Section with animated background */}
      <section className="py-20">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-3xl gradient-hero p-8 md:p-20 text-center text-white"
          >
            {/* Animated shapes */}
            <motion.div
              className="absolute top-0 right-0 w-96 h-96 rounded-full"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              animate={{
                scale: [1, 1.2, 1],
                x: [0, 20, 0],
                y: [0, -20, 0],
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-72 h-72 rounded-full"
              style={{ background: 'rgba(255,255,255,0.1)' }}
              animate={{
                scale: [1, 1.3, 1],
                x: [0, -20, 0],
                y: [0, 20, 0],
              }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Start Your Journey Today
                </h2>
                <p className="text-white/80 max-w-xl mx-auto mb-8 text-lg">
                  Join thousands of fitness enthusiasts in Abuja. Your transformation awaits!
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap justify-center gap-4"
              >
                <Link href="/register">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="bg-white text-primary hover:bg-white/90 shadow-2xl"
                    >
                      Create Free Account
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/timetable">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white hover:bg-white/10"
                    >
                      Explore Sessions
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
