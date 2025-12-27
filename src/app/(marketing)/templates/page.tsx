import { getActiveTemplates } from '@/backend/services/templateService'
import Link from 'next/link'
import Image from 'next/image'

export default async function TemplatesPage() {
    const templates = await getActiveTemplates()

    return (
        <div className="min-h-screen py-24 sm:py-32" style={{ backgroundColor: '#fef7f2' }}>
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-rose-600 uppercase tracking-widest">Kho Giao Diện</h2>
                    <p className="mt-2 text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-5xl">
                        Chọn Mẫu Thiết Kế Của Bạn
                    </p>
                    <p className="mt-4 text-lg leading-8 text-gray-600">
                        Khám phá bộ sưu tập đa dạng các phong cách từ cổ điển đến hiện đại.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {templates?.map((template) => (
                        <article key={template.id} className="group relative flex flex-col items-start bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
                            <div className="relative w-full aspect-[4/5] overflow-hidden">
                                <img
                                    src={template.thumbnail_url || 'https://placehold.co/600x800'}
                                    alt={template.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors" />
                                {template.price > 200000 && (
                                    <span className="absolute top-4 right-4 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                                        Hot
                                    </span>
                                )}
                            </div>
                            <div className="p-8 w-full">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-rose-600 transition-colors">
                                        {template.name}
                                    </h3>
                                    <span className="text-rose-600 font-bold">
                                        {template.price === 0 ? 'Miễn phí' : `${template.price.toLocaleString('vi-VN')}đ`}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600 line-clamp-2 mb-6">
                                    {template.description || 'Giao diện tinh tế, lãng mạn cho ngày trọng đại.'}
                                </p>
                                <Link
                                    href={`/templates/${template.id}`}
                                    className="block w-full text-center bg-rose-50 text-rose-600 font-bold py-3 rounded-xl hover:bg-rose-600 hover:text-white transition-all"
                                >
                                    Xem chi tiết
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Link href="/" className="text-sm font-semibold leading-6 text-gray-900 hover:text-rose-600">
                        <span aria-hidden="true">←</span> Quay lại trang chủ
                    </Link>
                </div>
            </div>
        </div>
    )
}
