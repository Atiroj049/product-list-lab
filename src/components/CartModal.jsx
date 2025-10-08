// src/components/CartModal.jsx
import React from 'react';
import PropTypes from 'prop-types';
import './CartModal.css'; // เราจะสร้างไฟล์ CSS นี้ในขั้นตอนถัดไป

function CartModal({ isVisible, cart, onClose }) {
  if (!isVisible) {
    return null;
  }

  const totalItems = cart.length;
  // คำนวณราคารวม
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-overlay" onClick={onClose}>
      <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h2>🛒 ตะกร้าสินค้าของคุณ</h2>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <p>ยังไม่มีสินค้าในตะกร้า</p>
          ) : (
            <ul className="cart-items-list">
              {cart.map((item) => (
                <li key={item.id} className="cart-item">
                  <span className="item-name">{item.name}</span>
                  <span className="item-price">฿{item.price.toLocaleString()}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {totalItems > 0 && (
          <div className="cart-footer">
            <strong>รวมทั้งหมด:</strong>
            <span>{totalItems} ชิ้น / ฿{totalPrice.toLocaleString()}</span>
          </div>
        )}
      </div>
    </div>
  );
}

CartModal.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  cart: PropTypes.array.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default CartModal;