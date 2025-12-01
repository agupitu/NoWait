import React from 'react';
import TopBar from '../components/TopBar';
import Promotions from '../components/Promotions';
import RestaurantCarousel from '../components/RestaurantCarousel';
import MapSection from '../components/MapSection';
import '../styles/Home.css';

const Home = ({ toggleTheme, currentTheme }) => {
    return (
        <div className="home-page">
            <TopBar toggleTheme={toggleTheme} currentTheme={currentTheme} />
            <div className="scroll-content">
                <Promotions />
                <RestaurantCarousel />
                <MapSection />
                {/* Add some padding at bottom for scrolling past bottom nav */}
                <div style={{ height: '80px' }}></div>
            </div>
        </div>
    );
};

export default Home;
