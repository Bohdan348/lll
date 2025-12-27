import React from 'react'
import projects from '@/data/projects.json'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const metadata = {
    title: 'Project Case Studies',
    description: 'Successful valve supply projects across oil & gas, refining, chemical, and industrial applications',
}

export default function ProjectsPage() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="bg-gradient-blue text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Project Case Studies</h1>
                    <p className="text-xl text-blue-100 max-w-2xl">
                        Proven track record of successful valve supply projects across diverse industries
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <Card key={project.title} padding="lg" hover>
                            <div className="mb-4">
                                <Badge variant="blue">{project.year}</Badge>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h2>
                            <p className="text-gray-600 mb-4">{project.client} • {project.location}</p>

                            <div className="space-y-4 text-sm">
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Scope</h3>
                                    <p className="text-gray-600">{project.scope}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Products Supplied</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.products.map((product) => (
                                            <Badge key={product} variant="gray">{product}</Badge>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Challenge</h3>
                                    <p className="text-gray-600">{project.challenge}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Solution</h3>
                                    <p className="text-gray-600">{project.solution}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">Results</h3>
                                    <ul className="space-y-1">
                                        {project.results.map((result, idx) => (
                                            <li key={idx} className="text-gray-600 flex items-start gap-2">
                                                <span className="text-green-600 mt-0.5">✓</span>
                                                {result}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    )
}
