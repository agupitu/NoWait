import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMenu } from '../context/MenuContext';
import ProfileHeader from '../components/profile/ProfileHeader';
import TableManager from '../components/profile/TableManager';
import MenuSection from '../components/profile/MenuSection';
import ProductModal from '../components/profile/ProductModal';
import CartFloatingButton from '../components/profile/CartFloatingButton';
import BusinessFloatingButton from '../components/profile/BusinessFloatingButton';
import AddCategoryModal from '../components/profile/AddCategoryModal';
import AddProductModal from '../components/profile/AddProductModal';

// Mock Data for Restaurant Info (Static for now)
const RESTAURANT_DATA = {
    id: 1,
    name: 'El Sabor Auténtico',
    rating: 4.8,
    reviews: 124,
    time: '15-25 min',
    category: 'Comida mexicana tradicional',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
};

const RestaurantProfile = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const { getMenu, addCategory, addProduct } = useMenu();

    const [selectedProduct, setSelectedProduct] = useState(null);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [showProductModal, setShowProductModal] = useState(false);

    const menuData = getMenu(id);

    // Fallback to localStorage if context is not yet updated
    const currentUser = user || JSON.parse(localStorage.getItem('currentUser'));
    const isBusinessOwner = currentUser?.type === 'business';

    return (
        <div style={{ paddingBottom: '100px', backgroundColor: 'var(--bg-secondary)', minHeight: '100vh' }}>
            <ProfileHeader restaurant={RESTAURANT_DATA} />
            <TableManager />

            {menuData.map((section) => (
                <MenuSection
                    key={section.id}
                    title={section.title}
                    products={section.products}
                    onProductClick={setSelectedProduct}
                />
            ))}

            {isBusinessOwner ? (
                <BusinessFloatingButton
                    onAddCategory={() => setShowCategoryModal(true)}
                    onAddProduct={() => setShowProductModal(true)}
                />
            ) : (
                <CartFloatingButton />
            )}

            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}

            {showCategoryModal && (
                <AddCategoryModal
                    onClose={() => setShowCategoryModal(false)}
                    onSave={(title) => addCategory(id, title)}
                />
            )}

            {showProductModal && (
                <AddProductModal
                    categories={menuData}
                    onClose={() => setShowProductModal(false)}
                    onSave={(categoryId, product) => addProduct(id, categoryId, product)}
                />
            )}
            {/* DEBUG INFO */}
            <div style={{ padding: '10px', background: '#eee', fontSize: '10px', wordBreak: 'break-all' }}>
                User: {JSON.stringify(user)} <br />
                Type: {user?.type} <br />
                IsOwner: {isBusinessOwner ? 'YES' : 'NO'}
            </div>
        </div>
    );
};

export default RestaurantProfile;
