import React from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export const metadata = {
    title: 'About Us',
    description: 'Learn about Langge Valve USA LLC - your trusted partner for industrial valve solutions',
}

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-blue text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
                    <p className="text-xl text-blue-100 max-w-2xl">
                        Your trusted partner for high-quality industrial valve solutions
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Company Overview */}
                <div className="mb-12">
                    <Card padding="lg">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h2>
                        <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
                            <p>
                                Langge Valve USA LLC is a trusted supplier of industrial valves serving oil & gas, chemical processing, power generation, and water treatment industries. Based in Texas, we combine technical expertise with a commitment to quality and customer service.
                            </p>
                            <p>
                                As both a manufacturer and distributor, we offer comprehensive valve solutions from sourcing and supply to technical support and after-sales service. Our team works closely with qualified manufacturers worldwide to provide API, ASME, and ISO compliant products that meet the most stringent industry requirements.
                            </p>
                            <p>
                                We understand that every project has unique requirements. Whether you need standard catalog items or custom-engineered solutions, our experienced team is dedicated to finding the right valve solution for your specific application.
                            </p>
                        </div>
                    </Card>
                </div>

                {/* Mission & Values */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    <Card padding="lg" className="text-center">
                        <div className="text-5xl mb-4">🎯</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
                        <p className="text-gray-600">
                            To provide high-quality industrial valves and exceptional service that helps our clients succeed in their critical operations.
                        </p>
                    </Card>

                    <Card padding="lg" className="text-center">
                        <div className="text-5xl mb-4">⚙️</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Quality First</h3>
                        <p className="text-gray-600">
                            Every valve we supply meets rigorous quality standards with full traceability and comprehensive testing documentation.
                        </p>
                    </Card>

                    <Card padding="lg" className="text-center">
                        <div className="text-5xl mb-4">🤝</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">Customer Focus</h3>
                        <p className="text-gray-600">
                            We build long-term partnerships by understanding your needs and delivering solutions that exceed expectations.
                        </p>
                    </Card>
                </div>

                {/* Capabilities */}
                <div className="mb-12">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Capabilities</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card padding="lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Product Range</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Gate, ball, butterfly, check, and globe valves</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Control valves and actuators</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Safety relief valves</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Specialty valves for cryogenic and subsea service</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Sizes from 1/2" to 60"+</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Pressure classes 150 to 2500</span>
                                </li>
                            </ul>
                        </Card>

                        <Card padding="lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Services</h3>
                            <ul className="space-y-2 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Technical consulting and valve selection</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Custom engineering solutions</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Third-party inspection coordination</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Complete documentation packages</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>Expedited delivery options</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-700 mt-0.5">✓</span>
                                    <span>After-sales technical support</span>
                                </li>
                            </ul>
                        </Card>
                    </div>
                </div>

                {/* CTA */}
                <Card padding="lg" className="bg-gradient-blue text-white text-center">
                    <h2 className="text-3xl font-bold mb-4">Ready to Work Together?</h2>
                    <p className="text-xl text-blue-100 mb-6 max-w-2xl mx-auto">
                        Contact us today to discuss your valve requirements
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button href="/contact" variant="secondary" size="lg">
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
