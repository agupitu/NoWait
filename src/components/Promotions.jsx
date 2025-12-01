import React from 'react';
import '../styles/Promotions.css';

const Promotions = () => {
    return (
        <div className="promotions-container">
            <div className="promo-card">
                <div className="promo-icon">
                    <span role="img" aria-label="pizza">🍕</span>
                </div>
                <div className="promo-content">
                    <h3>¡Promoción Especial!</h3>
                    <p>50% descuento en tu primer pedido</p>
                    <span className="promo-validity">Válido hasta hoy</span>
                </div>
                <div className="promo-badge">
                    50% OFF
                </div>
            </div>
        </div>
    );
};

export default Promotions;
