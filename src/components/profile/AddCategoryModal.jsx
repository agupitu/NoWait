import React, { useState } from 'react';
import { X } from 'lucide-react';
import '../../styles/ProductModal.css'; // Reuse modal styles

const AddCategoryModal = ({ onClose, onSave }) => {
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            onSave(title);
            onClose();
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()} style={{ height: 'auto', maxHeight: '80vh' }}>
                <button className="close-btn" onClick={onClose}>
                    <X size={24} />
                </button>

                <h2 style={{ marginBottom: '24px' }}>Nueva Categoría</h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Nombre de la Categoría</label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Ej: Bebidas, Postres"
                            required
                            style={{
                                width: '100%',
                                padding: '12px',
                                borderRadius: '8px',
                                border: '1px solid var(--divider)',
                                backgroundColor: 'var(--bg-secondary)',
                                color: 'var(--text-primary)',
                                fontSize: '16px'
                            }}
                        />
                    </div>

                    <button type="submit" className="add-to-cart-btn">
                        Crear Categoría
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddCategoryModal;
