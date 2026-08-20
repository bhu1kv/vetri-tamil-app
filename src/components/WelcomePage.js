import React from 'react';
import { useNavigate } from 'react-router-dom';
import './WelcomePage.css';

const WelcomePage = () => {
    const navigate = useNavigate();

    const handleButtonClick = () => {
        navigate('/register');
    };

    return (
        <div className="welcome-container">
            <div className="mascot">👋🐵</div>
            <div className="bubble b1"></div>
            <div className="bubble b2"></div>
            <div className="bubble b3"></div>
            <div className="title-container">
                <h1 className="main-title">வெற்றி – Vetri App</h1>
                <p className="subtitle">Learning Made Joyful</p>
            </div>
            <button className="login-register-button" onClick={handleButtonClick}>
                Login / Register
            </button>
        </div>
    );
};

export default WelcomePage;