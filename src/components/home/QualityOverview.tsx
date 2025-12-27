import React from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const qualityFeatures = [
    {
        icon: '🔬',
        title: 'Comprehensive Testing',
        description: 'Hydrostatic, pneumatic, and performance testing to API and ASME standards (confirm)',
    },
    {
        icon: '📋',
        title: 'Full Documentation',
        description: 'Material test reports, certifications, and quality documentation packages available on request',
    },
    {
        icon: '✅',
        title: 'Quality Certifications',
        description: 'ISO 9001 certified quality management system (confirm). API, NACE, and industry compliance.',
    },
    {
        icon: '🔍',
        title: 'Traceability',
        description: 'Complete material traceability with PMI testing and heat number verification',
    },
]

export function QualityOverview() {
    return (
        <section className="py-16 md:py-24 bg-gradient-blue-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Quality Assurance
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our commitment to quality ensures reliable performance in critical applications
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {qualityFeatures.map((feature) => (
                        <Card key={feature.title} padding="lg" className="text-center">
                            <div className="text-5xl mb-4">{feature.icon}</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                            <p className="text-gray-600 text-sm">{feature.description}</p>
                        </Card>
                    ))}
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Documentation Packages Available on Request
                    </h3>
                    <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                        We provide comprehensive documentation including material test reports (MTRs), certifications,
                        test reports, and compliance documentation to support your project requirements.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button href="/quality" variant="primary">
                            Learn More About Quality
                        </Button>
                        <Button href="/rfq" variant="accent">
                            Request Documentation
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}
