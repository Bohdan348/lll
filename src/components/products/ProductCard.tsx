import React from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

interface Product {
    id: string
    name: string
    slug: string
    category: string
    shortDescription: string
    specifications: {
        pressureClass: string
        sizeRange: string
        material: string
    }
    image: string
}

interface ProductCardProps {
    product: Product
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Link href={`/products/${product.slug}`}>
            <Card hover padding="none" className="h-full">
                {/* Image Placeholder */}
                <div className="aspect-video bg-gradient-blue flex items-center justify-center text-white text-6xl">
                    ⚙️
                </div>

                <div className="p-6">
                    <div className="flex items-start justify-between gap-2 mb-3">
                        <Badge variant="blue">{product.category}</Badge>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                        {product.name}
                    </h3>

                    <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                        {product.shortDescription}
                    </p>

                    <div className="space-y-2 text-sm text-gray-500 mb-4">
                        <div className="flex items-start gap-2">
                            <span className="font-medium text-gray-700 min-w-[80px]">Pressure:</span>
                            <span>{product.specifications.pressureClass}</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="font-medium text-gray-700 min-w-[80px]">Size:</span>
                            <span>{product.specifications.sizeRange}</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <span className="font-medium text-gray-700 min-w-[80px]">Material:</span>
                            <span className="line-clamp-1">{product.specifications.material}</span>
                        </div>
                    </div>

                    <div className="text-blue-700 font-medium inline-flex items-center gap-2 mt-4">
                        View Details →
                    </div>
                </div>
            </Card>
        </Link>
    )
}
