import React from 'react'
import { Button } from '@/components/ui/Button'

export function Hero() {
    return (
        <section className="relative bg-gradient-blue text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }}></div>
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
                <div className="max-w-4xl">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        <span className="text-sm font-medium">Trusted Valve Solutions Since Inception</span>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                        Quality Industrial Valves for
                        <span className="block text-blue-100 mt-2">
                            Critical Applications
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed max-w-2xl">
                        Comprehensive valve solutions for oil & gas, chemical, power generation, and industrial applications. API, ASME, and ISO compliant products.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button href="/products" variant="secondary" size="lg">
                            View Products
                        </Button>
                        <Button href="/rfq" variant="accent" size="lg">
                            Request Quote →
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/20">
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-1">500+</div>
                            <div className="text-blue-100 text-sm md:text-base">Projects Completed</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-1">50+</div>
                            <div className="text-blue-100 text-sm md:text-base">Industry Partners</div>
                        </div>
                        <div>
                            <div className="text-3xl md:text-4xl font-bold mb-1">24/7</div>
                            <div className="text-blue-100 text-sm md:text-base">Support Available</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative Wave */}
            <div className="absolute bottom-0 left-0 right-0">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white" />
                </svg>
            </div>
        </section>
    )
}
