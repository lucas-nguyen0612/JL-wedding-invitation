# JL Wedding Platform - Product Specification Document (Project Specs)

## 🎨 1. Tổng quan dự án (Project Overview)
**JL Wedding Platform** là một giải pháp thiệp cưới kỹ thuật số (E-wedding card) cao cấp. Nền tảng cho phép người dùng biến những thông tin khô khan thành một website lãng mạn, sống động và đầy đủ tính năng hiện đại.

- **Slogan:** "Mời cưới thông minh - Lưu giữ trọn đời."
- **Phong cách chủ đạo:** Sang trọng, Tinh tế, Mobile-first.

---

## 🛠 2. Kiến trúc & Công nghệ (Technical Stack)
Dự án được xây dựng theo tiêu chuẩn **Clean Architecture** để đảm bảo khả năng mở rộng (Scalable).

- **Framework:** Next.js 14 (App Router).
- **Styling:** Tailwind CSS + Vanilla CSS (cho template đặc thù).
- **Backend:** Supabase (Auth, Database, Storage, RLS).
- **Cấu trúc thư mục:** Tách biệt rõ rệt:
  - `src/frontend`: Chứa UI, Components, Hooks, Store.
  - `src/backend`: Chứa Business Logic, Services, Server Actions.
  - `src/app/api`: Chỉ chứa các route API tối giản.

---

## 📋 3. Chi tiết tính năng (Feature Specifications)

### A. Đối với Khách hàng (End-user Flow)
1. **Lựa chọn & Xem trước (Select & Preview):**
   - Duyệt danh sách các mẫu template từ kho (Boho, Minimal, Luxury...).
   - Chế độ Preview thời gian thực trên giao diện Mobile giả lập.
2. **Luồng Thanh toán (Order Flow):**
   - Chọn gói dịch vụ (Basic/Pro/VIP).
   - Thanh toán qua mã QR (VietQR).
   - Hệ thống tự động kích hoạt sau khi Admin duyệt.
3. **Trình quản lý nội dung (Website Editor):**
   - CẬP NHẬT thông tin Cô dâu/Chú rể, Ngày tháng, Địa điểm.
   - UPLOAD album ảnh cưới (Gallery).
   - TÍCH HỢP bản đồ Google Maps, mã QR mừng cưới.
4. **Quản lý RSVP (Phản hồi khách mời):**
   - Khách mời gửi xác nhận tham dự qua form.
   - Chủ nhân website nhận báo cáo số lượng người tham dự, yêu cầu đặc biệt.

### B. Tính năng của Website Đám cưới (Template Features)
- **Hero Section:** Ảnh bìa lớn, hiệu ứng chữ viết tay.
- **Count-down:** Đồng hồ đếm ngược đến giây phút làm lễ.
- **Virtual Gift Box:** Hiển thị mã QR ngân hàng tế nhị.
- **Album Gallery:** Hiển thị ảnh dạng Mosaic hoặc Slider.
- **Guestbook/RSVP:** Cho phép khách để lại lời chúc và ảnh kỷ niệm.
- **Effects:** Hiệu ứng hoa anh đào rơi, nhạc nền tự động.

---

## 🎨 4. Hướng dẫn thiết kế (Designer Guide)
Để đảm bảo chất lượng đồng nhất, Designer cần tuân thủ các quy tắc sau:

- **Bảng màu (Palette):**
  - Chính: `Rose-600` (#E11D48) - Sự lãng mạn.
  - Phụ: `Stone-50` (#FAFAF9) - Sự tinh khiết.
  - Trạng thái: `Gold` (#D4AF37) - Sự sang trọng (dành cho gói VIP).
- **Typography:**
  - Tiêu đề (Headings): Serif font (như *Dancing Script* hoặc *Lora*) để tạo sự nghệ thuật.
  - Nội dung (Body): Sans-serif font (như *Inter* hoặc *Outfit*) để đảm bảo dễ đọc trên điện thoại.
- **Layout:** Thiết kế ưu tiên cho Mobile vì 95% khách mời sẽ xem thiệp trên điện thoại.

---

## ⚙️ 5. Đặc tả dữ liệu (Data & Security - BA/Dev)
- **RLS (Row Level Security):** Người dùng chỉ được sửa website của chính mình.
- **Dynamic Config:** Template được thiết kế để nhận dữ liệu JSON linh hoạt. Mỗi template sẽ có một `config_schema` riêng trong Database để quy định các trường có thể sửa.
- **Asset Storage:** Ảnh được lưu trên Supabase Storage với cấu trúc `/users/[id]/website_id/`.

---

## 🚀 6. Lộ trình phát triển (Roadmap)
- **Phase 1 (MVP):** Hoàn thiện Landing Page, Auth, Luồng chọn mua Template và Xem trước (Đang thực hiện).
- **Phase 2:** Xây dựng Dashboard sửa nội dung trực tiếp (Editor).
- **Phase 3:** Tích hợp tên miền riêng cho gói VIP và hệ thống báo cáo RSVP qua Email/Zalo.
