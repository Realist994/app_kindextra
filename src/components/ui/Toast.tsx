'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';
import { createPortal } from 'react-dom';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface Toast {
    id: string;
    type: ToastType;
    title: string;
    description?: string;
    duration?: number;
}

interface ToastContextType {
    toasts: Toast[];
    addToast: (toast: Omit<Toast, 'id'>) => void;
    removeToast: (id: string) => void;
    success: (title: string, description?: string) => void;
    error: (title: string, description?: string) => void;
    warning: (title: string, description?: string) => void;
    info: (title: string, description?: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
}

const toastIcons: Record<ToastType, ReactNode> = {
    success: <CheckCircle className="h-5 w-5 text-success" />,
    error: <AlertCircle className="h-5 w-5 text-destructive" />,
    warning: <AlertTriangle className="h-5 w-5 text-warning" />,
    info: <Info className="h-5 w-5 text-primary" />,
};

const toastStyles: Record<ToastType, string> = {
    success: 'border-success/30 bg-success/10',
    error: 'border-destructive/30 bg-destructive/10',
    warning: 'border-warning/30 bg-warning/10',
    info: 'border-primary/30 bg-primary/10',
};

function ToastItem({
    toast,
    onRemove,
}: {
    toast: Toast;
    onRemove: (id: string) => void;
}) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={cn(
                'flex items-start gap-3 p-4 rounded-xl border shadow-lg backdrop-blur-sm',
                'bg-card/95',
                toastStyles[toast.type]
            )}
        >
            <div className="flex-shrink-0 mt-0.5">{toastIcons[toast.type]}</div>
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-foreground">{toast.title}</p>
                {toast.description && (
                    <p className="text-sm text-muted-foreground mt-1">{toast.description}</p>
                )}
            </div>
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onRemove(toast.id)}
                className="flex-shrink-0 p-1 rounded-full hover:bg-muted transition-colors"
            >
                <X className="h-4 w-4" />
            </motion.button>
        </motion.div>
    );
}

export function ToastProvider({ children }: { children: ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
        const id = Math.random().toString(36).substring(2, 9);
        const newToast = { ...toast, id };

        setToasts((prev) => [...prev, newToast]);

        // Auto remove after duration
        const duration = toast.duration ?? 5000;
        if (duration > 0) {
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, duration);
        }
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const success = useCallback(
        (title: string, description?: string) => {
            addToast({ type: 'success', title, description });
        },
        [addToast]
    );

    const error = useCallback(
        (title: string, description?: string) => {
            addToast({ type: 'error', title, description });
        },
        [addToast]
    );

    const warning = useCallback(
        (title: string, description?: string) => {
            addToast({ type: 'warning', title, description });
        },
        [addToast]
    );

    const info = useCallback(
        (title: string, description?: string) => {
            addToast({ type: 'info', title, description });
        },
        [addToast]
    );

    return (
        <ToastContext.Provider
            value={{ toasts, addToast, removeToast, success, error, warning, info }}
        >
            {children}
            {typeof window !== 'undefined' &&
                createPortal(
                    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
                        <AnimatePresence mode="popLayout">
                            {toasts.map((toast) => (
                                <div key={toast.id} className="pointer-events-auto">
                                    <ToastItem toast={toast} onRemove={removeToast} />
                                </div>
                            ))}
                        </AnimatePresence>
                    </div>,
                    document.body
                )}
        </ToastContext.Provider>
    );
}
