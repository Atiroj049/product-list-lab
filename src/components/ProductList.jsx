import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';
import ProductCard from './ProductCard';
import './ProductList.css';

function ProductList({ products, categories, onAddToCart, onViewDetails }) {
    const [selectedCategory, setSelectedCategory] = useState('all');
    // --- Challenge 3: เพิ่ม state สำหรับ search และ sort ---
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState('default');

    // --- Challenge 3: ใช้ useMemo เพื่อประสิทธิภาพในการกรองและจัดเรียง ---
    const processedProducts = useMemo(() => {
        let filtered = products;

        // 1. กรองตาม Category
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        // 2. กรองตาม Search Query
        if (searchQuery) {
            const lowercasedQuery = searchQuery.toLowerCase();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(lowercasedQuery) || 
                p.description.toLowerCase().includes(lowercasedQuery)
            );
        }

        // 3. จัดเรียงข้อมูล (Sort)
        const sorted = [...filtered]; // สร้าง array ใหม่เพื่อ sort
        switch (sortBy) {
            case 'price-asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'rating-desc':
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            default:
                // ไม่ต้องทำอะไร ใช้ลำดับเดิม
                break;
        }

        return sorted;
    }, [products, selectedCategory, searchQuery, sortBy]);


    return (
        <div className="product-list-container">
            <div className="header">
                <h1>🛍️ ร้านค้าออนไลน์</h1>
                <p>Lab 3.2 - การสร้าง Components และ Props</p>
            </div>
            
            {/* --- Challenge 3: เพิ่มส่วนควบคุม Filter, Search, Sort --- */}
            <div className="filter-controls">
                <div className="control-group">
                    <label htmlFor="search-input">ค้นหา:</label>
                    <input 
                        id="search-input"
                        type="text"
                        placeholder="ค้นหาสินค้า..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className="control-group">
                    <label htmlFor="category-select">หมวดหมู่:</label>
                    <select id="category-select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
                <div className="control-group">
                    <label htmlFor="sort-select">เรียงตาม:</label>
                    <select id="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                        <option value="default">ค่าเริ่มต้น</option>
                        <option value="price-asc">ราคา: น้อยไปมาก</option>
                        <option value="price-desc">ราคา: มากไปน้อย</option>
                        <option value="rating-desc">เรตติ้ง: สูงไปต่ำ</option>
                    </select>
                </div>
            </div>

            {/* แสดงผลสินค้า */}
            {processedProducts.length > 0 ? (
                 <div className="products-grid">
                    {processedProducts.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onViewDetails={onViewDetails} />
                    ))}
                </div>
            ) : (
                <div className="no-products-found">
                    <p>🙁 ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>
                </div>
            )}
        </div>
    );
}

ProductList.propTypes = {
    products: PropTypes.array.isRequired,
    categories: PropTypes.array.isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductList;