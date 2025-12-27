'use client'

import React, { useState, useEffect } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'

interface RFQSubmission {
    id: string
    createdAt: string
    valveType: string
    size: string
    pressureClass: string
    material: string
    quantity: number
    companyName: string
    contactName: string
    email: string
    phone?: string
    application: string
    status: string
}

export default function AdminPage() {
    const [password, setPassword] = useState('')
    const [isAuthenticated, setIsAuthenticated] = useState(false)
    const [submissions, setSubmissions] = useState<RFQSubmission[]>([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        try {
            const response = await fetch('/api/admin', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password }),
            })

            if (response.ok) {
                setIsAuthenticated(true)
                fetchSubmissions()
            } else {
                setError('Invalid password')
            }
        } catch (err) {
            setError('Authentication failed')
        }
    }

    const fetchSubmissions = async () => {
        setIsLoading(true)
        try {
            const response = await fetch('/api/admin?action=getSubmissions', {
                headers: { 'Authorization': `Bearer ${password}` },
            })

            if (response.ok) {
                const data = await response.json()
                setSubmissions(data.submissions)
            }
        } catch (err) {
            console.error('Failed to fetch submissions')
        } finally {
            setIsLoading(false)
        }
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
                <Card padding="lg" className="max-w-md w-full mx-4">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Admin Login</h2>
                    <form onSubmit={handleLogin}>
                        <div className="mb-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                required
                            />
                        </div>
                        {error && (
                            <div className="mb-4 text-sm text-red-600">{error}</div>
                        )}
                        <Button type="submit" variant="primary" className="w-full">
                            Login
                        </Button>
                    </form>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-blue text-white py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                        <Button variant="secondary" onClick={() => setIsAuthenticated(false)}>
                            Logout
                        </Button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-6 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">
                        RFQ Submissions ({submissions.length})
                    </h2>
                    <Button variant="primary" onClick={fetchSubmissions}>
                        Refresh
                    </Button>
                </div>

                {isLoading ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600">Loading submissions...</p>
                    </div>
                ) : submissions.length === 0 ? (
                    <Card padding="lg">
                        <p className="text-gray-600 text-center">No submissions yet.</p>
                    </Card>
                ) : (
                    <div className="space-y-4">
                        {submissions.map((submission) => (
                            <Card key={submission.id} padding="lg">
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-1">
                                            {submission.companyName}
                                        </h3>
                                        <p className="text-gray-600">{submission.contactName} • {submission.email}</p>
                                        {submission.phone && (
                                            <p className="text-gray-600">{submission.phone}</p>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Badge variant={submission.status === 'new' ? 'red' : 'blue'}>
                                            {submission.status}
                                        </Badge>
                                        <span className="text-sm text-gray-500">
                                            {formatDate(submission.createdAt)}
                                        </span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                                    <div>
                                        <span className="font-medium text-gray-700">Valve Type:</span>
                                        <p className="text-gray-600">{submission.valveType}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-700">Size:</span>
                                        <p className="text-gray-600">{submission.size}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-700">Pressure:</span>
                                        <p className="text-gray-600">{submission.pressureClass}</p>
                                    </div>
                                    <div>
                                        <span className="font-medium text-gray-700">Quantity:</span>
                                        <p className="text-gray-600">{submission.quantity}</p>
                                    </div>
                                </div>

                                <div className="border-t border-gray-200 pt-4">
                                    <span className="font-medium text-gray-700 block mb-1">Application:</span>
                                    <p className="text-gray-600 text-sm">{submission.application}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
