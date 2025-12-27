import React from 'react'

export const metadata = {
    title: 'Terms of Service',
}

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
                <div className="prose prose-lg max-w-none text-gray-700">
                    <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2>1. Acceptance of Terms</h2>
                    <p>
                        By accessing and using this website, you accept and agree to be bound by these Terms of Service and our Privacy Policy.
                    </p>

                    <h2>2. Use of Website</h2>
                    <p>You agree to use this website only for lawful purposes and in a way that does not infringe upon the rights of others.</p>

                    <h2>3. Quotations and Orders</h2>
                    <ul>
                        <li>Quotations are valid for 30 days unless otherwise specified</li>
                        <li>All orders are subject to acceptance and availability</li>
                        <li>Prices, specifications, and delivery times are subject to change without notice</li>
                        <li>Orders may require a purchase order or formal contract</li>
                    </ul>

                    <h2>4. Product Information</h2>
                    <p>
                        While we strive to provide accurate product information, specifications may vary. All certifications and standards mentioned require verification before relying on them for critical applications. Contact us to confirm specific requirements.
                    </p>

                    <h2>5. Intellectual Property</h2>
                    <p>
                        All content on this website, including text, graphics, logos, and images, is the property of Langge Valve USA LLC or its content suppliers and is protected by copyright laws.
                    </p>

                    <h2>6. Limitation of Liability</h2>
                    <p>
                        Langge Valve USA LLC shall not be liable for any indirect, incidental, or consequential damages arising from the use of this website or our products and services.
                    </p>

                    <h2>7. Warranty Information</h2>
                    <p>
                        Warranties on products are provided by manufacturers and are subject to their terms and conditions. Please contact us for specific warranty information.
                    </p>

                    <h2>8. Governing Law</h2>
                    <p>
                        These Terms of Service shall be governed by and construed in accordance with the laws of the State of Texas, United States.
                    </p>

                    <h2>9. Changes to Terms</h2>
                    <p>
                        We reserve the right to modify these Terms of Service at any time. Continued use of the website after changes constitutes acceptance of the modified terms.
                    </p>

                    <h2>10. Contact Information</h2>
                    <p>
                        For questions about these Terms of Service, please contact us at:<br />
                        Email: {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@langgevalve.com'}<br />
                        Phone: {process.env.NEXT_PUBLIC_CONTACT_PHONE || '+1 (555) 123-4567'}
                    </p>
                </div>
            </div>
        </div>
    )
}
