'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps {
    className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
    return (
        <div
            className={cn('animate-shimmer rounded-lg bg-muted', className)}
            aria-hidden="true"
        />
    );
}

// Card Skeleton
export function CardSkeleton({ className }: SkeletonProps) {
    return (
        <div
            className={cn(
                'rounded-2xl border border-border bg-card p-6 space-y-4',
                className
            )}
        >
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
            <div className="flex gap-2 pt-2">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-20" />
            </div>
        </div>
    );
}

// Session Card Skeleton
export function SessionCardSkeleton() {
    return (
        <div className="rounded-2xl border border-border bg-card p-4 space-y-3">
            <div className="flex items-center gap-3">
                <Skeleton className="h-12 w-12 rounded-xl" />
                <div className="flex-1 space-y-2">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-3 w-24" />
                </div>
            </div>
            <Skeleton className="h-4 w-full" />
            <div className="flex items-center justify-between pt-2">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-9 w-24 rounded-xl" />
            </div>
        </div>
    );
}

// Table Row Skeleton
export function TableRowSkeleton({ columns = 5 }: { columns?: number }) {
    return (
        <tr className="border-b border-border">
            {Array.from({ length: columns }).map((_, i) => (
                <td key={i} className="p-4">
                    <Skeleton className="h-4 w-full" />
                </td>
            ))}
        </tr>
    );
}

// Avatar Skeleton
export function AvatarSkeleton({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
    const sizes = {
        sm: 'h-8 w-8',
        md: 'h-10 w-10',
        lg: 'h-16 w-16',
    };

    return <Skeleton className={cn('rounded-full', sizes[size])} />;
}

// Profile Skeleton
export function ProfileSkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <AvatarSkeleton size="lg" />
                <div className="space-y-2">
                    <Skeleton className="h-6 w-40" />
                    <Skeleton className="h-4 w-32" />
                </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="space-y-2">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-full rounded-xl" />
                    </div>
                ))}
            </div>
        </div>
    );
}

// Timetable Skeleton
export function TimetableSkeleton() {
    return (
        <div className="grid grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, dayIndex) => (
                <div key={dayIndex} className="space-y-3">
                    <Skeleton className="h-8 w-full rounded-lg" />
                    {Array.from({ length: 3 }).map((_, sessionIndex) => (
                        <SessionCardSkeleton key={sessionIndex} />
                    ))}
                </div>
            ))}
        </div>
    );
}
