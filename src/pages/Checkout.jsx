import React, { useState } from 'react';
import { useOrder } from '../context/OrderContext';
import { Link } from 'react-router-dom';

const Checkout = () => {
    const { cart, diners } = useOrder();
    const [tipPercentage, setTipPercentage] = useState(10); // Default 10%
    const [customTip, setCustomTip] = useState('');

    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

    const getTipAmount = () => {
        if (tipPercentage === 'custom') {
            return parseFloat(customTip) || 0;
        }
        return subtotal * (tipPercentage / 100);
    };

    const tipAmount = getTipAmount();
    const total = subtotal + tipAmount;

    // Helper to get diner names from IDs
    const getDinerNames = (dinerIds) => {
        return dinerIds.map(id => {
            const diner = diners.find(d => d.id === id);
            return diner ? diner.name : 'Desconocido';
        }).join(', ');
    };

    // Calculate per-person total
    const calculatePerPersonTotal = () => {
        const totals = {};

        // Initialize totals for all known diners
        diners.forEach(d => totals[d.id] = 0);

        // Calculate base share from items
        cart.forEach(item => {
            const itemTotal = item.product.price * item.quantity;
            const splitCount = item.diners.length;

            if (splitCount > 0) {
                const splitAmount = itemTotal / splitCount;
                item.diners.forEach(dinerId => {
                    if (totals[dinerId] !== undefined) {
                        totals[dinerId] += splitAmount;
                    } else {
                        totals[dinerId] = (totals[dinerId] || 0) + splitAmount;
                    }
                });
            }
        });

        // Distribute tip proportionally
        if (subtotal > 0 && tipAmount > 0) {
            Object.keys(totals).forEach(dinerId => {
                const userShare = totals[dinerId];
                const userSharePercentage = userShare / subtotal;
                const userTipShare = tipAmount * userSharePercentage;
                totals[dinerId] += userTipShare;
            });
        }

        return totals;
    };

    const perPersonTotals = calculatePerPersonTotal();

    return (
        <div style={{ padding: '20px', paddingBottom: '100px' }}>
            <h1>Resumen del Pedido</h1>

            {cart.length === 0 ? (
                <p>No hay productos en el carrito.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '20px' }}>
                    {/* Product List */}
                    {cart.map((item) => (
                        <div key={item.id} style={{
                            padding: '16px',
                            backgroundColor: 'var(--card-bg)',
                            borderRadius: '12px',
                            boxShadow: 'var(--shadow-sm)'
                        }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <span style={{ fontWeight: '600' }}>{item.quantity}x {item.product.name}</span>
                                <span style={{ fontWeight: '700' }}>${(item.product.price * item.quantity).toFixed(2)}</span>
                            </div>
                            {item.diners.length > 0 && (
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                                    Para: {getDinerNames(item.diners)}
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Tip Section */}
                    <div style={{
                        padding: '20px',
                        backgroundColor: 'var(--card-bg)',
                        borderRadius: '12px',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <h3 style={{ fontSize: '16px', marginBottom: '12px' }}>Propina</h3>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                            {[0, 5, 10, 15, 20].map((pct) => (
                                <button
                                    key={pct}
                                    onClick={() => { setTipPercentage(pct); setCustomTip(''); }}
                                    style={{
                                        padding: '8px 16px',
                                        borderRadius: '20px',
                                        border: '1px solid var(--accent-color)',
                                        backgroundColor: tipPercentage === pct ? 'var(--accent-color)' : 'transparent',
                                        color: tipPercentage === pct ? 'white' : 'var(--accent-color)',
                                        fontWeight: '600',
                                        fontSize: '14px'
                                    }}
                                >
                                    {pct === 0 ? 'No' : `${pct}%`}
                                </button>
                            ))}
                            <button
                                onClick={() => setTipPercentage('custom')}
                                style={{
                                    padding: '8px 16px',
                                    borderRadius: '20px',
                                    border: '1px solid var(--accent-color)',
                                    backgroundColor: tipPercentage === 'custom' ? 'var(--accent-color)' : 'transparent',
                                    color: tipPercentage === 'custom' ? 'white' : 'var(--accent-color)',
                                    fontWeight: '600',
                                    fontSize: '14px'
                                }}
                            >
                                Otro
                            </button>
                        </div>
                        {tipPercentage === 'custom' && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span>$</span>
                                <input
                                    type="number"
                                    value={customTip}
                                    onChange={(e) => setCustomTip(e.target.value)}
                                    placeholder="Monto"
                                    style={{
                                        padding: '8px',
                                        borderRadius: '8px',
                                        border: '1px solid var(--divider)',
                                        width: '100px'
                                    }}
                                />
                            </div>
                        )}
                    </div>

                    {/* Totals */}
                    <div style={{
                        marginTop: '10px',
                        padding: '20px',
                        backgroundColor: 'var(--card-bg)',
                        borderRadius: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-secondary)' }}>
                            <span>Subtotal</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', color: 'var(--text-secondary)' }}>
                            <span>Propina</span>
                            <span>${tipAmount.toFixed(2)}</span>
                        </div>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '20px',
                            fontWeight: '700',
                            marginTop: '8px',
                            paddingTop: '8px',
                            borderTop: '1px solid var(--divider)'
                        }}>
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                    </div>

                    {/* Per Person Summary */}
                    {diners.length > 0 && (
                        <div style={{
                            marginTop: '20px',
                            padding: '20px',
                            backgroundColor: '#e3f2fd',
                            borderRadius: '12px',
                            border: '1px solid #90caf9'
                        }}>
                            <h3 style={{ fontSize: '16px', marginBottom: '12px', color: '#1565c0' }}>Resumen por Persona (incl. propina)</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                {diners.map(diner => (
                                    <div key={diner.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                                        <span>{diner.name}</span>
                                        <span style={{ fontWeight: '600' }}>${(perPersonTotals[diner.id] || 0).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <button style={{
                        width: '100%',
                        padding: '16px',
                        backgroundColor: 'var(--success-color)',
                        color: 'white',
                        borderRadius: '18px',
                        fontWeight: '700',
                        fontSize: '16px',
                        marginTop: '10px',
                        border: 'none'
                    }}>
                        Pagar Ahora
                    </button>
                </div>
            )}

            <Link to="/" style={{ display: 'block', marginTop: '20px', textAlign: 'center', color: 'var(--accent-color)' }}>
                Volver al Inicio
            </Link>
        </div>
    );
};

export default Checkout;
