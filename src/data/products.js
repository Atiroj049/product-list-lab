// src/data/products.js
export const categories = [
    { id: 'all', name: 'ทั้งหมด' },
    { id: 'electronics', name: 'อิเล็กทรอนิกส์' },
    { id: 'clothing', name: 'เสื้อผ้า' },
    { id: 'books', name: 'หนังสือ' }
];

export const products = [
    {
        id: 1,
        name: 'iPhone 15 Pro',
        category: 'electronics',
        price: 41310,
        originalPrice: 45900,
        discount: 10,
        image: 'https://placehold.co/300x300/007bff/ffffff?text=iPhone+15',
        description: 'สมาร์ทโฟนล่าสุดจาก Apple พร้อมชิป A17 Bionic',
        inStock: true,
        rating: 4.8
    },
    {
        id: 2,
        name: 'เสื้อยืดผ้าฝ้าย',
        category: 'clothing',
        price: 299,
        originalPrice: null,
        discount: 0,
        image: 'https://placehold.co/300x300/ffc107/000000?text=T-Shirt',
        description: 'เสื้อยืดผ้าฝ้าย 100% นุ่มสบาย ระบายอากาศได้ดี',
        inStock: true,
        rating: 4.2
    },
    {
        id: 3,
        name: 'หนังสือ React.js Guide',
        category: 'books',
        price: 650,
        originalPrice: null,
        discount: 0,
        image: 'https://placehold.co/300x300/17a2b8/ffffff?text=React+Book',
        description: 'คู่มือเรียนรู้ React.js ฉบับสมบูรณ์ตั้งแต่พื้นฐาน',
        inStock: false,
        rating: 4.7
    },
    {
        id: 4,
        name: 'หูฟังไร้สาย Sony WH-1000XM5',
        category: 'electronics',
        price: 12990,
        originalPrice: 14990,
        discount: 13,
        image: 'https://placehold.co/300x300/6f42c1/ffffff?text=Sony+XM5',
        description: 'หูฟังตัดเสียงรบกวนระดับเทพ เสียงดี เบสหนัก',
        inStock: true,
        rating: 4.9
    },
    {
        id: 5,
        name: 'กางเกงยีนส์',
        category: 'clothing',
        price: 1200,
        originalPrice: null,
        discount: 0,
        image: 'https://placehold.co/300x300/343a40/ffffff?text=Jeans',
        description: 'กางเกงยีนส์ทรงสวย เข้ารูป ใส่ได้ทุกโอกาส',
        inStock: true,
        rating: 4.5
    },
    {
        id: 6,
        name: 'The Pragmatic Programmer',
        category: 'books',
        price: 980,
        originalPrice: null,
        discount: 0,
        image: 'https://placehold.co/300x300/28a745/ffffff?text=Book',
        description: 'หนังสือคลาสสิกที่โปรแกรมเมอร์ทุกคนควรอ่าน',
        inStock: true,
        rating: 4.9
    },
    {
        id: 7,
        name: 'คีย์บอร์ด Mechanical',
        category: 'electronics',
        price: 2500,
        originalPrice: 3000,
        discount: 17,
        image: 'https://placehold.co/300x300/dc3545/ffffff?text=Keyboard',
        description: 'คีย์บอร์ดสัมผัสดีเยี่ยม เหมาะสำหรับเล่นเกมและทำงาน',
        inStock: false,
        rating: 4.6
    }
];