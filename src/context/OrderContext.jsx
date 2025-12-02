import React, { createContext, useState, useContext } from 'react';

const OrderContext = createContext();

export const useOrder = () => useContext(OrderContext);

export const OrderProvider = ({ children }) => {
    const [activeTable, setActiveTable] = useState(null); // { id: 1, name: 'Mesa 1' }
    const [diners, setDiners] = useState([]); // [{ id: 1, name: 'Juan' }]
    const [cart, setCart] = useState([]); // [{ product, quantity, diners: [] }]
    const [availableTables, setAvailableTables] = useState(4); // Mock data

    const scanTable = (tableId, pax = 1) => {
        // Simulate scanning a QR code
        if (!activeTable) {
            setActiveTable({ id: tableId, name: `Mesa ${tableId}`, pax });
            setAvailableTables((prev) => Math.max(0, prev - 1));

            // Optional: Initialize diners based on pax
            const initialDiners = Array.from({ length: pax }, (_, i) => ({
                id: Date.now() + i,
                name: `Comensal ${i + 1}`
            }));
            setDiners(initialDiners);
        }
    };

    const addDiner = (name) => {
        const newDiner = { id: Date.now(), name };
        setDiners((prev) => [...prev, newDiner]);
    };

    const addToCart = (product, quantity, selectedDiners) => {
        setCart((prev) => [
            ...prev,
            {
                product,
                quantity,
                diners: selectedDiners, // List of diner IDs
                id: Date.now(),
            },
        ]);
    };

    const removeFromCart = (itemId) => {
        setCart((prev) => prev.filter((item) => item.id !== itemId));
    };

    const clearCart = () => {
        setCart([]);
    };

    return (
        <OrderContext.Provider
            value={{
                activeTable,
                diners,
                cart,
                availableTables,
                scanTable,
                addDiner,
                addToCart,
                removeFromCart,
                clearCart,
            }}
        >
            {children}
        </OrderContext.Provider>
    );
};
