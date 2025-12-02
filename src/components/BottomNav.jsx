import React from 'react';
import { Home, Search, QrCode, ClipboardList, User } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/BottomNav.css';

const BottomNav = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isActive = (path) => location.pathname === path;

    return (
        <div className="bottom-nav">
            <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
                <Home size={24} />
                <span>Inicio</span>
            </Link>
            <button className="nav-item">
                <Search size={24} />
                <span>Buscar</span>
            </button>
            <div className="nav-item qr-container">
                <button
                    className="qr-button"
                    onClick={() => navigate('/scanner')}
                    aria-label="Escanear QR"
                >
                    <QrCode size={28} color="white" />
                </button>
            </div>
            <button className="nav-item">
                <ClipboardList size={24} />
                <span>Pedidos</span>
            </button>
            <button className="nav-item">
                <User size={24} />
                <span>Perfil</span>
            </button>
        </div>
    );
};

export default BottomNav;
