import React from 'react';
import './CloudRain.css';

const CloudRain = () => {
    const raindrops = Array.from({ length: 15 }).map((_, i) => (
        <div key={i} className="raindrop" style={{'--i': i}}></div>
    ));

    return (
        <div className="rain-container">
            <div className="cloud">☁️</div>
            <div className="raindrops-container">{raindrops}</div>
            <div className="sad-face">😟</div>
            <div className="rain-text">Try once more.</div>
        </div>
    );
};

export default CloudRain;
