import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'

dotenv.config()

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseServiceKey) {
    console.error('Missing Supabase environment variables')
    process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey)

const templates = [
    {
        code: 'TPL_CHARMING_ROSE',
        name: 'Charming Rose',
        description: 'Giao diện lãng mạn với tông màu hồng pastel và họa tiết hoa hồng tinh tế. Phù hợp cho những cặp đôi thích phong cách nhẹ nhàng, thơ mộng.',
        thumbnail_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600&h=800',
        price: 299000,
        is_active: true,
        config_schema: { colors: ["#FFF5F5", "#822727"], fonts: ["Playfair Display", "Lato"] },
        component_path: '/templates/charming-rose'
    },
    {
        code: 'TPL_MODERN_MINIMAL',
        name: 'Modern Minimal',
        description: 'Thiết kế tối giản, tập trung vào Typography và khoảng trắng. Mang lại cảm giác hiện đại, thanh lịch và không bao giờ lỗi mốt.',
        thumbnail_url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=600&h=800',
        price: 99000,
        is_active: true,
        config_schema: { colors: ["#FFFFFF", "#2D3748"], fonts: ["Montserrat", "Open Sans"] },
        component_path: '/templates/modern-minimal'
    },
    {
        code: 'TPL_GOLDEN_LUXURY',
        name: 'Golden Luxury',
        description: 'Đẳng cấp và xa hoa với những viền vàng kim sắc sảo trên nền tối hoặc trắng sứ. Lựa chọn hoàn hảo cho tiệc cưới tại các khách sạn 5 sao.',
        thumbnail_url: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&q=80&w=600&h=800',
        price: 399000,
        is_active: true,
        config_schema: { colors: ["#FDFCF0", "#B79147"], fonts: ["Cinzel", "Raleway"] },
        component_path: '/templates/golden-luxury'
    },
    {
        code: 'TPL_VINTAGE_LOVE',
        name: 'Vintage Love',
        description: 'Mang hơi hướng thập niên 90 với chất giấy kraft và tông màu trầm ấm. Gợi lại những kỷ niệm xưa cũ và tình yêu chân thành.',
        thumbnail_url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=600&h=800',
        price: 199000,
        is_active: true,
        config_schema: { colors: ["#F4EBD0", "#4A3728"], fonts: ["Courier Prime", "Lora"] },
        component_path: '/templates/vintage-love'
    },
    {
        code: 'TPL_BOHO_FOREST',
        name: 'Boho Forest',
        description: 'Tự do, phóng khoáng với họa tiết lá cây và ruy băng. Phù hợp cho những buổi tiệc cưới ngoài trời hoặc phong cách Rustic.',
        thumbnail_url: 'https://images.unsplash.com/photo-1522673607200-164883eecd4c?auto=format&fit=crop&q=80&w=600&h=800',
        price: 199000,
        is_active: true,
        config_schema: { colors: ["#F0F4F1", "#2D5A27"], fonts: ["Libre Baskerville", "Inter"] },
        component_path: '/templates/boho-forest'
    },
    {
        code: 'TPL_PURE_WHITE',
        name: 'Pure White',
        description: 'Vẻ đẹp của sự thuần khiết. Tông trắng chủ đạo kết hợp với hiệu ứng chuyển cảnh mượt mà, tạo cảm giác thiêng liêng.',
        thumbnail_url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=600&h=800',
        price: 99000,
        is_active: true,
        config_schema: { colors: ["#FFFFFF", "#CBD5E0"], fonts: ["Cormorant Garamond", "Source Sans Pro"] },
        component_path: '/templates/pure-white'
    }
]

async function seed() {
    console.log('Starting seed...')
    for (const template of templates) {
        const { data, error } = await supabase
            .from('templates')
            .upsert(template, { onConflict: 'code' })

        if (error) {
            console.error(`Error inserting ${template.code}:`, error.message)
        } else {
            console.log(`Successfully inserted ${template.code}`)
        }
    }
    console.log('Seed finished.')
}

seed()
