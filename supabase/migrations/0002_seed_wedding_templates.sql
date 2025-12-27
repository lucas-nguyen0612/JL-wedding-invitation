-- Insert multiple wedding templates (Diverse Styles) using UPSERT logic

-- Template 03 (Classic Romantic)
INSERT INTO public.templates (code, name, description, thumbnail_url, price, config_schema, component_path, is_active)
VALUES (
  'TEMPLATE_03',
  'Classic Romantic',
  'Mẫu thiệp cưới phong cách lãng mạn, nhẹ nhàng với tông màu hồng phấn và font chữ serif sang trọng.',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600&h=800',
  199000,
  '{"colors": {"primary": "#E11D48", "background": "#FDF7F4"}, "fields": []}'::jsonb,
  'template-03',
  true
)
ON CONFLICT (code) 
DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  price = EXCLUDED.price,
  config_schema = EXCLUDED.config_schema,
  component_path = EXCLUDED.component_path,
  is_active = EXCLUDED.is_active;

-- Charming Rose
INSERT INTO public.templates (code, name, description, thumbnail_url, price, is_active, config_schema, component_path)
VALUES (
    'TPL_CHARMING_ROSE', 
    'Charming Rose', 
    'Giao diện lãng mạn với tông màu hồng pastel và họa tiết hoa hồng tinh tế. Phù hợp cho những cặp đôi thích phong cách nhẹ nhàng, thơ mộng.', 
    'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600&h=800', 
    299000, 
    true, 
    '{"colors": ["#FFF5F5", "#822727"], "fonts": ["Playfair Display", "Lato"]}'::jsonb, 
    '/templates/charming-rose'
)
ON CONFLICT (code) DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  price = EXCLUDED.price,
  config_schema = EXCLUDED.config_schema,
  component_path = EXCLUDED.component_path,
  is_active = EXCLUDED.is_active;

-- Modern Minimal
INSERT INTO public.templates (code, name, description, thumbnail_url, price, is_active, config_schema, component_path)
VALUES (
    'TPL_MODERN_MINIMAL', 
    'Modern Minimal', 
    'Thiết kế tối giản, tập trung vào Typography và khoảng trắng. Mang lại cảm giác hiện đại, thanh lịch.', 
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600&h=800', 
    99000, 
    true, 
    '{"colors": ["#FFFFFF", "#2D3748"], "fonts": ["Montserrat", "Open Sans"]}'::jsonb, 
    '/templates/modern-minimal'
)
ON CONFLICT (code) DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  price = EXCLUDED.price,
  config_schema = EXCLUDED.config_schema,
  component_path = EXCLUDED.component_path,
  is_active = EXCLUDED.is_active;

-- Golden Luxury
INSERT INTO public.templates (code, name, description, thumbnail_url, price, is_active, config_schema, component_path)
VALUES (
    'TPL_GOLDEN_LUXURY', 
    'Golden Luxury', 
    'Đẳng cấp và xa hoa với những viền vàng kim sắc sảo trên nền tối hoặc trắng sứ.', 
    'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600&h=800', 
    399000, 
    true, 
    '{"colors": ["#FDFCF0", "#B79147"], "fonts": ["Cinzel", "Raleway"]}'::jsonb, 
    '/templates/golden-luxury'
)
ON CONFLICT (code) DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  price = EXCLUDED.price,
  config_schema = EXCLUDED.config_schema,
  component_path = EXCLUDED.component_path,
  is_active = EXCLUDED.is_active;

-- Vintage Love
INSERT INTO public.templates (code, name, description, thumbnail_url, price, is_active, config_schema, component_path)
VALUES (
    'TPL_VINTAGE_LOVE', 
    'Vintage Love', 
    'Mang hơi hướng thập niên 90 với chất giấy kraft và tông màu trầm ấm.', 
    'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600&h=800', 
    199000, 
    true, 
    '{"colors": ["#F4EBD0", "#4A3728"], "fonts": ["Courier Prime", "Lora"]}'::jsonb, 
    '/templates/vintage-love'
)
ON CONFLICT (code) DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  price = EXCLUDED.price,
  config_schema = EXCLUDED.config_schema,
  component_path = EXCLUDED.component_path,
  is_active = EXCLUDED.is_active;

-- Boho Forest
INSERT INTO public.templates (code, name, description, thumbnail_url, price, is_active, config_schema, component_path)
VALUES (
    'TPL_BOHO_FOREST', 
    'Boho Forest', 
    'Tự do, phóng khoáng với họa tiết lá cây. Phù hợp cho tiệc cưới ngoài trời.', 
    'https://images.unsplash.com/photo-1522673607200-164883eecd4c?auto=format&fit=crop&q=80&w=600&h=800', 
    199000, 
    true, 
    '{"colors": ["#F0F4F1", "#2D5A27"], "fonts": ["Libre Baskerville", "Inter"]}'::jsonb, 
    '/templates/boho-forest'
)
ON CONFLICT (code) DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  price = EXCLUDED.price,
  config_schema = EXCLUDED.config_schema,
  component_path = EXCLUDED.component_path,
  is_active = EXCLUDED.is_active;

-- Pure White
INSERT INTO public.templates (code, name, description, thumbnail_url, price, is_active, config_schema, component_path)
VALUES (
    'TPL_PURE_WHITE', 
    'Pure White', 
    'Vẻ đẹp của sự thuần khiết. Tông trắng chủ đạo, tạo cảm giác thiêng liêng.', 
    'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600&h=800', 
    99000, 
    true, 
    '{"colors": ["#FFFFFF", "#CBD5E0"], "fonts": ["Cormorant Garamond", "Source Sans Pro"]}'::jsonb, 
    '/templates/pure-white'
)
ON CONFLICT (code) DO UPDATE SET 
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  thumbnail_url = EXCLUDED.thumbnail_url,
  price = EXCLUDED.price,
  config_schema = EXCLUDED.config_schema,
  component_path = EXCLUDED.component_path,
  is_active = EXCLUDED.is_active;
