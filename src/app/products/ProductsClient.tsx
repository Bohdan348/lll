'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import products from '@/data/products.json';
import { ProductCard } from '@/components/products/ProductCard';
import { ProductFilters } from '@/components/products/ProductFilters';

export default function ProductsClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category') || '';

  const [selectedCategory, setSelectedCategory] = useState(categoryParam);

  // чтобы состояние обновлялось, если меняется URL ?category=
  useEffect(() => {
    setSelectedCategory(categoryParam);
  }, [categoryParam]);


    // Get unique categories
    const categories = useMemo(() => {
        const cats = new Set(products.map((p) => p.category))
        return Array.from(cats).sort()
    }, [])

    const pressureClasses = ['Class 150', 'Class 300', 'Class 600', 'Class 900', 'Class 1500', 'Class 2500']
    const materials = ['Carbon Steel', 'Stainless Steel', 'Duplex', 'Super Duplex']

    // Filter products
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            if (selectedCategory && product.category !== selectedCategory) {
                return false
            }
            return true
        })
    }, [selectedCategory])

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-blue text-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Product Catalog</h1>
                    <p className="text-xl text-blue-100 max-w-2xl">
                        Comprehensive range of industrial valves for every application
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <aside className="lg:w-64 flex-shrink-0">
                        <ProductFilters
                            options={{ categories, pressureClasses, materials }}
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                        />
                    </aside>

                    {/* Products Grid */}
                    <div className="flex-1">
                        <div className="mb-6">
                            <p className="text-gray-600">
                                Showing <strong>{filteredProducts.length}</strong> products
                                {selectedCategory && <> in <strong>{selectedCategory}</strong></>}
                            </p>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-12">
                                <p className="text-gray-600 text-lg">No products found matching your criteria.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
