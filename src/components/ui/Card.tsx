'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { forwardRef, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<'div'> {
    children: ReactNode;
    variant?: 'default' | 'glass' | 'bordered' | 'elevated';
    padding?: 'sm' | 'md' | 'lg' | 'none';
    hoverable?: boolean;
}

const variantStyles = {
    default: 'bg-card border border-border',
    glass: 'glass',
    bordered: 'bg-card border-2 border-primary/20',
    elevated: 'bg-card shadow-xl',
};

const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            children,
            variant = 'default',
            padding = 'md',
            hoverable = false,
            className,
            ...props
        },
        ref
    ) => {
        return (
            <motion.div
                ref={ref}
                whileHover={hoverable ? { y: -4, scale: 1.01 } : undefined}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className={cn(
                    'rounded-2xl transition-shadow duration-300',
                    variantStyles[variant],
                    paddingStyles[padding],
                    hoverable && 'cursor-pointer hover:shadow-lg',
                    className
                )}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);

Card.displayName = 'Card';

// Card Header
interface CardHeaderProps {
    children: ReactNode;
    className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
    return (
        <div className={cn('space-y-1.5', className)}>
            {children}
        </div>
    );
}

// Card Title
interface CardTitleProps {
    children: ReactNode;
    className?: string;
    as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export function CardTitle({ children, className, as: Tag = 'h3' }: CardTitleProps) {
    return (
        <Tag className={cn('font-bold text-foreground', className)}>
            {children}
        </Tag>
    );
}

// Card Description
interface CardDescriptionProps {
    children: ReactNode;
    className?: string;
}

export function CardDescription({ children, className }: CardDescriptionProps) {
    return (
        <p className={cn('text-sm text-muted-foreground', className)}>
            {children}
        </p>
    );
}

// Card Content
interface CardContentProps {
    children: ReactNode;
    className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
    return <div className={cn('', className)}>{children}</div>;
}

// Card Footer
interface CardFooterProps {
    children: ReactNode;
    className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
    return (
        <div className={cn('flex items-center pt-4', className)}>
            {children}
        </div>
    );
}
