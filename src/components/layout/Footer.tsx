'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Facebook, Twitter, Instagram, Youtube,
    Mail, Phone, MapPin
} from 'lucide-react';

const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'Youtube' },
];

const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'Timetable', href: '/timetable' },
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

const legalLinks = [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
];

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="border-t border-border bg-card">
            <div className="container py-12">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {/* Brand */}
                    <div className="space-y-4">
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
                        <p className="text-muted-foreground text-sm">
                            Your premier fitness booking platform in Abuja. Join our community
                            and transform your fitness journey today.
                        </p>
                        <div className="flex gap-2">
                            {socialLinks.map((social) => {
                                const Icon = social.icon;
                                return (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        whileHover={{ scale: 1.1, y: -2 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                                        aria-label={social.label}
                                    >
                                        <Icon className="h-5 w-5" />
                                    </motion.a>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>
                                        <motion.span
                                            whileHover={{ x: 4 }}
                                            className="text-muted-foreground hover:text-primary transition-colors inline-block"
                                        >
                                            {link.label}
                                        </motion.span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2">
                            {legalLinks.map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href}>
                                        <motion.span
                                            whileHover={{ x: 4 }}
                                            className="text-muted-foreground hover:text-primary transition-colors inline-block"
                                        >
                                            {link.label}
                                        </motion.span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-semibold mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-muted-foreground">
                                <MapPin className="h-5 w-5 flex-shrink-0 mt-0.5" />
                                <span className="text-sm">Abuja, FCT, Nigeria</span>
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Phone className="h-5 w-5" />
                                <span className="text-sm">+234 XXX XXX XXXX</span>
                            </li>
                            <li className="flex items-center gap-3 text-muted-foreground">
                                <Mail className="h-5 w-5" />
                                <span className="text-sm">hello@kindextra.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">
                        © {currentYear} Kindextra. All rights reserved.
                    </p>
                    <p className="text-sm text-muted-foreground">
                        Made with ❤️ in Abuja, Nigeria
                    </p>
                </div>
            </div>
        </footer>
    );
}
