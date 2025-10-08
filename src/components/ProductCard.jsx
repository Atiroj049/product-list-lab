import React from 'react';
import PropTypes from 'prop-types';

function ProductCard({ product, onAddToCart, onViewDetails }) {
    
    // --- Challenge 2: ฟังก์ชันสำหรับแสดงดาว Rating ---
    const renderStars = (rating) => {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        return (
            <>
                {'⭐'.repeat(fullStars)}
                {hasHalfStar && '🌟'} {/* ใช้ดาวคนละแบบสำหรับครึ่งดาว */}
                {'☆'.repeat(emptyStars)}
            </>
        );
    };

    return (
        <div className={`product-card ${!product.inStock ? 'out-of-stock' : ''}`}>
            {/* --- Challenge 1: แสดงป้ายส่วนลด --- */}
            {product.discount > 0 && (
                <div className="discount-badge">ลด {product.discount}%</div>
            )}
            
            <div className="product-image">
                <img 
                    src={product.image} 
                    alt={product.name}
                    onError={(e) => {
                        e.target.src = 'https://placehold.co/300x300/cccccc/666666?text=No+Image';
                    }}
                />
            </div>
            
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                
                {/* --- Challenge 2: แสดง Rating Stars --- */}
                <div className="product-rating">
                    {renderStars(product.rating)}
                    <span className="rating-text"> ({product.rating})</span>
                </div>
                
                <div className="price-container">
                    <span className="product-price">฿{product.price.toLocaleString()}</span>
                    {/* --- Challenge 1: แสดงราคาเดิม --- */}
                    {product.originalPrice && (
                        <span className="original-price">฿{product.originalPrice.toLocaleString()}</span>
                    )}
                </div>
                
                <div className="product-actions">
                    <button 
                        className="btn btn-secondary"
                        onClick={() => onViewDetails(product)}
                    >
                        ดูรายละเอียด
                    </button>
                    <button 
                        className="btn btn-primary"
                        onClick={() => onAddToCart(product)}
                        disabled={!product.inStock}
                    >
                        {product.inStock ? 'ใส่ตะกร้า' : 'สินค้าหมด'}
                    </button>
                </div>
            </div>
        </div>
    );
}

// --- Challenge 1: อัปเดต PropTypes ให้ละเอียดขึ้นด้วย shape ---
ProductCard.propTypes = {
    product: PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        category: PropTypes.string.isRequired,
        price: PropTypes.number.isRequired,
        originalPrice: PropTypes.number,
        discount: PropTypes.number,
        image: PropTypes.string.isRequired,
        description: PropTypes.string.isRequired,
        inStock: PropTypes.bool.isRequired,
        rating: PropTypes.number.isRequired
    }).isRequired,
    onAddToCart: PropTypes.func.isRequired,
    onViewDetails: PropTypes.func.isRequired
};

export default ProductCard;