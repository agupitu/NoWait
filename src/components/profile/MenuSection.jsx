import React from 'react';
import ProductCard from './ProductCard';
import '../../styles/MenuSection.css';

const MenuSection = ({ title, products, onProductClick }) => {
    return (
        <div className="menu-section">
            <h2 className="category-title">{title}</h2>
            <div className="products-list">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onClick={onProductClick}
                    />
                ))}
            </div>
        </div>
    );
};

export default MenuSection;
