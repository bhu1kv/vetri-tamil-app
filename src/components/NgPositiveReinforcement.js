import React, { useEffect, useState } from 'react';
import './NgPositiveReinforcement.css';

const NgPositiveReinforcement = ({ onClose }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      onClose && onClose();
    }, 8000);
    return () => clearTimeout(t);
  }, [onClose]);

  if (!visible) return null;

  return (
    <div className="ng-pr-overlay">
      <div className="ng-pr-stage">
        <div className="ng-bear">
          <img src={process.env.PUBLIC_URL + '/images/karadi.png'} alt="Clapping Bear" className="ng-bear-img" />
          <div className="ng-paw left">👏</div>
          <div className="ng-paw right">👏</div>
        </div>
        <div className="ng-pr-text">Perfect!</div>
        <div className="ng-confetti">
          {Array.from({ length: 80 }).map((_, i) => (
            <span key={i} className="piece" style={{
              '--x': Math.random() * 100 + '%',
              '--d': (Math.random() * 4 + 4) + 's',
              '--r': (Math.random() * 360) + 'deg',
              backgroundColor: `hsl(${Math.floor(Math.random()*360)}, 90%, 60%)`
            }} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NgPositiveReinforcement;
