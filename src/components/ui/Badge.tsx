import React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
    children: React.ReactNode
    variant?: 'blue' | 'red' | 'gray' | 'green'
    className?: string
}

export function Badge({ children, variant = 'gray', className }: BadgeProps) {
    const variants = {
        blue: 'bg-blue-100 text-blue-700',
        red: 'bg-red-100 text-red-600',
        gray: 'bg-gray-100 text-gray-700',
        green: 'bg-green-100 text-green-700',
    }

    return (
        <span
            className={cn(
                'inline-flex items-center px-3 py-1 rounded-full text-sm font-medium',
                variants[variant],
                className
            )}
        >
            {children}
        </span>
    )
}
