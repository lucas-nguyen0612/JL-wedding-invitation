import Link from 'next/link'

export default function Footer() {
    return (
        <footer className="bg-stone-900 border-t border-stone-800" aria-labelledby="footer-heading">
            <h2 id="footer-heading" className="sr-only">
                Footer
            </h2>
            <div className="mx-auto max-w-7xl px-6 pb-12 pt-16 sm:pt-24 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-8">
                        <div>
                            <span className="text-3xl font-serif font-bold bg-gradient-to-r from-rose-400 to-rose-200 bg-clip-text text-transparent">JL Wedding</span>
                            <p className="mt-4 text-sm leading-6 text-stone-400">
                                Chúng tôi giúp hàng ngàn cặp đôi kiến tạo website đám cưới mang đậm dấu ấn cá nhân. Mời cưới thông minh, tinh tế và lưu giữ trọn đời những khoảnh khắc hạnh phúc.
                            </p>
                        </div>
                        <div className="flex space-x-6 text-stone-400">
                            {/* Placeholder for social icons */}
                            <a href="#" className="hover:text-rose-400">Facebook</a>
                            <a href="#" className="hover:text-rose-400">Zalo</a>
                            <a href="#" className="hover:text-rose-400">Instagram</a>
                        </div>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-widest">Khám phá</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <Link href="/" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Trang chủ</Link>
                                    </li>
                                    <li>
                                        <Link href="/templates" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Kho giao diện</Link>
                                    </li>
                                    <li>
                                        <Link href="/#pricing" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Bảng giá</Link>
                                    </li>
                                    <li>
                                        <a href="#" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Mẫu thiệp demo</a>
                                    </li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-widest">Hỗ trợ</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li>
                                        <a href="#" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Hướng dẫn tạo thiệp</a>
                                    </li>
                                    <li>
                                        <a href="#" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Câu hỏi thường gặp</a>
                                    </li>
                                    <li>
                                        <a href="#" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Điều khoản dịch vụ</a>
                                    </li>
                                    <li>
                                        <a href="#" className="text-sm leading-6 text-stone-400 hover:text-rose-400 transition-colors">Chính sách bảo mật</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="md:grid md:grid-cols-1 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-widest">Liên hệ</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li className="flex items-start gap-x-3 text-sm leading-6 text-stone-400">
                                        <span className="text-rose-400">📍</span>
                                        <span>Tòa nhà JL, 123 Đường Cưới, Hà Nội</span>
                                    </li>
                                    <li className="flex items-center gap-x-3 text-sm leading-6 text-stone-400">
                                        <span className="text-rose-400">📞</span>
                                        <a href="tel:0123456789" className="hover:text-rose-400">0123 456 789</a>
                                    </li>
                                    <li className="flex items-center gap-x-3 text-sm leading-6 text-stone-400">
                                        <span className="text-rose-400">✉️</span>
                                        <a href="mailto:contact@jlwedding.vn" className="hover:text-rose-400">contact@jlwedding.vn</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center bg-stone-900">
                    <p className="text-xs leading-5 text-stone-500">
                        &copy; {new Date().getFullYear()} JL Wedding Platform. Được xây dựng với đam mê tại Việt Nam.
                    </p>
                    <div className="mt-4 md:mt-0 flex items-center space-x-2 text-xs text-stone-500">
                        <span>An toàn & Bảo mật tuyệt đối</span>
                        <span className="text-rose-600">❤️</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
