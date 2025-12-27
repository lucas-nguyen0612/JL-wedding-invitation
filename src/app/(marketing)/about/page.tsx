import Link from 'next/link'
import Image from 'next/image'

export default function AboutPage() {
    return (
        <div style={{ backgroundColor: '#fef7f2' }}>
            {/* Hero Section */}
            <div className="relative py-24 sm:py-32 overflow-hidden" style={{ backgroundColor: '#fef7f2' }}>
                <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-base font-semibold leading-7 text-rose-600 uppercase tracking-widest">Về chúng tôi</h2>
                        <p className="mt-2 text-4xl font-serif font-bold tracking-tight text-gray-900 sm:text-6xl">
                            JL Wedding: Kiến Tạo Hạnh Phúc Trong Kỷ Nguyên Số
                        </p>
                        <p className="mt-6 text-lg leading-8 text-gray-600 font-medium">
                            Chúng tôi tin rằng mỗi chuyện tình đều là duy nhất và xứng đáng được sẻ chia theo cách tuyệt vời nhất. JL Wedding ra đời để giúp các cặp đôi biến lời mời cưới thành một trải nghiệm nghệ thuật số đầy cảm xúc.
                        </p>
                    </div>
                </div>
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-10">
                    <span className="text-[400px] font-serif text-rose-300">JL</span>
                </div>
            </div>

            {/* Story Section */}
            <div className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:gap-x-16 items-center">
                        <div>
                            <h3 className="text-3xl font-serif font-bold text-gray-900">Sứ mệnh của chúng tôi</h3>
                            <p className="mt-6 text-base leading-7 text-gray-600">
                                Trong thời đại công nghệ, việc gửi đi một lời mời không chỉ là thông báo, mà là cách bạn kể câu chuyện tình yêu của mình. Sứ mệnh của JL Wedding là mang đến giải pháp **Thiệp cưới Online** hiện đại, giúp tiết kiệm thời gian, chi phí in ấn mà vẫn giữ trọn sự trân trọng và sang trọng cần có.
                            </p>
                            <div className="mt-10 space-y-8">
                                <div className="flex gap-x-4">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white shadow-md">
                                        ✨
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">Thiết kế tinh tế</h4>
                                        <p className="mt-2 text-gray-600">Mỗi mẫu template được chăm chút từng điểm ảnh để đảm bảo hiển thị hoàn hảo trên mọi thiết bị.</p>
                                    </div>
                                </div>
                                <div className="flex gap-x-4">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-white shadow-md">
                                        🌱
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">Thân thiện môi trường</h4>
                                        <p className="mt-2 text-gray-600">Giảm thiểu rác thải giấy, chung tay bảo vệ môi trường trong ngày trọng đại nhất của đời người.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <img
                                src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800"
                                alt="Wedding planning"
                                className="rounded-3xl shadow-2xl object-cover aspect-[4/3]"
                            />
                            <div className="absolute -bottom-6 -left-6 bg-rose-600 p-8 rounded-2xl shadow-xl hidden md:block">
                                <p className="text-white font-serif italic text-xl">"Love is in the digital air."</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="py-24 sm:py-32" style={{ backgroundColor: '#fef7f2' }}>
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">Giá trị cốt lõi</h2>
                        <p className="mt-4 text-lg text-gray-600">Chúng tôi không chỉ bán website, chúng tôi cung cấp giải pháp cho hạnh phúc.</p>
                    </div>
                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                        <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="text-rose-600 text-3xl mb-4">🤝</div>
                            <h4 className="text-xl font-bold text-gray-900">Tận tâm</h4>
                            <p className="mt-4 text-gray-600 text-sm leading-6">Luôn lắng nghe và hỗ trợ các cặp đôi từ khâu chọn mẫu đến khi sở hữu website ưng ý nhất.</p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border-2 border-rose-100">
                            <div className="text-rose-600 text-3xl mb-4">💡</div>
                            <h4 className="text-xl font-bold text-gray-900">Sáng tạo</h4>
                            <p className="mt-4 text-gray-600 text-sm leading-6">Không ngừng cập nhật xu hướng thiết kế và tính năng mới như RSVP thông minh, bản đồ tích hợp và code QR.</p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="text-rose-600 text-3xl mb-4">💎</div>
                            <h4 className="text-xl font-bold text-gray-900">Chất lượng</h4>
                            <p className="mt-4 text-gray-600 text-sm leading-6">Cam kết dịch vụ ổn định, bảo mật thông tin và tốc độ truy cập nhanh chóng toàn cầu.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer CTA */}
            <div className="bg-rose-600 py-16">
                <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
                    <h2 className="text-3xl font-serif font-bold text-white sm:text-4xl">
                        Sẵn sàng để bắt đầu câu chuyện của bạn?
                    </h2>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <Link
                            href="/templates"
                            className="rounded-full bg-white px-10 py-4 text-lg font-bold text-rose-600 shadow-xl hover:bg-stone-50 transition-all"
                        >
                            Xem Kho Giao Diện Ngay
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
