import { z } from 'zod'

// RFQ Form Validation Schema
export const rfqSchema = z.object({
    // Valve Specifications
    valveType: z.string().min(1, 'Valve type is required'),
    size: z.string().min(1, 'Size is required'),
    pressureClass: z.string().min(1, 'Pressure class is required'),
    material: z.string().min(1, 'Material is required'),
    endConnection: z.string().min(1, 'End connection is required'),

    // Project Details
    quantity: z.number().min(1, 'Quantity must be at least 1'),
    timeline: z.string().min(1, 'Timeline is required'),
    application: z.string().min(10, 'Please provide more details about the application'),
    requiredDocs: z.string().optional(),

    // Contact Information
    companyName: z.string().min(2, 'Company name is required'),
    contactName: z.string().min(2, 'Contact name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().optional(),
    message: z.string().optional(),

    // Honeypot (should remain empty)
    website: z.string().max(0, 'Bot detection triggered'),
})

export type RFQFormData = z.infer<typeof rfqSchema>

// Contact Form Validation Schema
export const contactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().optional(),
    subject: z.string().min(3, 'Subject is required'),
    message: z.string().min(10, 'Message must be at least 10 characters'),

    // Honeypot
    website: z.string().max(0, 'Bot detection triggered'),
})

export type ContactFormData = z.infer<typeof contactSchema>
