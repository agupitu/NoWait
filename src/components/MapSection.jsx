import React from 'react';
import { MapPin } from 'lucide-react';
import '../styles/MapSection.css';

const MapSection = () => {
    return (
        <div className="map-section">
            <div className="section-header">
                <h2>Restaurantes Cercanos</h2>
                <p>Encuentra opciones cerca de ti</p>
            </div>
            <div className="map-container">
                {/* Placeholder Map Image - Using a generic map background */}
                <div className="map-placeholder" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80)' }}>
                    <div className="user-location-pin">
                        <MapPin size={20} fill="#ff3b30" color="#ff3b30" />
                        <div className="pin-label">Tu ubicación</div>
                    </div>

                    {/* Mock Pins */}
                    <div className="place-pin" style={{ top: '30%', left: '40%' }}>
                        <div className="pin-score">4.8</div>
                    </div>
                    <div className="place-pin" style={{ top: '60%', left: '70%' }}>
                        <div className="pin-score">4.5</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MapSection;
