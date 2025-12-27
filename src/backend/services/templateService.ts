import { createClient } from '@/lib/supabase/server'

export async function getActiveTemplates(limit?: number) {
    const supabase = await createClient()
    let query = supabase
        .from('templates')
        .select('*')
        .eq('is_active', true)

    if (limit) {
        query = query.limit(limit)
    }

    const { data, error } = await query
    if (error) throw error
    return data
}

export async function getTemplateByCode(code: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('templates')
        .select('*')
        .eq('code', code)
        .single()

    if (error) throw error
    return data
}
