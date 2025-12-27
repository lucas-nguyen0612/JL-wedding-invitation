# Template 03 - Wedding Invitation

## Cấu trúc dự án đã được refactor

### Các file chính:

1. **`index.tsx`** - React component chính
   - Quản lý state và logic tương tác
   - Load các script và CSS cần thiết
   - Render HTML content từ `content.ts`

2. **`event-data.ts`** - Dữ liệu cấu hình template
   - Chứa tất cả constants và runtime configuration
   - Export object `eventData` được gán vào `window.event_data`
   - Bao gồm: translations, animations, component configs, etc.

3. **`content.ts`** - HTML content
   - Export string `bodyHtml` chứa toàn bộ HTML structure
   - Đã được xử lý để cập nhật asset paths
   - Được render qua `dangerouslySetInnerHTML`

4. **`style.css`** - Styles
   - Tất cả CSS từ file HTML gốc
   - Bao gồm cả media queries cho responsive
   - Được import trực tiếp vào component

5. **`body-processed.html`** - HTML đã xử lý (reference)
   - File tham khảo với asset paths đã được cập nhật
   - Không được sử dụng trực tiếp trong code

6. **`index.html`** - File HTML gốc (reference)
   - File gốc từ template
   - Giữ lại để tham khảo

### Assets:

Tất cả assets nằm trong `/public/templates/template-03/assets/`:
- `audio/` - Background music
- `animate.css` - Animation library
- `iconfont.css` - Icon fonts
- `main.js` - Template JavaScript logic

### Cách hoạt động:

1. Component khởi tạo `window.event_data` từ `event-data.ts`
2. Load `main.js` script động
3. Import `style.css` cho styling
4. Render `bodyHtml` từ `content.ts`
5. Setup event listeners cho music player và scroll effects

### Lợi ích của refactor:

- ✅ Tách biệt concerns (data, content, styles, logic)
- ✅ Dễ maintain và update
- ✅ Type-safe với TypeScript
- ✅ Tích hợp tốt với React ecosystem
- ✅ Giữ nguyên functionality của template gốc

### Sử dụng:

```tsx
import Template03 from '@/frontend/components/templates/template-03'

<Template03 data={{
  groom_name: 'Văn Quang',
  bride_name: 'Huệ Chi',
  wedding_date: '31.10.2025',
  // ... other data
}} />
```

### Notes:

- Template vẫn sử dụng các script và styles gốc để đảm bảo tương thích
- Event data có thể được override bằng props trong tương lai
- Audio player và scroll effects được quản lý bởi React hooks
