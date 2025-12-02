import React from 'react';
import { Star, MapPin, Clock } from 'lucide-react';
import '../../styles/ProfileHeader.css';

const ProfileHeader = ({ restaurant }) => {
    if (!restaurant) return null;

    return (
        <div className="profile-header">
            <div className="header-image" style={{ backgroundImage: `url(${restaurant.image})` }}>
                <div className="overlay"></div>
                <div className="header-content">
                    <h1>{restaurant.name}</h1>
                    <div className="header-meta">
                        <div className="meta-item">
                            <Star size={16} fill="#ffcc00" color="#ffcc00" />
                            <span>{restaurant.rating} ({restaurant.reviews} reseñas)</span>
                        </div>
                        <div className="meta-item">
                            <Clock size={16} />
                            <span>{restaurant.time}</span>
                        </div>
                    </div>
                    <p className="category">{restaurant.category}</p>
                </div>
            </div>
        </div>
    );
};

export default ProfileHeader;
