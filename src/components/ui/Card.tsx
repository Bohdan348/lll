import React from 'react'
import { cn } from '@/lib/utils'

interface CardProps {
    children: React.ReactNode
    className?: string
    hover?: boolean
    padding?: 'none' | 'sm' | 'md' | 'lg'
}

export function Card({ children, className, hover = false, padding = 'md' }: CardProps) {
    const paddingStyles = {
        none: '',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
    }

    return (
        <div
            className={cn(
                'bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden',
                hover && 'transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer',
                paddingStyles[padding],
                className
            )}
        >
            {children}
        </div>
    )
}
