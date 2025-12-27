import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'

export default async function Header() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-100">
            <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
                <div className="flex lg:flex-1">
                    <Link href="/" className="-m-1.5 p-1.5 flex items-center gap-2">
                        <span className="text-2xl font-serif font-bold text-rose-600">JL</span>
                        <span className="text-xl font-bold tracking-tight text-stone-800">Wedding</span>
                    </Link>
                </div>
                <div className="hidden lg:flex lg:gap-x-10">
                    <Link href="/templates" className="text-lg font-semibold leading-6 text-stone-700 hover:text-rose-600 transition-colors">
                        Kho giao diện
                    </Link>
                    <Link href="/#pricing" className="text-lg font-semibold leading-6 text-stone-700 hover:text-rose-600 transition-colors">
                        Bảng giá
                    </Link>
                    <Link href="/about" className="text-lg font-semibold leading-6 text-stone-700 hover:text-rose-600 transition-colors">
                        Về chúng tôi
                    </Link>
                </div>
                <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                    {user ? (
                        <Link href="/dashboard" className="rounded-full bg-rose-600 px-6 py-3 text-lg font-semibold text-white shadow-sm hover:bg-rose-500 transition-all">
                            Dashboard <span aria-hidden="true">&rarr;</span>
                        </Link>
                    ) : (
                        <Link href="/login" className="text-lg font-semibold leading-6 text-stone-800 hover:text-rose-600 transition-all flex items-center gap-1">
                            Đăng nhập <span aria-hidden="true">&rarr;</span>
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    )
}
