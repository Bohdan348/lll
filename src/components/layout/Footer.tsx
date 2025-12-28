import React from 'react'
import Link from 'next/link'

const footerSections = [
    {
        title: 'Company',
        links: [
            { name: 'About Us', href: '/about' },
            { name: 'Contact', href: '/contact' },
            { name: 'Projects', href: '/projects' },
            { name: 'Quality Assurance', href: '/quality' },
        ],
    },
    {
        title: 'Products',
        links: [
            { name: 'Gate Valves', href: '/products?category=Gate+Valves' },
            { name: 'Ball Valves', href: '/products?category=Ball+Valves' },
            { name: 'Butterfly Valves', href: '/products?category=Butterfly+Valves' },
            { name: 'Check Valves', href: '/products?category=Check+Valves' },
            { name: 'View All Products', href: '/products' },
        ],
    },
    {
        title: 'Services',
        links: [
            { name: 'Consulting', href: '/services#consulting' },
            { name: 'Custom Solutions', href: '/services#custom' },
            { name: 'Request Quote', href: '/rfq' },
            { name: 'Support', href: '/contact' },
        ],
    },
]

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="bg-gradient-blue w-12 h-12 rounded-lg flex items-center justify-center shadow-lg">
                                <span className="text-white font-bold text-xl">LV</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xl font-bold">Langge Valve</span>
                                <span className="text-sm text-gray-400 -mt-1">USA LLC</span>
                            </div>
                        </div>
                        <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                            Your trusted partner for high-quality industrial valves. Serving oil & gas, chemical, power, and water industries with excellence since our inception.
                        </p>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p>📍 {process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || 'Houston, TX, United States'}</p>
                            <p>📞 {process.env.NEXT_PUBLIC_CONTACT_PHONE || '+1 (917) 599-4567'}</p>
                            <p>📧 {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@langgevalve.com'}</p>
                        </div>
                    </div>

                    {/* Footer Links */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h3 className="font-semibold text-lg mb-4">{section.title}</h3>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <Link
                                            href={link.href}
                                            className="text-gray-400 hover:text-white transition-colors text-sm"
                                        >
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Certifications & Standards */}
                <div className="border-t border-gray-800 pt-8 mb-8">
                    <h4 className="font-semibold mb-3 text-sm text-gray-300">Certifications & Standards</h4>
                    <div className="flex flex-wrap gap-3">
                        {['API 600 (confirm)', 'API 6D (confirm)', 'API 598 (confirm)', 'ASME B16.34 (confirm)', 'ISO 9001 (confirm)', 'NACE MR0175 (confirm)'].map((cert) => (
                            <span key={cert} className="bg-gray-800 text-gray-300 px-3 py-1 rounded text-xs">
                                {cert}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">
                        &copy; {currentYear} Langge Valve USA LLC. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm">
                        <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
