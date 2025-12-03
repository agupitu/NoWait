import React from 'react';
import '../styles/Promotions.css';

import { PROMOTIONS } from '../data/mockPromotions';
import { Link } from 'react-router-dom';

const Promotions = () => {
    return (
        <div className="promotions-container">
            {PROMOTIONS.map((promo) => (
                <Link to={`/restaurant/${promo.restaurantId}`} key={promo.id} className="promo-card" style={{ textDecoration: 'none' }}>
                    <div className="promo-icon">
                        <span role="img" aria-label="icon">{promo.icon}</span>
                    </div>
                    <div className="promo-content">
                        <h3>{promo.title}</h3>
                        <p>{promo.description}</p>
                        <span className="promo-validity">{promo.validUntil}</span>
                    </div>
                    <div className="promo-badge">
                        {promo.discount}
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default Promotions;
