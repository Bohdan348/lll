'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        website: '', // Honeypot
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setError('')

        try {
            // Honeypot check
            if (formData.website) {
                throw new Error('Invalid submission')
            }

            // In production, this would submit to an API endpoint
            await new Promise((resolve) => setTimeout(resolve, 1000))
            setSubmitSuccess(true)
        } catch (err) {
            setError('Failed to send message. Please try emailing us directly.')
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
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Message Sent!</h2>
                        <p className="text-lg text-gray-600 mb-6">
                            Thank you for contacting us. We'll respond to your inquiry within 24 hours.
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
            <div className="bg-gradient-blue text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
                    <p className="text-xl text-blue-100 max-w-2xl">
                        Get in touch with our team for inquiries, technical support, or quotes
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <Card padding="lg">
                            <div className="text-4xl mb-4">📍</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Location</h3>
                            <p className="text-gray-600">
                                {process.env.NEXT_PUBLIC_BUSINESS_ADDRESS || 'Houston, TX, United States'}
                            </p>
                        </Card>

                        <Card padding="lg">
                            <div className="text-4xl mb-4">📞</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Phone</h3>
                            <p className="text-gray-600">
                                {process.env.NEXT_PUBLIC_CONTACT_PHONE || '+1 (555) 123-4567'}
                            </p>
                        </Card>

                        <Card padding="lg">
                            <div className="text-4xl mb-4">📧</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Email</h3>
                            <p className="text-gray-600">
                                {process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'info@langgevalve.com'}
                            </p>
                        </Card>

                        <Card padding="lg">
                            <div className="text-4xl mb-4">🕐</div>
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Business Hours</h3>
                            <p className="text-gray-600">
                                Monday - Friday: 8:00 AM - 5:00 PM CST<br />
                                Saturday - Sunday: Closed<br />
                                <span className="text-sm mt-2 block">24/7 emergency support available</span>
                            </p>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <Card padding="lg">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        name="name"
                                        label="Name"
                                        placeholder="Your name"
                                        value={formData.name}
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
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <Input
                                        name="phone"
                                        label="Phone (Optional)"
                                        type="tel"
                                        placeholder="+1 (555) 123-4567"
                                        value={formData.phone}
                                        onChange={handleChange}
                                    />
                                    <Input
                                        name="subject"
                                        label="Subject"
                                        placeholder="How can we help?"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <Textarea
                                    name="message"
                                    label="Message"
                                    placeholder="Tell us about your requirements..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={6}
                                />

                                {/* Honeypot */}
                                <input
                                    type="text"
                                    name="website"
                                    value={formData.website}
                                    onChange={handleChange}
                                    style={{ position: 'absolute', left: '-9999px' }}
                                    tabIndex={-1}
                                    autoComplete="off"
                                />

                                {error && (
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                        <p className="text-red-600">{error}</p>
                                    </div>
                                )}

                                <Button type="submit" variant="accent" size="lg" disabled={isSubmitting} className="w-full">
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </Button>
                            </form>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}
