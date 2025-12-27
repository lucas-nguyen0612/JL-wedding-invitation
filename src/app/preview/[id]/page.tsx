import { createClient } from '@/lib/supabase/server'
import { getTemplateComponent } from '@/frontend/components/templates/registry'
import { notFound } from 'next/navigation'

export default async function PreviewPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()
    const { data: template } = await supabase.from('templates').select('*').eq('id', id).single()

    if (!template) {
        notFound()
    }

    const TemplateComponent = getTemplateComponent(template.component_path || '')

    if (!TemplateComponent) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-xl text-gray-500">Template component not found for path: {template.component_path}</p>
            </div>
        )
    }

    // Pass empty data so the component uses its defaults (or we could construct mock data here)
    return <TemplateComponent data={{}} />
}
