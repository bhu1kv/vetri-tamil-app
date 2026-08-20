import React from 'react';
import './DroopingIceCream.css';

const DroopingIceCream = () => {
    return (
        <div className="drooping-ice-cream-container">
            <div className="ice-cream-droop">
                <div className="scoop-droop"></div>
                <div className="cone-droop"></div>
            </div>
            <div className="oh-no-text">Oh no!</div>
        </div>
    );
};

export default DroopingIceCream;
