import Link from 'next/link'
import Image from 'next/image'
import { getActiveTemplates } from '@/backend/services/templateService'

const features = [
  {
    title: 'RSVP Thông Minh',
    description: 'Khách mời xác nhận tham dự dễ dàng qua form trực tuyến. Hệ thống tự động thống kê giúp bạn quản lý danh sách hiệu quả.',
    icon: '💌',
  },
  {
    title: 'Hộp Mừng Cưới Kỹ Thuật Số',
    description: 'Tích hợp mã QR VietQR và thông tin tài khoản ngân hàng, giúp khách gửi lời chúc và tiền mừng một cách tế nhị.',
    icon: '💰',
  },
  {
    title: 'Sổ Lưu Bút Online',
    description: 'Nơi lưu giữ những lời chúc chân thành từ người thân và bạn bè, kèm theo hình ảnh kỷ niệm sống động.',
    icon: '📖',
  },
  {
    title: 'Bản Đồ & Chỉ Đường',
    description: 'Tích hợp Google Maps giúp khách mời tìm đến địa điểm tổ chức một cách thuận tiện nhất.',
    icon: '📍',
  },
  {
    title: 'Hiệu Ứng Sống Động',
    description: 'Nhạc nền tự động, hiệu ứng hoa rơi, tim bay tạo nên một không gian tiệc cưới lãng mạn trên website.',
    icon: '✨',
  },
  {
    title: 'Đếm Ngược Ngày Cưới',
    description: 'Đồng hồ đếm ngược tạo sự hào hứng cho khách mời và nhắc nhở về ngày trọng đại đang đến gần.',
    icon: '⏳',
  },
]

const tiers = [
  {
    name: 'Gói Cơ Bản',
    id: 'tier-basic',
    priceOriginal: '199.000đ',
    priceDiscount: '99.000đ',
    description: 'Hoàn hảo cho những buổi tiệc nhỏ ấm cúng.',
    features: ['Sử dụng trong 6 tháng', 'Giao diện mẫu cơ bản', 'Quản lý RSVP', 'Bản đồ chỉ đường', 'Hộp mừng cưới'],
    cta: 'Bắt đầu ngay',
    mostPopular: false,
  },
  {
    name: 'Gói Chuyên Nghiệp',
    id: 'tier-pro',
    priceOriginal: '399.000đ',
    priceDiscount: '199.000đ',
    description: 'Lựa chọn phổ biến nhất với đầy đủ tính năng cao cấp.',
    features: ['Sử dụng trong 2 năm', 'Bộ sưu tập mẫu cao cấp', 'Nhạc nền & Hiệu ứng', 'Sổ lưu bút online', 'Hỗ trợ thiết kế A-Z'],
    cta: 'Chọn gói Pro',
    mostPopular: true,
  },
  {
    name: 'Gói VIP (Vĩnh Viễn)',
    id: 'tier-vip',
    priceOriginal: '599.000đ',
    priceDiscount: '299.000đ',
    description: 'Đẳng cấp vượt trội với tên miền riêng và không quảng cáo.',
    features: ['Sử dụng Vĩnh Viễn', 'Tên miền riêng (.com/.vn)', 'Không hiển thị logo JL', 'Video Chibi/Animation', 'Ưu tiên hỗ trợ 24/7'],
    cta: 'Trải nghiệm VIP',
    mostPopular: false,
  },
]


