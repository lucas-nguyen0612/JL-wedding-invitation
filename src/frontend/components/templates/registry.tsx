import dynamic from 'next/dynamic'
import { ComponentType } from 'react'

// Define the props type (simplified)
export type TemplateProps = {
    data: any
}

// Map template codes (or paths) to components
const templates: Record<string, ComponentType<TemplateProps>> = {
    'template-03': dynamic(() => import('@/frontend/components/templates/template-03')),
    // Add more templates here
}

export function getTemplateComponent(path: string): ComponentType<TemplateProps> | null {
    return templates[path] || null
}
