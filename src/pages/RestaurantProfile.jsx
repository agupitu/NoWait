import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Utensils, MapPin } from 'lucide-react';
import '../styles/RestaurantProfile.css';

const RestaurantProfile = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const tableData = location.state?.tableData;

    if (!tableData) {
        return (
            <div className="profile-page error">
                <h2>No se encontró información de la mesa</h2>
                <button onClick={() => navigate('/scanner')} className="primary-button">
                    Escanear nuevamente
                </button>
            </div>
        );
    }

    return (
        <div className="profile-page">
            <div className="success-banner">
                <CheckCircle size={48} color="#4cd964" />
                <h1>¡Mesa Habilitada!</h1>
                <p>Ya puedes realizar tus pedidos</p>
            </div>

            <div className="restaurant-card">
                <div className="restaurant-header">
                    <div className="restaurant-icon">
                        <Utensils size={24} />
                    </div>
                    <div>
                        <h2>{tableData.restaurantName}</h2>
                        <span className="status-badge">Abierto</span>
                    </div>
                </div>

                <div className="table-info">
                    <div className="info-item">
                        <span className="label">Mesa</span>
                        <span className="value">{tableData.tableId}</span>
                    </div>
                    <div className="info-item">
                        <span className="label">Ubicación</span>
                        <span className="value">Salón Principal</span>
                    </div>
                </div>

                <div className="action-buttons">
                    <button className="menu-button" onClick={() => navigate('/')}>
                        Ver Menú Digital
                    </button>
                    <button className="waiter-button">
                        Llamar al Mozo
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RestaurantProfile;
