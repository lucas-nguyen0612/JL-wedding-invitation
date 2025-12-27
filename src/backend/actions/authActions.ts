'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { createClient as createAdminClient } from '@supabase/supabase-js'

export async function loginWithEmail(formData: FormData) {
    const email = formData.get('email') as string

    if (!email) {
        redirect('/login?error=Email is required')
    }

    const supabase = await createClient()
    const supabaseAdmin = createAdminClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
    )

    const DEV_PASSWORD = 'Temppassword123!'

    // 1. Ensure user exists or update password
    const { data: authUser, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email: email,
        email_confirm: true,
        password: DEV_PASSWORD
    })

    if (authError && authError.message.includes('already registered')) {
        // Find user and update password
        const { data: { users } } = await supabaseAdmin.auth.admin.listUsers()
        const foundUser = users.find(u => u.email === email)

        if (foundUser) {
            await supabaseAdmin.auth.admin.updateUserById(foundUser.id, {
                password: DEV_PASSWORD
            })

            // Ensure profile exists
            const { error: profileError } = await supabaseAdmin.from('profiles').insert({
                id: foundUser.id,
                email: email,
                role: 'customer'
            }).select().single()
        }
    } else if (authUser?.user) {
        // New user
        await supabaseAdmin.from('profiles').insert({
            id: authUser.user.id,
            email: email,
            role: 'customer'
        })
    }

    // 2. Sign In
    const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password: DEV_PASSWORD
    })

    if (signInError) {
        console.error('Sign in error:', signInError)
        redirect('/login?error=Could not sign in')
    }

    revalidatePath('/', 'layout')
    redirect('/')
}
