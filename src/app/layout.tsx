import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import '@/styles/globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: {
        default: 'Langge Valve USA LLC | Industrial Valves & Flow Control Solutions',
        template: '%s | Langge Valve USA LLC',
    },
    description: 'Leading supplier of industrial valves for oil & gas, chemical, power generation, and water treatment applications. API, ASME, and ISO compliant products with comprehensive documentation.',
    keywords: ['industrial valves', 'gate valves', 'ball valves', 'butterfly valves', 'check valves', 'API valves', 'ASME valves', 'valve supplier', 'Houston valves'],
    authors: [{ name: 'Langge Valve USA LLC' }],
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: process.env.NEXT_PUBLIC_SITE_URL || 'https://langgevalve.com',
        siteName: 'Langge Valve USA LLC',
        title: 'Langge Valve USA LLC | Industrial Valves & Flow Control Solutions',
        description: 'Leading supplier of industrial valves for critical applications. API, ASME, and ISO compliant products.',
        images: [
            {
                url: '/og-image.jpg',
                width: 1200,
                height: 630,
                alt: 'Langge Valve USA LLC',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Langge Valve USA LLC | Industrial Valves',
        description: 'Leading supplier of industrial valves for critical applications',
    },
    robots: {
        index: true,
        follow: true,
    },
}

// JSON-LD Structured Data
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Langge Valve USA LLC',
    description: 'Industrial valve supplier for oil & gas, chemical, power, and water industries',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://langgevalve.com',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://langgevalve.com'}/logo.png`,
    contactPoint: {
        '@type': 'ContactPoint',
        telephone: process.env.NEXT_PUBLIC_CONTACT_PHONE || '+1-555-123-4567',
        contactType: 'sales',
        email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@langgevalve.com',
    },
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Houston',
        addressRegion: 'TX',
        addressCountry: 'US',
        streetAddress: '[STREET ADDRESS - UPDATE IN ENV]',
    },
    sameAs: [
        // Social media links can be added here
    ],
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body className={inter.className}>
                <Header />
                <main className="min-h-screen">{children}</main>
                <Footer />
            </body>
        </html>
    )
}
