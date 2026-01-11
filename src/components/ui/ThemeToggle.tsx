'use client';

import { motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ThemeToggleProps {
    className?: string;
    showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className={cn('h-10 w-10 rounded-xl bg-muted animate-pulse', className)} />
        );
    }

    const cycleTheme = () => {
        if (theme === 'light') setTheme('dark');
        else if (theme === 'dark') setTheme('system');
        else setTheme('light');
    };

    const getIcon = () => {
        switch (theme) {
            case 'light':
                return <Sun className="h-5 w-5" />;
            case 'dark':
                return <Moon className="h-5 w-5" />;
            default:
                return <Monitor className="h-5 w-5" />;
        }
    };

    const getLabel = () => {
        switch (theme) {
            case 'light':
                return 'Light';
            case 'dark':
                return 'Dark';
            default:
                return 'System';
        }
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={cycleTheme}
            className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-xl',
                'bg-muted hover:bg-muted/80 transition-colors',
                'focus-ring',
                className
            )}
            aria-label={`Current theme: ${getLabel()}. Click to change.`}
        >
            <motion.div
                key={theme}
                initial={{ rotate: -180, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 180, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
                {getIcon()}
            </motion.div>
            {showLabel && (
                <span className="text-sm font-medium">{getLabel()}</span>
            )}
        </motion.button>
    );
}

// Theme Switcher with all options visible
export function ThemeSwitcher({ className }: { className?: string }) {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const options = [
        { value: 'light', icon: Sun, label: 'Light' },
        { value: 'dark', icon: Moon, label: 'Dark' },
        { value: 'system', icon: Monitor, label: 'System' },
    ];

    return (
        <div className={cn('flex gap-1 p-1 rounded-xl bg-muted', className)}>
            {options.map((option) => {
                const Icon = option.icon;
                const isActive = theme === option.value;

                return (
                    <motion.button
                        key={option.value}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setTheme(option.value)}
                        className={cn(
                            'flex items-center gap-2 px-3 py-2 rounded-lg transition-all',
                            isActive
                                ? 'bg-background shadow-sm text-foreground'
                                : 'text-muted-foreground hover:text-foreground'
                        )}
                        aria-label={`Set theme to ${option.label}`}
                    >
                        <Icon className="h-4 w-4" />
                        <span className="text-sm font-medium hidden sm:inline">{option.label}</span>
                    </motion.button>
                );
            })}
        </div>
    );
}
