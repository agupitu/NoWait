import React from 'react';
import { Home, Search, QrCode, ClipboardList, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/BottomNav.css';

const BottomNav = () => {
    const navigate = useNavigate();

    return (
        <div className="bottom-nav">
            <button className="nav-item active" onClick={() => navigate('/')}>
                <Home size={24} />
                <span>Inicio</span>
            </button>
            <button className="nav-item">
                <Search size={24} />
                <span>Buscar</span>
            </button>
            <div className="nav-item qr-container">
                <button className="qr-button" onClick={() => navigate('/scanner')}>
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
