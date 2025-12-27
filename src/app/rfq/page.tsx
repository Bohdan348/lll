'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Select } from '@/components/ui/Select'
import { Card } from '@/components/ui/Card'

const valveTypes = [
    { value: '', label: 'Select Valve Type' },
    { value: 'Gate Valve', label: 'Gate Valve' },
    { value: 'Ball Valve', label: 'Ball Valve' },
    { value: 'Butterfly Valve', label: 'Butterfly Valve' },
    { value: 'Check Valve', label: 'Check Valve' },
    { value: 'Globe Valve', label: 'Globe Valve' },
    { value: 'Plug Valve', label: 'Plug Valve' },
    { value: 'Control Valve', label: 'Control Valve' },
    { value: 'Other', label: 'Other' },
]

const pressureClasses = [
    { value: '', label: 'Select Pressure Class' },
    { value: 'Class 150', label: 'Class 150' },
    { value: 'Class 300', label: 'Class 300' },
    { value: 'Class 600', label: 'Class 600' },
    { value: 'Class 900', label: 'Class 900' },
    { value: 'Class 1500', label: 'Class 1500' },
    { value: 'Class 2500', label: 'Class 2500' },
    { value: 'Other/TBD', label: 'Other/TBD' },
]

const materials = [
    { value: '', label: 'Select Material' },
    { value: 'Carbon Steel (WCB)', label: 'Carbon Steel (WCB)' },
    { value: '316 Stainless Steel', label: '316 Stainless Steel' },
    { value: 'Duplex Stainless Steel', label: 'Duplex Stainless Steel' },
    { value: 'Super Duplex', label: 'Super Duplex' },
    { value: 'Alloy 20', label: 'Alloy 20' },
    { value: 'Hastelloy', label: 'Hastelloy' },
    { value: 'Monel', label: 'Monel' },
    { value: 'Other', label: 'Other' },
]

const endConnections = [
    { value: '', label: 'Select End Connection' },
    { value: 'Flanged RF', label: 'Flanged RF' },
    { value: 'Flanged RTJ', label: 'Flanged RTJ' },
    { value: 'Butt Weld', label: 'Butt Weld' },
    { value: 'Socket Weld', label: 'Socket Weld' },
    { value: 'Threaded (NPT)', label: 'Threaded (NPT)' },
    { value: 'Wafer', label: 'Wafer' },
    { value: 'Lug', label: 'Lug' },
    { value: 'Other', label: 'Other' },
]

const timelines = [
    { value: '', label: 'Select Timeline' },
    { value: 'ASAP', label: 'ASAP' },
    { value: '2-4 weeks', label: '2-4 weeks' },
    { value: '1-2 months', label: '1-2 months' },
    { value: '2-3 months', label: '2-3 months' },
    { value: '3+ months', label: '3+ months' },
    { value: 'Flexible', label: 'Flexible' },
]

export default function RFQPage() {
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        valveType: '',
        size: '',
        pressureClass: '',
        material: '',
        endConnection: '',
        quantity: '',
        timeline: '',
        application: '',
        requiredDocs: '',
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        message: '',
        website: '', // Honeypot
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setError('')

        try {
            const response = await fetch('/api/rfq', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            if (!response.ok) {
                throw new Error('Failed to submit RFQ')
            }

            setSubmitSuccess(true)
        } catch (err) {
            setError('Failed to submit RFQ. Please try again or contact us directly.')
        } finally {
            setIsSubmitting(false)
        }
    }

    if (submitSuccess) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12">
                <Card padding="lg" className="max-w-2xl mx-4">
                    <div className="text-center">
                        <div className="text-6xl mb-4">✅</div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Thank You!</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Your RFQ has been submitted successfully. Our team will review your requirements and respond within 24 hours.
                        </p>
                        <Button href="/" variant="primary">
                            Return to Home
                        </Button>
                    </div>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-gradient-blue text-white py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Request For Quotation</h1>
                    <p className="text-xl text-blue-100">
                        Tell us about your valve requirements and we'll provide a detailed quote
                    </p>
                </div>
            </div>

            {/* Form */}
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <form onSubmit={handleSubmit}>
                    <Card padding="lg" className="mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Valve Specifications</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Select
                                name="valveType"
                                label="Valve Type"
                                options={valveTypes}
                                value={formData.valveType}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                name="size"
                                label="Size"
                                placeholder='e.g., 4", 6", 12"'
                                value={formData.size}
                                onChange={handleChange}
                                required
                            />
                            <Select
                                name="pressureClass"
                                label="Pressure Class"
                                options={pressureClasses}
                                value={formData.pressureClass}
                                onChange={handleChange}
                                required
                            />
                            <Select
                                name="material"
                                label="Material"
                                options={materials}
                                value={formData.material}
                                onChange={handleChange}
                                required
                            />
                            <Select
                                name="endConnection"
                                label="End Connection"
                                options={endConnections}
                                value={formData.endConnection}
                                onChange={handleChange}
                                required
                                className="md:col-span-2"
                            />
                        </div>
                    </Card>

                    <Card padding="lg" className="mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Project Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                name="quantity"
                                label="Quantity"
                                type="number"
                                min="1"
                                placeholder="Number of valves needed"
                                value={formData.quantity}
                                onChange={handleChange}
                                required
                            />
                            <Select
                                name="timeline"
                                label="Required Timeline"
                                options={timelines}
                                value={formData.timeline}
                                onChange={handleChange}
                                required
                            />
                            <div className="md:col-span-2">
                                <Textarea
                                    name="application"
                                    label="Application Description"
                                    placeholder="Describe the service conditions, fluid, temperature, pressure, etc."
                                    value={formData.application}
                                    onChange={handleChange}
                                    required
                                    rows={4}
                                />
                            </div>
                            <div className="md:col-span-2">
                                <Textarea
                                    name="requiredDocs"
                                    label="Required Documentation (Optional)"
                                    placeholder="List any specific certifications or documentation needed (e.g., MTRs, API certs, NACE compliance)"
                                    value={formData.requiredDocs}
                                    onChange={handleChange}
                                    rows={3}
                                />
                            </div>
                        </div>
                    </Card>

                    <Card padding="lg" className="mb-8">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                name="companyName"
                                label="Company Name"
                                placeholder="Your company"
                                value={formData.companyName}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                name="contactName"
                                label="Contact Name"
                                placeholder="Your name"
                                value={formData.contactName}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                name="email"
                                label="Email"
                                type="email"
                                placeholder="your@email.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                name="phone"
                                label="Phone (Optional)"
                                type="tel"
                                placeholder="+1 (555) 123-4567"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            <div className="md:col-span-2">
                                <Textarea
                                    name="message"
                                    label="Additional Notes (Optional)"
                                    placeholder="Any additional information or special requirements"
                                    value={formData.message}
                                    onChange={handleChange}
                                    rows={3}
                                />
                            </div>

                            {/* Honeypot field - hidden from users */}
                            <input
                                type="text"
                                name="website"
                                value={formData.website}
                                onChange={handleChange}
                                style={{ position: 'absolute', left: '-9999px' }}
                                tabIndex={-1}
                                autoComplete="off"
                            />
                        </div>
                    </Card>

                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <p className="text-red-600">{error}</p>
                        </div>
                    )}

                    <div className="flex justify-end">
                        <Button type="submit" variant="accent" size="lg" disabled={isSubmitting}>
                            {isSubmitting ? 'Submitting...' : 'Submit RFQ'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
