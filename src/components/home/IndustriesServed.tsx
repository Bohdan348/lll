import React from 'react'
import industries from '@/data/industries.json'
import { Card } from '@/components/ui/Card'

const iconMap: { [key: string]: string } = {
    'oil-rig': '🛢️',
    'beaker': '⚗️',
    'lightning': '⚡',
    'droplet': '💧',
    'mountain': '⛰️',
    'file': '📄',
}

export function IndustriesServed() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Industries We Serve
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Trusted valve solutions across diverse industrial sectors
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map((industry) => (
                        <Card key={industry.name} hover padding="lg">
                            <div className="text-4xl mb-4">{iconMap[industry.icon] || '⚙️'}</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{industry.name}</h3>
                            <p className="text-gray-600 mb-4">{industry.description}</p>
                            <ul className="space-y-1">
                                {industry.applications.slice(0, 3).map((app) => (
                                    <li key={app} className="text-sm text-gray-500 flex items-start gap-2">
                                        <span className="text-blue-700 mt-0.5">•</span>
                                        <span>{app}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
