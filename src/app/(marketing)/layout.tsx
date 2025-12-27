import Header from '@/frontend/components/layout/Header'
import Footer from '@/frontend/components/layout/Footer'

export default function MarketingLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
        </>
    )
}
