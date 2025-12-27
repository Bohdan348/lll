'use client'

import React, { useState } from 'react'
import { Badge } from '@/components/ui/Badge'

interface FilterOptions {
    categories: string[]
    pressureClasses: string[]
    materials: string[]
}

interface ProductFiltersProps {
    options: FilterOptions
    selectedCategory: string
    onCategoryChange: (category: string) => void
}

export function ProductFilters({ options, selectedCategory, onCategoryChange }: ProductFiltersProps) {
    return (
        <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Filter Products</h3>

            {/* Category Filter */}
            <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Category</h4>
                <div className="space-y-2">
                    <button
                        onClick={() => onCategoryChange('')}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === ''
                                ? 'bg-blue-100 text-blue-700 font-medium'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                    >
                        All Categories
                    </button>
                    {options.categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => onCategoryChange(category)}
                            className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === category
                                    ? 'bg-blue-100 text-blue-700 font-medium'
                                    : 'text-gray-700 hover:bg-gray-50'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                <p className="text-sm text-blue-900">
                    <strong>Need help?</strong> Contact our team for technical specifications and custom requirements.
                </p>
            </div>
        </div>
    )
}
