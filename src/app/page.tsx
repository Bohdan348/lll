import React from 'react'
import { Hero } from '@/components/home/Hero'
import { ProductCategories } from '@/components/home/ProductCategories'
import { IndustriesServed } from '@/components/home/IndustriesServed'
import { QualityOverview } from '@/components/home/QualityOverview'
import { ProcessSteps } from '@/components/home/ProcessSteps'
import { Button } from '@/components/ui/Button'

export default function HomePage() {
    return (
        <>
            <Hero />
            <ProductCategories />
            <IndustriesServed />
            <QualityOverview />
            <ProcessSteps />

            {/* Final CTA Section */}
            <section className="py-16 md:py-24 bg-gradient-blue text-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Request a quote today and experience the Langge Valve difference
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button href="/rfq" variant="secondary" size="lg">
                            Request Quote
                        </Button>
                        <Button href="/contact" variant="accent" size="lg">
                            Contact Us
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}
