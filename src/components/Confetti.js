import React from 'react';
import './Confetti.css';

const Confetti = () => {
    const confetti = Array.from({ length: 100 }).map((_, i) => (
        <div key={i} className="confetti-piece" style={{'--i': i}}></div>
    ));

    return <div className="confetti-container">{confetti}</div>;
};

export default Confetti;
