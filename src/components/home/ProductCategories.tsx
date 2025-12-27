import React from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'

const categories = [
    {
        name: 'Gate Valves',
        description: 'Heavy-duty isolation valves for on/off service',
        icon: '⚙️',
        href: '/products?category=Gate+Valves',
    },
    {
        name: 'Ball Valves',
        description: 'Quarter-turn valves for reliable shut-off',
        icon: '⚪',
        href: '/products?category=Ball+Valves',
    },
    {
        name: 'Butterfly Valves',
        description: 'Economical large bore flow control',
        icon: '🦋',
        href: '/products?category=Butterfly+Valves',
    },
    {
        name: 'Check Valves',
        description: 'Prevent reverse flow in pipelines',
        icon: '↩️',
        href: '/products?category=Check+Valves',
    },
    {
        name: 'Globe Valves',
        description: 'Precision throttling and regulation',
        icon: '🌐',
        href: '/products?category=Globe+Valves',
    },
    {
        name: 'Control Valves',
        description: 'Automated process control solutions',
        icon: '🎛️',
        href: '/products?category=Control+Valves',
    },
]

export function ProductCategories() {
    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Product Categories
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Comprehensive range of industrial valves for every application
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => (
                        <Link key={category.name} href={category.href}>
                            <Card hover padding="lg" className="h-full">
                                <div className="text-4xl mb-4">{category.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                                <p className="text-gray-600 mb-4">{category.description}</p>
                                <div className="text-blue-700 font-medium inline-flex items-center gap-2">
                                    Explore →
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/products"
                        className="text-blue-700 hover:text-blue-600 font-semibold text-lg inline-flex items-center gap-2"
                    >
                        View All Products →
                    </Link>
                </div>
            </div>
        </section>
    )
}
