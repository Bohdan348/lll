import React from 'react'

const steps = [
    {
        number: '01',
        title: 'Inquiry & Requirements',
        description: 'Share your valve requirements through our RFQ form or contact our team directly',
    },
    {
        number: '02',
        title: 'Quote & Proposal',
        description: 'Receive detailed quotation with specifications, delivery timeline, and documentation',
    },
    {
        number: '03',
        title: 'Order & Manufacturing',
        description: 'Production scheduling, quality control, and third-party inspection coordination',
    },
    {
        number: '04',
        title: 'Delivery & Documentation',
        description: 'Timely delivery with complete documentation package and certifications',
    },
    {
        number: '05',
        title: 'After-Sales Support',
        description: 'Ongoing technical support and service for the life of your equipment',
    },
]

export function ProcessSteps() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        How We Work
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        A streamlined process from inquiry to delivery and beyond
                    </p>
                </div>

                <div className="relative">
                    {/* Connection Line */}
                    <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2"></div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
                        {steps.map((step, index) => (
                            <div key={step.number} className="relative">
                                {/* Step Number Circle */}
                                <div className="flex flex-col items-center mb-4">
                                    <div className="w-20 h-20 rounded-full bg-gradient-blue text-white flex items-center justify-center text-2xl font-bold shadow-lg mb-4 relative z-10">
                                        {step.number}
                                    </div>
                                    <div className="h-full w-0.5 bg-gray-200 absolute top-20 lg:hidden"></div>
                                </div>

                                {/* Content */}
                                <div className="text-center lg:text-center">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                                    <p className="text-gray-600 text-sm">{step.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
