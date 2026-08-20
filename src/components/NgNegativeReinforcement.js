import React, { useEffect, useState } from 'react';
import './NgNegativeReinforcement.css';

const NgNegativeReinforcement = ({ onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      onClose && onClose();
    }, 6000);
    return () => clearTimeout(t);
  }, [onClose]);

  if (!visible) return null;

  return (
    <div className="ng-nr-overlay">
      <div className="ng-nr-stage">
        <div className="ng-bear">
          <img src={process.env.PUBLIC_URL + '/images/karadi.png'} alt="Nodding Bear No" className="ng-bear-img" />
          <div className="ng-head-overlay" />
        </div>
        <div className="ng-nr-text">No, no... try again!</div>
        <div className="ng-bubbles">
          {Array.from({ length: 30 }).map((_, i) => (
            <span key={i} className="bubble" style={{
              '--x': Math.random() * 100 + '%',
              '--d': (Math.random() * 3 + 4) + 's',
              backgroundColor: `hsla(${Math.floor(Math.random()*60)}, 90%, 70%, .7)`
            }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NgNegativeReinforcement;
