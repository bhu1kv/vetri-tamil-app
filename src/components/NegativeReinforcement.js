import React, { useState, useEffect } from 'react';
import './NegativeReinforcement.css';

const SAD_EMOJIS = ['😢', '😭', '😞', '😔', '😟', '🙁', '☹️', '😕', '😣', '😖', '😫', '😩'];
const EMOJIS_COUNT = 30;

const NegativeReinforcement = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 8000); // Increased to 8 seconds to match the longest animation
    
    return () => clearTimeout(timer);
  }, [onClose]);

  // Generate random emojis with random positions and animations
  const renderEmojis = () => {
    return Array.from({ length: EMOJIS_COUNT }).map((_, index) => {
      const emoji = SAD_EMOJIS[Math.floor(Math.random() * SAD_EMOJIS.length)];
      const size = Math.random() * 60 + 40; // Increased size: Random between 40px and 100px
      const duration = Math.random() * 3 + 5; // Increased duration: Random between 5s and 8s
      const delay = Math.random() * 1.5; // Slightly reduced max delay to 1.5s
      const left = Math.random() * 100; // Random horizontal position
      const top = Math.random() * 100; // Random vertical position
      const opacity = Math.random() * 0.5 + 0.5; // Random opacity between 0.5 and 1
      
      return (
        <div 
          key={index}
          className="sad-emoji"
          style={{
            '--size': `${size}px`,
            '--duration': `${duration}s`,
            '--delay': `${delay}s`,
            '--left': `${left}%`,
            '--top': `${top}%`,
            '--opacity': opacity,
            '--rotation': `${Math.random() * 360}deg`,
            '--scale': Math.random() * 0.5 + 0.5
          }}
        >
          {emoji}
        </div>
      );
    });
  };

  if (!isVisible) return null;

  return (
    <div className="negative-reinforcement">
      <div className="emoji-container">
        {renderEmojis()}
      </div>
      <div className="message">Oops! Try again!</div>
    </div>
  );
};

export default NegativeReinforcement;
