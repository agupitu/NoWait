import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import '../../styles/CartFloatingButton.css';
import { Link } from 'react-router-dom';

const CartFloatingButton = () => {
    const { cart } = useOrder();

    if (cart.length === 0) return null;

    const total = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const itemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="cart-floating-container">
            <Link to="/checkout" className="cart-btn" style={{ textDecoration: 'none' }}>
                <div className="cart-info">
                    <div className="item-count">{itemCount}</div>
                    <span>Ver Pedido</span>
                </div>
                <div className="cart-total">
                    ${total.toFixed(2)}
                    <ShoppingBag size={20} />
                </div>
            </Link>
        </div>
    );
};

export default CartFloatingButton;