async function TemplateSection() {
  const templates = await getActiveTemplates(6)

  if (!templates || templates.length === 0) return null

  return (
    <div className="py-24 sm:py-32" style={{ backgroundColor: '#fef7f2' }}>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-base font-semibold leading-7 text-rose-600 uppercase tracking-widest">Kho Giao Diện</h2>
          <p className="mt-2 text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
            Mẫu Thiệp Cưới Nổi Bật
          </p>
          <p className="mt-4 text-lg leading-8 text-gray-600">
            Khám phá những thiết kế tinh tế nhất cho ngày trọng đại của bạn.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {templates.map((template) => (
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

        <div className="mt-16 text-center">
          <Link
            href="/templates"
            className="text-lg font-semibold leading-6 text-rose-800 hover:text-rose-600"
          >
            Xem tất cả giao diện <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default async function Home() {
  return (
    <div style={{ backgroundColor: '#fef7f2' }}>
      {/* Hero Section */}
      <div className="relative overflow-hidden pt-16 pb-32">
        <div className="absolute inset-0 z-0">
          <Image
            src="/hero-bg.png"
            alt="Wedding background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/40 to-white" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56 text-center">
            <h1 className="text-4xl font-serif font-bold tracking-tight text-gray-900 sm:text-6xl">
              Độc Đáo, Sang Trọng và Tiết Kiệm
            </h1>
            <p className="mt-6 text-xl leading-8 text-gray-700 font-medium">
              Kiến tạo website đám cưới mang đậm dấu ấn cá nhân của bạn.
              Mời cưới thông minh - Lưu giữ trọn đời.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href="/templates"
                className="rounded-full bg-rose-600 px-8 py-3.5 text-lg font-semibold text-white shadow-lg hover:bg-rose-500 transition-all duration-300 transform hover:scale-105"
              >
                Tạo Thiệp Ngay
              </Link>
              <Link href="/templates" className="text-lg font-semibold leading-6 text-rose-800 hover:text-rose-600">
                Xem Mẫu Thiệp <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Urgency Badge */}
            <div className="mt-8 flex justify-center">
              <span className="inline-flex items-center rounded-full bg-rose-50 px-4 py-1.5 text-sm font-medium text-rose-700 ring-1 ring-inset ring-rose-600/20 animate-pulse">
                🔥 Ưu đãi giảm giá 50% - Chỉ còn từ 99k!
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-24 sm:py-32" style={{ backgroundColor: '#fef7f2' }}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-base font-semibold leading-7 text-rose-600 uppercase tracking-widest">Tính năng nổi bật</h2>
            <p className="mt-2 text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
              Mọi thứ bạn cần cho một đám cưới hiện đại
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                  <dt className="text-4xl mb-4">{feature.icon}</dt>
                  <dd className="flex flex-auto flex-col">
                    <p className="text-xl font-bold leading-9 text-gray-900">{feature.title}</p>
                    <p className="mt-4 flex-auto text-base leading-7 text-gray-600">
                      {feature.description}
                    </p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Templates Preview Section */}
      <TemplateSection />

      {/* Pricing Section */}
      <div className="py-24 sm:py-32" id="pricing" style={{ backgroundColor: '#fef7f2' }}>
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-serif font-bold tracking-tight text-gray-900 sm:text-4xl">
              Chọn Gói Dịch Vụ Phù Hợp
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Chi phí hợp lý, tiết kiệm thời gian, tối ưu trải nghiệm.
            </p>
          </div>
          <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 lg:gap-x-8">
            {tiers.map((tier) => (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-3xl p-8 ring-1 ring-gray-200 xl:p-10 ${tier.mostPopular ? 'bg-stone-50 ring-2 ring-rose-600' : ''
                  }`}
              >
                {tier.mostPopular && (
                  <p className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-rose-600 px-3 py-1 text-sm font-semibold leading-5 text-white">
                    Phổ biến nhất
                  </p>
                )}
                <div>
                  <div className="flex items-center justify-between gap-x-4">
                    <h3 id={tier.id} className="text-lg font-semibold leading-8 text-gray-900">
                      {tier.name}
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-6 text-gray-600">{tier.description}</p>
                  <p className="mt-6 flex items-baseline gap-x-1">
                    <span className="text-4xl font-bold tracking-tight text-gray-900">{tier.priceDiscount}</span>
                    <span className="text-lg font-semibold text-gray-400 line-through ml-2">{tier.priceOriginal}</span>
                  </p>
                  <ul role="list" className="mt-8 space-y-3 text-sm leading-6 text-gray-600">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex gap-x-3">
                        <span className="text-rose-600">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/templates"
                  className={`mt-8 block rounded-full py-2.5 px-6 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${tier.mostPopular
                    ? 'bg-rose-600 text-white shadow-sm hover:bg-rose-500'
                    : 'text-rose-600 ring-1 ring-inset ring-rose-200 hover:ring-rose-300'
                    }`}
                >
                  {tier.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer-like CTA */}
      <div className="bg-rose-600 py-16">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-white sm:text-4xl">
            Sẵn sàng để bắt đầu ngày đặc biệt của bạn?
          </h2>
          <p className="mt-6 text-lg text-rose-100 italic">
            "Chúng tôi mang đến giải pháp công nghệ hiện đại nhất cho hạnh phúc của bạn."
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link
              href="/templates"
              className="rounded-full bg-white px-10 py-4 text-lg font-bold text-rose-600 shadow-xl hover:bg-stone-50 transition-all"
            >
              Tạo Website Ngay - Miễn Phí Dùng Thử
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
