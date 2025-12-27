import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Check, CreditCard, ShieldCheck } from 'lucide-react'
import { createOrder } from '@/backend/actions/checkoutActions'

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ templateId: string }> }) {
    const { templateId } = await searchParams
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect(`/login?next=/checkout?templateId=${templateId}`)
    }

    if (!templateId) {
        redirect('/templates')
    }

    const { data: template } = await supabase.from('templates').select('*').eq('id', templateId).single()

    if (!template) {
        return (
            <div className="flex min-h-screen items-center justify-center" style={{ backgroundColor: '#fef7f2' }}>
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900">Template not found</h1>
                    <p className="mt-2 text-gray-600">The template you are looking for does not exist.</p>
                    <Link href="/templates" className="mt-4 inline-block font-medium text-indigo-600 hover:text-indigo-500">
                        Go back to templates
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen py-12 sm:py-24" style={{ backgroundColor: '#fef7f2' }}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:max-w-none">
                    <h1 className="sr-only">Checkout</h1>

                    <div className="lg:grid lg:grid-cols-2 lg:gap-x-12 xl:gap-x-16">
                        {/* Order Summary */}
                        <div className="order-2 lg:order-1 lg:mt-0">
                            <div className="bg-white shadow-sm rounded-2xl border border-gray-100 overflow-hidden">
                                <div className="p-6 sm:p-8">
                                    <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>
                                    <div className="mt-6 flow-root">
                                        <ul className="-my-6 divide-y divide-gray-200">
                                            <li className="flex py-6">
                                                <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                                                    <img
                                                        src={template.thumbnail_url || 'https://placehold.co/200x200'}
                                                        alt={template.name}
                                                        className="h-full w-full object-cover object-center"
                                                    />
                                                </div>
                                                <div className="ml-4 flex flex-1 flex-col">
                                                    <div>
                                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                                            <h3>{template.name}</h3>
                                                            <p className="ml-4">{template.price === 0 ? 'Free' : `$${template.price}`}</p>
                                                        </div>
                                                        <p className="mt-1 text-sm text-gray-500">Wedding Invitation Template</p>
                                                    </div>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="mt-6 border-t border-gray-200 pt-6">
                                        <div className="flex items-center justify-between text-base font-medium text-gray-900">
                                            <p>Total</p>
                                            <p>{template.price === 0 ? 'Free' : `$${template.price}`}</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-gray-50 p-6 sm:p-8 border-t border-gray-100">
                                    <div className="flex items-center space-x-3 text-sm text-gray-600">
                                        <ShieldCheck className="h-5 w-5 text-green-500" />
                                        <span>Secure checkout</span>
                                    </div>
                                    <div className="mt-2 flex items-center space-x-3 text-sm text-gray-600">
                                        <Check className="h-5 w-5 text-green-500" />
                                        <span>Instant access</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Payment / Confirm Section */}
                        <div className="mt-10 lg:mt-0 order-1 lg:order-2">
                            <div className="bg-white shadow-xl rounded-2xl border border-gray-100 p-6 sm:p-8">
                                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Review & Purchase</h2>
                                <p className="mt-2 text-sm text-gray-500">
                                    Complete your purchase to get instant access to your wedding website.
                                </p>

                                <form action={createOrder} className="mt-8 space-y-6">
                                    <input type="hidden" name="templateId" value={template.id} />

                                    <div className="rounded-md bg-yellow-50 p-4 border border-yellow-100">
                                        <div className="flex">
                                            <div className="ml-3">
                                                <h3 className="text-sm font-medium text-yellow-800">Demo Mode</h3>
                                                <div className="mt-2 text-sm text-yellow-700">
                                                    <p>This is a demo. No payment will be processed. Your order will be created as "Pending".</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="flex w-full items-center justify-center rounded-xl border border-transparent bg-indigo-600 px-6 py-4 text-base font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200"
                                    >
                                        <CreditCard className="mr-2 h-5 w-5" />
                                        {template.price === 0 ? 'Order for Free' : `Place Order ($${template.price})`}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
