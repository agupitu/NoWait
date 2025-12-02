import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Bell, Moon, Sun, LogOut } from 'lucide-react';
import '../styles/TopBar.css';

const TopBar = ({ toggleTheme, currentTheme }) => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [showMenu, setShowMenu] = useState(false);

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };

    const handleLogout = () => {
        logout();
        setShowMenu(false);
    };

    return (
        <div className="top-bar">
            <div className="logo-container">
                <div className="logo-icon">
                    <span role="img" aria-label="utensils">🍴</span>
                </div>
                <div className="app-name">
                    <h1>FoodScan</h1>
                    <p>¡Ordena fácil y rápido!</p>
                </div>
            </div>
            <div className="actions">
                <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle Dark Mode">
                    {currentTheme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                </button>
                <button className="icon-btn">
                    <Bell size={20} />
                </button>
                <div style={{ position: 'relative' }}>
                    <button className="icon-btn user-btn" onClick={toggleMenu}>
                        {user ? (
                            <img
                                src={user.photoUrl || "https://via.placeholder.com/40"}
                                alt="Profile"
                                style={{ width: '100%', height: '100%', borderRadius: '12px', objectFit: 'cover' }}
                            />
                        ) : (
                            <User size={20} />
                        )}
                    </button>
                    {showMenu && (
                        <div className="profile-menu">
                            {user ? (
                                <>
                                    <div className="menu-header">
                                        <p className="user-name">{user.name}</p>
                                        <p className="user-email">{user.email}</p>
                                        <span className="user-badge">{user.type === 'consumer' ? 'Consumidor' : 'Local'}</span>
                                    </div>
                                    <button className="menu-item logout" onClick={handleLogout}>
                                        <LogOut size={16} /> Cerrar Sesión
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button className="menu-item" onClick={() => { setShowMenu(false); navigate('/register/consumer'); }}>
                                        Registrarse como Consumidor
                                    </button>
                                    <button className="menu-item" onClick={() => { setShowMenu(false); navigate('/register/business'); }}>
                                        Registrarse como Local Gastronómico
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TopBar;
