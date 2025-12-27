import Link from 'next/link'
import { CheckCircle } from 'lucide-react'

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ orderId: string }> }) {
    const { orderId } = await searchParams

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 py-12 sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100">
                        <CheckCircle className="h-6 w-6 text-green-600" aria-hidden="true" />
                    </div>
                    <div className="mt-6">
                        <h2 className="text-3xl font-extrabold text-gray-900">Order Placed!</h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Thank you for your purchase. Your order ID is <span className="font-mono font-medium text-gray-900">{orderId}</span>.
                        </p>
                    </div>

                    <div className="mt-6">
                        <p className="text-base text-gray-700">
                            We have received your order. Please wait for an administrator to approve your request.
                            Once approved, you will be able to set up your wedding website.
                        </p>
                    </div>

                    <div className="mt-6 space-y-4">
                        <Link
                            href="/"
                            className="flex w-full justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Return to Home
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
