import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import '../../styles/CartFloatingButton.css'; // Reuse similar styles

const BusinessFloatingButton = ({ onAddCategory, onAddProduct }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <div className="cart-floating-container">
            {isOpen && (
                <div style={{
                    position: 'absolute',
                    bottom: '70px',
                    right: '0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    alignItems: 'flex-end'
                }}>
                    <button
                        onClick={() => { onAddCategory(); toggleMenu(); }}
                        style={{
                            backgroundColor: 'var(--bg-primary)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--divider)',
                            padding: '12px 20px',
                            borderRadius: '24px',
                            boxShadow: 'var(--shadow-md)',
                            fontWeight: '600',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        Agregar Categoría
                    </button>
                    <button
                        onClick={() => { onAddProduct(); toggleMenu(); }}
                        style={{
                            backgroundColor: 'var(--bg-primary)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--divider)',
                            padding: '12px 20px',
                            borderRadius: '24px',
                            boxShadow: 'var(--shadow-md)',
                            fontWeight: '600',
                            whiteSpace: 'nowrap'
                        }}
                    >
                        Agregar Producto
                    </button>
                </div>
            )}

            <button
                className="cart-floating-btn"
                onClick={toggleMenu}
                style={{ width: '60px', height: '60px', borderRadius: '30px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
                {isOpen ? <X size={24} /> : <Plus size={24} />}
            </button>
        </div>
    );
};

export default BusinessFloatingButton;
