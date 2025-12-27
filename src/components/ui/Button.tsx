import React from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'accent' | 'outline'
    size?: 'sm' | 'md' | 'lg'
    asChild?: boolean
    href?: string
}

export function Button({
    children,
    variant = 'primary',
    size = 'md',
    className,
    href,
    ...props
}: ButtonProps) {
    const baseStyles = 'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'

    const variants = {
        primary: 'bg-blue-700 text-white hover:bg-blue-600 shadow-lg hover:shadow-xl hover:-translate-y-0.5',
        secondary: 'bg-white text-blue-700 border-2 border-blue-700 hover:bg-blue-50',
        accent: 'bg-red-600 text-white hover:bg-red-500 shadow-lg hover:shadow-xl hover:-translate-y-0.5',
        outline: 'bg-transparent text-gray-700 border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50',
    }

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg',
    }

    const classes = cn(baseStyles, variants[variant], sizes[size], className)

    if (href) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        )
    }

    return (
        <button className={classes} {...props}>
            {children}
        </button>
    )
}
