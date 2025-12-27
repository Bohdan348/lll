import React from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

const qualityProgram = [
    {
        title: 'Material Testing',
        description: 'Comprehensive material verification and testing protocols',
        items: [
            'Positive Material Identification (PMI)',
            'Chemical composition analysis',
            'Mechanical property testing',
            'Impact testing (Charpy V-Notch)',
            'Heat treatment verification',
        ],
    },
    {
        title: 'Pressure Testing',
        description: 'Rigorous testing to verify pressure integrity',
        items: [
            'Hydrostatic testing per API 598 (confirm)',
            'Pneumatic testing for special applications',
            'Shell and seat leak testing',
            'Backseat testing',
            'Test pressure 1.5x design per standards',
        ],
    },
    {
        title: 'Dimensional Inspection',
        description: 'Precision measurement and verification',
        items: [
            'Face-to-face dimensions',
            'Flange thickness and alignment',
            'Thread inspection',
            'Surface finish verification',
            'Weight verification',
        ],
    },
    {
        title: 'Non-Destructive Testing (NDT)',
        description: 'Advanced inspection without damaging parts',
        items: [
            'Liquid penetrant testing (PT)',
            'Magnetic particle testing (MT)',
            'Radiographic testing (RT) when required',
            'Ultrasonic testing (UT) for critical components',
        ],
    },
]

export const metadata = {
    title: 'Quality Assurance',
    description: 'Comprehensive quality control, testing, and certification programs for industrial valves',
}

export default function QualityPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-blue text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Quality Assurance</h1>
                    <p className="text-xl text-blue-100 max-w-2xl">
                        Rigorous testing and quality control ensuring reliable performance in critical applications
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Quality Program */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Quality Testing Program</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {qualityProgram.map((program) => (
                            <Card key={program.title} padding="lg">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{program.title}</h3>
                                <p className="text-gray-600 mb-4">{program.description}</p>
                                <ul className="space-y-2">
                                    {program.items.map((item) => (
                                        <li key={item} className="flex items-start gap-2 text-gray-700 text-sm">
                                            <span className="text-blue-700 mt-0.5">✓</span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Certifications */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Standards & Compliance</h2>
                    <Card padding="lg">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">API Standards (confirm)</h3>
                                <ul className="space-y-2 text-gray-700 text-sm">
                                    <li>• API 600 (Gate Valves)</li>
                                    <li>• API 6D (Pipeline Valves)</li>
                                    <li>• API 598 (Valve Testing)</li>
                                    <li>• API 607 (Fire Testing)</li>
                                    <li>• API 526 (Safety Relief)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">ASME Standards (confirm)</h3>
                                <ul className="space-y-2 text-gray-700 text-sm">
                                    <li>• ASME B16.34 (Valves)</li>
                                    <li>• ASME B16.5 (Flanges)</li>
                                    <li>• ASME Section VIII (Pressure Vessels)</li>
                                    <li>• ASME B31.3 (Piping)</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Other Standards (confirm)</h3>
                                <ul className="space-y-2 text-gray-700 text-sm">
                                    <li>• ISO 9001 (Quality Management)</li>
                                    <li>• ISO 15848 (Fugitive Emissions)</li>
                                    <li>• NACE MR0175/ISO 15156 (Sour Service)</li>
                                    <li>• MSS-SP (Manufacturers Standards)</li>
                                </ul>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Documentation */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Documentation Packages</h2>
                    <Card padding="lg" className="bg-gradient-blue-light">
                        <p className="text-lg text-gray-700 mb-6">
                            <strong>Complete documentation packages available on request, including:</strong>
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>Material Test Reports (MTRs) with full traceability</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>Hydrostatic test certificates</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>API/ISO compliance certificates (confirm)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>NACE compliance documentation (confirm)</span>
                                </li>
                            </ul>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>Dimensional inspection reports</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>Non-destructive testing (NDT) reports</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>Third-party inspection certificates (TPI)</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">📄</span>
                                    <span>Operation & maintenance manuals</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button href="/contact" variant="primary" size="lg">
                                Request Documentation
                            </Button>
                            <Button href="/rfq" variant="accent" size="lg">
                                Get Quote
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}
