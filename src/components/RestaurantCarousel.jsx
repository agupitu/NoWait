import React from 'react';
import { Star, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/RestaurantCarousel.css';

const restaurants = [
    {
        id: 1,
        name: 'El Sabor Auténtico',
        rating: 4.8,
        time: '15 min',
        category: 'Comida mexicana tradicional',
        image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 2,
        name: 'Bella Italia',
        rating: 4.5,
        time: '25 min',
        category: 'Auténtica pasta y pizza',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    },
    {
        id: 3,
        name: 'Burger Palace',
        rating: 4.2,
        time: '10 min',
        category: 'Hamburguesas gourmet',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    }
];

const RestaurantCarousel = () => {
    return (
        <div className="carousel-section">
            <div className="section-header">
                <h2>Restaurantes Destacados</h2>
                <p>Desliza para ver más opciones</p>
            </div>
            <div className="carousel-container">
                {restaurants.map((rest) => (
                    <Link to={`/restaurant/${rest.id}`} key={rest.id} className="restaurant-card" style={{ textDecoration: 'none' }}>
                        <div className="card-image" style={{ backgroundImage: `url(${rest.image})` }}></div>
                        <div className="card-content">
                            <h3>{rest.name}</h3>
                            <div className="card-meta">
                                <div className="rating">
                                    <Star size={14} fill="#ffcc00" color="#ffcc00" />
                                    <span>({rest.rating})</span>
                                </div>
                                <span className="separator">•</span>
                                <div className="time">
                                    <Clock size={14} />
                                    <span>{rest.time}</span>
                                </div>
                            </div>
                            <p className="category">{rest.category}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RestaurantCarousel;
