import React from 'react';
import { User, Bell, Moon, Sun } from 'lucide-react';
import '../styles/TopBar.css';

const TopBar = ({ toggleTheme, currentTheme }) => {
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
                <button className="icon-btn user-btn">
                    <User size={20} />
                </button>
            </div>
        </div>
    );
};

export default TopBar;
