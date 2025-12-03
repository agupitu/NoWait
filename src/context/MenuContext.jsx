import React, { createContext, useState, useContext, useEffect } from 'react';

const MenuContext = createContext();

export const useMenu = () => useContext(MenuContext);

// Initial Mock Data to populate if empty
const INITIAL_MENU_DATA = {
    1: [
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
                    reviews: []
                },
                {
                    id: 102,
                    name: 'Guacamole & Chips',
                    price: 8.50,
                    description: 'Guacamole fresco hecho al momento con totopos caseros.',
                    image: 'https://images.unsplash.com/photo-1604542031656-707069f76266?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                    rating: 4.7,
                    reviews: []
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
                    rating: 4.6,
                    reviews: []
                }
            ]
        }
    ]
};

export const MenuProvider = ({ children }) => {
    const [menus, setMenus] = useState(() => {
        const storedMenus = localStorage.getItem('menus');
        return storedMenus ? JSON.parse(storedMenus) : INITIAL_MENU_DATA;
    });

    useEffect(() => {
        localStorage.setItem('menus', JSON.stringify(menus));
    }, [menus]);

    const getMenu = (restaurantId) => {
        return menus[restaurantId] || [];
    };

    const addCategory = (restaurantId, title) => {
        setMenus(prev => {
            const restaurantMenu = prev[restaurantId] || [];
            const newCategory = {
                id: Date.now(),
                title,
                products: []
            };
            return {
                ...prev,
                [restaurantId]: [...restaurantMenu, newCategory]
            };
        });
    };

    const addProduct = (restaurantId, categoryId, product) => {
        setMenus(prev => {
            const restaurantMenu = prev[restaurantId] || [];
            const updatedMenu = restaurantMenu.map(category => {
                if (category.id === parseInt(categoryId)) {
                    return {
                        ...category,
                        products: [...category.products, { ...product, id: Date.now(), rating: 0, reviews: [] }]
                    };
                }
                return category;
            });
            return {
                ...prev,
                [restaurantId]: updatedMenu
            };
        });
    };

    return (
        <MenuContext.Provider value={{ getMenu, addCategory, addProduct }}>
            {children}
        </MenuContext.Provider>
    );
};
