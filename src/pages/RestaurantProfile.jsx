import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import ProfileHeader from '../components/profile/ProfileHeader';
import TableManager from '../components/profile/TableManager';
import MenuSection from '../components/profile/MenuSection';
import ProductModal from '../components/profile/ProductModal';
import CartFloatingButton from '../components/profile/CartFloatingButton';

// Mock Data
const RESTAURANT_DATA = {
    id: 1,
    name: 'El Sabor Auténtico',
    rating: 4.8,
    reviews: 124,
    time: '15-25 min',
    category: 'Comida mexicana tradicional',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
};

const MENU_DATA = [
    {
        id: 1,
        title: 'Populares',
        products: [
            {
                id: 101,
                name: 'Tacos al Pastor',
                price: 12.00,
                description: 'Tres tacos de cerdo marinado con piña, cilantro y cebolla.',
                image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.9,
                reviews: [
                    { user: 'Carlos', rating: 5, comment: 'Los mejores tacos que he probado!' },
                    { user: 'Ana', rating: 4, comment: 'Muy ricos, pero un poco picantes.' }
                ]
            },
            {
                id: 102,
                name: 'Guacamole & Chips',
                price: 8.50,
                description: 'Guacamole fresco hecho al momento con totopos caseros.',
                image: 'https://images.unsplash.com/photo-1604542031656-707069f76266?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.7
            }
        ]
    },
    {
        id: 2,
        title: 'Platos Fuertes',
        products: [
            {
                id: 201,
                name: 'Enchiladas Verdes',
                price: 14.00,
                description: 'Tortillas rellenas de pollo bañadas en salsa verde y queso gratinado.',
                image: 'https://images.unsplash.com/photo-1534352956036-c01ac18bd980?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                rating: 4.6
            }
        ]
    }
];

const RestaurantProfile = () => {
    const { id } = useParams();
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div style={{ paddingBottom: '100px', backgroundColor: 'var(--bg-secondary)', minHeight: '100vh' }}>
            <ProfileHeader restaurant={RESTAURANT_DATA} />
            <TableManager />

            {MENU_DATA.map((section) => (
                <MenuSection
                    key={section.id}
                    title={section.title}
                    products={section.products}
                    onProductClick={setSelectedProduct}
                />
            ))}

            <CartFloatingButton />

            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}
        </div>
    );
};

export default RestaurantProfile;
