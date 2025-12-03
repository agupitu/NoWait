import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const storedUser = localStorage.getItem('currentUser');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    // useEffect removed as initialization is now synchronous

    const register = (type, data) => {
        const newUser = { ...data, type, id: Date.now() };
        console.log('Registering user:', newUser);

        // Simulate separate databases
        const dbKey = type === 'consumer' ? 'db_consumers' : 'db_businesses';
        const existingUsers = JSON.parse(localStorage.getItem(dbKey) || '[]');

        // Check if email exists
        if (existingUsers.some(u => u.email === data.email)) {
            throw new Error('El correo electrónico ya está registrado.');
        }

        // Save to "database"
        const updatedUsers = [...existingUsers, newUser];
        localStorage.setItem(dbKey, JSON.stringify(updatedUsers));

        // Set session
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        setUser(newUser);
        console.log('User set in state:', newUser);
        return newUser;
    };

    const loginWithGoogle = (type) => {
        // Simulate Google Login
        const mockGoogleUser = {
            name: 'Usuario Google',
            email: `google_${Date.now()}@gmail.com`,
            googleId: `gid_${Date.now()}`,
            photoUrl: 'https://via.placeholder.com/150'
        };
        return register(type, mockGoogleUser);
    };

    const logout = () => {
        localStorage.removeItem('currentUser');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, register, loginWithGoogle, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
