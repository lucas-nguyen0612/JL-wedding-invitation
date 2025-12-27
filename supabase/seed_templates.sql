-- Seed diverse wedding templates
insert into public.templates (code, name, description, thumbnail_url, price, is_active, config_schema, component_path)
values 
(
    'TPL_CHARMING_ROSE', 
    'Charming Rose', 
    'Giao diện lãng mạn với tông màu hồng pastel và họa tiết hoa hồng tinh tế. Phù hợp cho những cặp đôi thích phong cách nhẹ nhàng, thơ mộng.', 
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600&h=800', 
    299000, 
    true, 
    '{"colors": ["#FFF5F5", "#822727"], "fonts": ["Playfair Display", "Lato"]}', 
    '/templates/charming-rose'
),
(
    'TPL_MODERN_MINIMAL', 
    'Modern Minimal', 
    'Thiết kế tối giản, tập trung vào Typography và khoảng trắng. Mang lại cảm giác hiện đại, thanh lịch và không bao giờ lỗi mốt.', 
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600&h=800', 
    99000, 
    true, 
    '{"colors": ["#FFFFFF", "#2D3748"], "fonts": ["Montserrat", "Open Sans"]}', 
    '/templates/modern-minimal'
),
(
    'TPL_GOLDEN_LUXURY', 
    'Golden Luxury', 
    'Đẳng cấp và xa hoa với những viền vàng kim sắc sảo trên nền tối hoặc trắng sứ. Lựa chọn hoàn hảo cho tiệc cưới tại các khách sạn 5 sao.', 
    'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600&h=800', 
    399000, 
    true, 
    '{"colors": ["#FDFCF0", "#B79147"], "fonts": ["Cinzel", "Raleway"]}', 
    '/templates/golden-luxury'
),
(
    'TPL_VINTAGE_LOVE', 
    'Vintage Love', 
    'Mang hơi hướng thập niên 90 với chất giấy kraft và tông màu trầm ấm. Gợi lại những kỷ niệm xưa cũ và tình yêu chân thành.', 
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600&h=800', 
    199000, 
    true, 
    '{"colors": ["#F4EBD0", "#4A3728"], "fonts": ["Courier Prime", "Lora"]}', 
    '/templates/vintage-love'
),
(
    'TPL_BOHO_FOREST', 
    'Boho Forest', 
    'Tự do, phóng khoáng với họa tiết lá cây và ruy băng. Phù hợp cho những buổi tiệc cưới ngoài trời hoặc phong cách Rustic.', 
    'https://images.unsplash.com/photo-1522673607200-164883eecd4c?auto=format&fit=crop&q=80&w=600&h=800', 
    199000, 
    true, 
    '{"colors": ["#F0F4F1", "#2D5A27"], "fonts": ["Libre Baskerville", "Inter"]}', 
    '/templates/boho-forest'
),
(
    'TPL_PURE_WHITE', 
    'Pure White', 
    'Vẻ đẹp của sự thuần khiết. Tông trắng chủ đạo kết hợp với hiệu ứng chuyển cảnh mượt mà, tạo cảm giác thiêng liêng.', 
    'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600&h=800', 
    99000, 
    true, 
    '{"colors": ["#FFFFFF", "#CBD5E0"], "fonts": ["Cormorant Garamond", "Source Sans Pro"]}', 
    '/templates/pure-white'
);
