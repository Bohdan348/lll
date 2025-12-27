import React from 'react'

export const metadata = {
    title: 'Privacy Policy',
}

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
                <div className="prose prose-lg max-w-none text-gray-700">
                    <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

                    <h2>1. Information We Collect</h2>
                    <p>
                        When you use our website or request a quotation, we collect information that you provide directly to us, including:
                    </p>
                    <ul>
                        <li>Name, email address, phone number, and company information</li>
                        <li>Technical specifications and requirements for valve products</li>
                        <li>Communication preferences and inquiry details</li>
                    </ul>

                    <h2>2. How We Use Your Information</h2>
                    <p>We use the information we collect to:</p>
                    <ul>
                        <li>Provide quotations and respond to your inquiries</li>
                        <li>Process and fulfill orders</li>
                        <li>Communicate with you about products, services, and support</li>
                        <li>Improve our website and services</li>
                        <li>Comply with legal obligations</li>
                    </ul>

                    <h2>3. Information Sharing</h2>
                    <p>
                        We do not sell or rent your personal information to third parties. We may share your information with:
                    </p>
                    <ul>
                        <li>Manufacturers and suppliers to fulfill your orders</li>
                        <li>Service providers who assist in our business operations</li>
                        <li>Legal authorities when required by law</li>
                    </ul>

                    <h2>4. Data Security</h2>
                    <p>
                        We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.
                    </p>

                    <h2>5. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Access the personal information we hold about you</li>
                        <li>Request correction of inaccurate information</li>
                        <li>Request deletion of your personal information</li>
                        <li>Opt-out of marketing communications</li>
                    </ul>

                    <h2>6. Cookies</h2>
                    <p>
                        Our website may use cookies to enhance user experience. You can control cookie settings through your browser preferences.
                    </p>

                    <h2>7. Contact Us</h2>
                    <p>
                        If you have questions about this Privacy Policy, please contact us at:<br />
                        Email: {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@langgevalve.com'}<br />
                        Phone: {process.env.NEXT_PUBLIC_CONTACT_PHONE || '+1 (555) 123-4567'}
                    </p>
                </div>
            </div>
        </div>
    )
}
