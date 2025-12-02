import React from 'react';
import { Star, Plus } from 'lucide-react';
import '../../styles/ProductCard.css';

const ProductCard = ({ product, onClick }) => {
    return (
        <div className="product-card" onClick={() => onClick(product)}>
            <div className="product-image" style={{ backgroundImage: `url(${product.image})` }}></div>
            <div className="product-info">
                <div className="product-header">
                    <h3>{product.name}</h3>
                    <span className="price">${product.price}</span>
                </div>
                <p className="description">{product.description}</p>
                <div className="product-footer">
                    <div className="rating">
                        <Star size={12} fill="#ffcc00" color="#ffcc00" />
                        <span>{product.rating}</span>
                    </div>
                    <button className="add-btn">
                        <Plus size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
