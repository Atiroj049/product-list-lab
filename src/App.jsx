// src/App.jsx
import React, { useState } from 'react';
import ProductList from './components/ProductList';
import CartModal from './components/CartModal';
import { products, categories } from './data/products';
import './App.css'; // <-- 1. Import App.css

function App() {
    const [cart, setCart] = useState([]);
    const [isCartVisible, setIsCartVisible] = useState(false);

    // ... (โค้ดฟังก์ชัน handleAddToCart, handleViewDetails, toggleCart เหมือนเดิม)
    const handleAddToCart = (product) => {
        setCart(prevCart => {
            const isProductInCart = prevCart.find(item => item.id === product.id);
            if (isProductInCart) {
                alert(`${product.name} มีอยู่ในตะกร้าแล้ว`);
                return prevCart;
            }
            alert(`เพิ่ม ${product.name} ในตะกร้าแล้ว!`);
            return [...prevCart, product];
        });
    };
    const handleViewDetails = (product) => {
        alert(`ดูรายละเอียด: ${product.name}\nราคา: ฿${product.price}\nคำอธิบาย: ${product.description}`);
    };
    const toggleCart = () => {
        setIsCartVisible(!isCartVisible);
    };


    return (
        // 2. เปลี่ยน div ธรรมดาเป็น <div className="app">
        <div className="app">
            <div 
                style={{ 
                    position: 'fixed', 
                    top: '20px', 
                    right: '20px', 
                    background: '#3498db', 
                    color: 'white', 
                    padding: '12px 25px', 
                    borderRadius: '50px',
                    zIndex: 1000,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                    cursor: 'pointer',
                    fontWeight: '600',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                }}
                onClick={toggleCart}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
            >
                🛒 ตะกร้า: {cart.length} ชิ้น
            </div>

            <ProductList 
                products={products}
                categories={categories}
                onAddToCart={handleAddToCart}
                onViewDetails={handleViewDetails}
            />

            <CartModal 
                isVisible={isCartVisible}
                cart={cart}
                onClose={toggleCart}
            />
        </div>
    );
}

export default App;