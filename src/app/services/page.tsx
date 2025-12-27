import React from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const services = [
    {
        title: 'Valve Sourcing & Supply',
        description: 'Comprehensive sourcing of industrial valves from qualified manufacturers worldwide',
        features: [
            'API, ASME, ISO compliant products (confirm)',
            'Complete material traceability',
            'Third-party inspection coordination',
            'Competitive pricing with quality assurance',
        ],
    },
    {
        title: 'Technical Consulting',
        description: 'Expert guidance on valve selection, specifications, and application engineering',
        features: [
            'Valve selection based on service conditions',
            'Material compatibility analysis',
            'Pressure/temperature ratings review',
            'Standards compliance verification',
        ],
    },
    {
        title: 'Custom Solutions',
        description: 'Tailored valve packages and specialized configurations for unique requirements',
        features: [
            'Custom material specifications',
            'Non-standard pressure ratings',
            'Special trim configurations',
            'Exotic alloy requirements',
        ],
    },
    {
        title: 'Documentation & Certification',
        description: 'Complete documentation packages to support project and regulatory requirements',
        features: [
            'Material Test Reports (MTRs)',
            'API/ISO certifications (confirm)',
            'Hydrostatic test reports',
            'NACE compliance documentation (confirm)',
        ],
    },
    {
        title: 'Logistics & Delivery',
        description: 'Efficient logistics management ensuring on-time delivery to your project site',
        features: [
            'Expedited shipping options',
            'International freight coordination',
            'Inventory management support',
            'Just-in-time delivery schedules',
        ],
    },
    {
        title: 'After-Sales Support',
        description: 'Ongoing technical support and service throughout the equipment lifecycle',
        features: [
            'Technical troubleshooting assistance',
            'Spare parts sourcing',
            'Warranty claim support',
            'Product training and documentation',
        ],
    },
]

export const metadata = {
    title: 'Services & Solutions',
    description: 'Comprehensive valve sourcing, consulting, custom solutions, and after-sales support services',
}

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-blue text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Services & Solutions</h1>
                    <p className="text-xl text-blue-100 max-w-2xl">
                        End-to-end valve solutions from sourcing to after-sales support
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {services.map((service) => (
                        <Card key={service.title} padding="lg">
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h2>
                            <p className="text-gray-600 mb-4">{service.description}</p>
                            <ul className="space-y-2">
                                {service.features.map((feature) => (
                                    <li key={feature} className="flex items-start gap-2 text-gray-700">
                                        <span className="text-blue-700 mt-1">✓</span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>

                <Card padding="lg" className="bg-gradient-blue-light text-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                        Need a Custom Solution?
                    </h2>
                    <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
                        Our team can help with specialized requirements, custom configurations, and complex project needs.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button href="/contact" variant="primary" size="lg">
                            Contact Us
                        </Button>
                        <Button href="/rfq" variant="accent" size="lg">
                            Request Quote
                        </Button>
                    </div>
                </Card>
            </div>
        </div>
    )
}
