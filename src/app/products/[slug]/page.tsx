import React from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import products from '@/data/products.json'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

interface ProductPageProps {
    params: {
        slug: string
    }
}

export async function generateStaticParams() {
    return products.map((product) => ({
        slug: product.slug,
    }))
}

export default function ProductPage({ params }: ProductPageProps) {
    const product = products.find((p) => p.slug === params.slug)

    if (!product) {
        notFound()
    }

    // Get related products from same category
    const relatedProducts = products
        .filter((p) => p.category === product.category && p.id !== product.id)
        .slice(0, 3)

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Breadcrumb */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Link href="/" className="hover:text-blue-700">Home</Link>
                        <span>/</span>
                        <Link href="/products" className="hover:text-blue-700">Products</Link>
                        <span>/</span>
                        <span className="text-gray-900">{product.name}</span>
                    </div>
                </div>
            </div>

            {/* Product Detail */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
                    {/* Image */}
                    <div>
                        <div className="aspect-square bg-gradient-blue rounded-2xl flex items-center justify-center text-white text-9xl shadow-xl">
                            ⚙️
                        </div>
                    </div>

                    {/* Product Info */}
                    <div>
                        <Badge variant="blue" className="mb-4">{product.category}</Badge>
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.name}</h1>
                        <p className="text-xl text-gray-600 mb-6">{product.description}</p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Button href="/rfq" variant="accent" size="lg">
                                Request Quote
                            </Button>
                            <Button href="/contact" variant="secondary" size="lg">
                                Contact Sales
                            </Button>
                        </div>

                        {/* Specifications */}
                        <Card padding="lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Technical Specifications</h3>
                            <div className="space-y-3">
                                {Object.entries(product.specifications).map(([key, value]) => (
                                    <div key={key} className="flex items-start gap-4 border-b border-gray-100 pb-3 last:border-0">
                                        <span className="font-medium text-gray-700 min-w-[140px] capitalize">
                                            {key.replace(/([A-Z])/g, ' $1').trim()}:
                                        </span>
                                        <span className="text-gray-600">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Features */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Features</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {product.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3 bg-white rounded-lg p-4 border border-gray-200">
                                <span className="text-blue-700 text-xl mt-0.5">✓</span>
                                <span className="text-gray-700">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Applications */}
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Typical Applications</h2>
                    <div className="flex flex-wrap gap-3">
                        {product.applications.map((app) => (
                            <Badge key={app} variant="gray" className="text-base px-4 py-2">
                                {app}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {relatedProducts.map((relProd) => (
                                <Link key={relProd.id} href={`/products/${relProd.slug}`}>
                                    <Card hover padding="lg">
                                        <Badge variant="blue" className="mb-3">{relProd.category}</Badge>
                                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                                            {relProd.name}
                                        </h3>
                                        <p className="text-gray-600 text-sm line-clamp-2">{relProd.shortDescription}</p>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
