import React from 'react';
import './TreasureChest.css';

const TreasureChest = () => {
    const items = Array.from({ length: 20 }).map((_, i) => (
        <div key={i} className="item" style={{'--i': i}}>
            {i % 2 === 0 ? '🪙' : '🍬'}
        </div>
    ));

    return (
        <div className="chest-container">
            <div className="chest">🎁</div>
            <div className="items-container">{items}</div>
            <div className="sparkle-text">You found it!</div>
        </div>
    );
};

export default TreasureChest;
