'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'primary' | 'secondary' | 'accent' | 'success' | 'warning' | 'destructive' | 'outline';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
    children: ReactNode;
    variant?: BadgeVariant;
    size?: BadgeSize;
    icon?: ReactNode;
    animated?: boolean;
    className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
    default: 'bg-muted text-muted-foreground',
    primary: 'bg-primary text-primary-foreground',
    secondary: 'bg-secondary text-secondary-foreground',
    accent: 'bg-accent text-accent-foreground',
    success: 'bg-success text-success-foreground',
    warning: 'bg-warning text-warning-foreground',
    destructive: 'bg-destructive text-destructive-foreground',
    outline: 'border-2 border-primary text-primary bg-transparent',
};

const sizeStyles: Record<BadgeSize, string> = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-3 py-1',
    lg: 'text-base px-4 py-1.5',
};

export function Badge({
    children,
    variant = 'default',
    size = 'md',
    icon,
    animated = false,
    className,
}: BadgeProps) {
    const Component = animated ? motion.span : 'span';

    return (
        <Component
            {...(animated && {
                initial: { scale: 0.9, opacity: 0 },
                animate: { scale: 1, opacity: 1 },
                whileHover: { scale: 1.05 },
                transition: { type: 'spring', stiffness: 300, damping: 20 },
            })}
            className={cn(
                'inline-flex items-center gap-1.5 font-medium rounded-full',
                variantStyles[variant],
                sizeStyles[size],
                className
            )}
        >
            {icon}
            {children}
        </Component>
    );
}

// Achievement Badge
interface AchievementBadgeProps {
    title: string;
    icon: string;
    description?: string;
    earned?: boolean;
    className?: string;
}

export function AchievementBadge({
    title,
    icon,
    description,
    earned = false,
    className,
}: AchievementBadgeProps) {
    return (
        <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(
                'flex flex-col items-center gap-2 p-4 rounded-2xl text-center transition-all',
                earned
                    ? 'bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30'
                    : 'bg-muted/50 border border-border opacity-50 grayscale',
                className
            )}
        >
            <motion.span
                className="text-4xl"
                animate={earned ? { rotate: [0, -10, 10, -10, 0] } : undefined}
                transition={{ duration: 0.5, repeat: earned ? Infinity : 0, repeatDelay: 2 }}
            >
                {icon}
            </motion.span>
            <div>
                <p className="font-semibold text-foreground">{title}</p>
                {description && (
                    <p className="text-xs text-muted-foreground mt-1">{description}</p>
                )}
            </div>
            {earned && (
                <Badge variant="success" size="sm">
                    Earned
                </Badge>
            )}
        </motion.div>
    );
}

// Status Badge (for booking status)
type StatusType = 'pending' | 'approved' | 'declined' | 'cancelled' | 'completed';

const statusStyles: Record<StatusType, { variant: BadgeVariant; label: string }> = {
    pending: { variant: 'warning', label: 'Pending' },
    approved: { variant: 'success', label: 'Approved' },
    declined: { variant: 'destructive', label: 'Declined' },
    cancelled: { variant: 'default', label: 'Cancelled' },
    completed: { variant: 'primary', label: 'Completed' },
};

export function StatusBadge({ status, className }: { status: StatusType; className?: string }) {
    const config = statusStyles[status];
    return (
        <Badge variant={config.variant} size="sm" animated className={className}>
            {config.label}
        </Badge>
    );
}
