import React, { useState } from 'react';
import { X, Star, Minus, Plus, UserCheck } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';
import '../../styles/ProductModal.css';

const ProductModal = ({ product, onClose }) => {
    const { diners, addToCart } = useOrder();
    const [quantity, setQuantity] = useState(1);
    const [activeTab, setActiveTab] = useState('details'); // details | reviews
    const [selectedDiners, setSelectedDiners] = useState([]);

    if (!product) return null;

    const handleQuantityChange = (delta) => {
        setQuantity(Math.max(1, quantity + delta));
    };

    const toggleDiner = (dinerId) => {
        setSelectedDiners(prev =>
            prev.includes(dinerId)
                ? prev.filter(id => id !== dinerId)
                : [...prev, dinerId]
        );
    };

    const handleAddToCart = () => {
        addToCart(product, quantity, selectedDiners);
        onClose();
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                </button>

                <div className="modal-image" style={{ backgroundImage: `url(${product.image})` }}></div>

                <div className="modal-body">
                    <div className="modal-header">
                        <h2>{product.name}</h2>
                        <span className="modal-price">${product.price}</span>
                    </div>

                    <div className="tabs">
                        <button
                            className={`tab ${activeTab === 'details' ? 'active' : ''}`}
                            onClick={() => setActiveTab('details')}
                        >
                            Detalles
                        </button>
                        <button
                            className={`tab ${activeTab === 'reviews' ? 'active' : ''}`}
                            onClick={() => setActiveTab('reviews')}
                        >
                            Reseñas
                        </button>
                    </div>

                    <div className="tab-content">
                        {activeTab === 'details' ? (
                            <>
                                <p className="modal-description">{product.description}</p>
                                <div className="rating-large">
                                    <Star size={18} fill="#ffcc00" color="#ffcc00" />
                                    <span>{product.rating}</span>
                                    <span className="review-count">({product.reviews?.length || 0} reseñas)</span>
                                </div>
                            </>
                        ) : (
                            <div className="reviews-list">
                                {product.reviews && product.reviews.length > 0 ? (
                                    product.reviews.map((review, idx) => (
                                        <div key={idx} className="review-item">
                                            <div className="review-header">
                                                <span className="reviewer">{review.user}</span>
                                                <div className="review-stars">
                                                    <Star size={12} fill="#ffcc00" color="#ffcc00" />
                                                    <span>{review.rating}</span>
                                                </div>
                                            </div>
                                            <p>{review.comment}</p>
                                        </div>
                                    ))
                                ) : (
                                    <p className="no-reviews">No hay reseñas aún.</p>
                                )}
                            </div>
                        )}
                    </div>

                    <div className="order-controls">
                        <div className="quantity-selector">
                            <button onClick={() => handleQuantityChange(-1)}><Minus size={20} /></button>
                            <span>{quantity}</span>
                            <button onClick={() => handleQuantityChange(1)}><Plus size={20} /></button>
                        </div>

                        <div className="diner-selector-section">
                            <h4>¿Quiénes consumen?</h4>
                            {diners.length > 0 ? (
                                <div className="diner-toggles">
                                    {diners.map(diner => (
                                        <button
                                            key={diner.id}
                                            className={`diner-toggle ${selectedDiners.includes(diner.id) ? 'selected' : ''}`}
                                            onClick={() => toggleDiner(diner.id)}
                                        >
                                            {diner.name}
                                            {selectedDiners.includes(diner.id) && <UserCheck size={14} />}
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <p className="no-diners-msg">Agrega comensales en el perfil para asignarles el pedido.</p>
                            )}
                        </div>

                        <button className="add-to-cart-btn" onClick={handleAddToCart}>
                            Agregar al Pedido - ${(product.price * quantity).toFixed(2)}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
