'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function createOrder(formData: FormData) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    const templateId = formData.get('templateId') as string

    // Get template price
    const { data: template } = await supabase.from('templates').select('price').eq('id', templateId).single()

    if (!template) {
        throw new Error('Template not found')
    }

    // Create Order
    const { data: order, error } = await supabase.from('orders').insert({
        user_id: user.id,
        template_id: templateId,
        status: 'pending',
        total_amount: template.price,
        payment_method: 'bank_transfer', // Default for now
    }).select().single()

    if (error) {
        console.error('Order creation error:', error)
        // In a real app, we should return an error state, but for now throwing
        throw new Error('Failed to create order')
    }

    redirect(`/checkout/success?orderId=${order.id}`)
}
