import React, { useState, useEffect, useCallback } from 'react';
import './PositiveReinforcement.css';

const randomInRange = (min, max) => Math.random() * (max - min) + min;

const STAR_EMOJIS = [
  '⭐', '🌟', '✨', '💫', '🌠', '🌈', '🎇', '🎆', '🎉', '🎊',
  '🎈', '🎁', '🎀', '🧸', '🦄', '🐶', '🐱', '🐭', '🐰', '🦊',
  '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔',
  '🐧', '🐦', '🐤', '🦆', '🦉', '🐝', '🦋', '🐌', '🐞', '🐙',
  '🦑', '🐠', '🐳', '🦈', '🐬', '🐆', '🐘', '🦒', '🦘', '🐿️',
  '🦔', '🦄', '🦚', '🦜', '🦢', '🦩', '🦝', '🦙', '🦛', '🦏',
  '🦒', '🦘', '🦡', '🦔', '🦦', '🦥', '🦨', '🦃', '🦚', '🦜',
  '🦢', '🦩', '🦝', '🦙', '🦛', '🦏', '🦒', '🦘', '🦡', '🦔',
  '🦦', '🦥', '🦨', '🦘', '🦃', '🦚', '🦜', '🦢', '🦩'
];

const STAR_COLORS = [
  '#ffeb3b', '#ffc107', '#ff9800', '#ff5722',
  'e91e63', '#9c27b0', '#673ab7', '#3f51b5',
  '#2196f3', '#00bcd4', '#009688', '#4caf50',
  '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107'
];

const RAINBOW_COLORS = [
  '#FF0000', '#FF7F00', '#FFFF00', '#00FF00',
  '#0000FF', '#4B0082', '#8B00FF'
];

const createRainbow = () => {
  const rainbow = [];
  const segments = 20;
  const width = 300;
  const height = 150;
  const centerX = 50; // percentage
  const startY = 20; // percentage

  for (let i = 0; i < segments; i++) {
    const progress = i / (segments - 1);
    const color = RAINBOW_COLORS[Math.floor(progress * (RAINBOW_COLORS.length - 1))];
    const segmentWidth = width * (1 - progress * 0.6);
    const segmentHeight = height * (1 - progress * 0.6);
    const left = centerX - segmentWidth / 2;
    const top = startY + (height - segmentHeight) / 2;

    rainbow.push({
      id: `rainbow-${i}-${Date.now()}`,
      left: `${left}%`,
      top: `${top}%`,
      width: `${segmentWidth}px`,
      height: `${segmentHeight}px`,
      borderColor: color,
      opacity: 0.7 - (progress * 0.5),
      delay: `${Math.random() * 0.5}s`,
      duration: `${3 + Math.random() * 2}s`
    });
  }

  return rainbow;
};

const PositiveReinforcement = ({ onClose }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [stars, setStars] = useState([]);
  const [rainbows, setRainbows] = useState([]);
  const [showSuper, setShowSuper] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const createStars = useCallback(() => {
    const starCount = 50;
    const newStars = [];

    for (let i = 0; i < starCount; i++) {
      const isFalling = Math.random() > 0.5;
      const isSpecial = Math.random() > 0.7;

      const baseSize = isSpecial ? randomInRange(50, 100) : randomInRange(40, 80);
      const size = isFalling ? baseSize * 0.8 : baseSize;

      const duration = isFalling ? randomInRange(2, 4) : randomInRange(4, 8);
      const delay = randomInRange(0, 1);
      const rotation = randomInRange(-30, 30);

      const specialEmojis = ['🎉', '🎊', '🎈', '🎁', '🎀', '🧸', '🦄', '🌈', '🌟', '✨', '💫', '🌠'];
      const emoji = isSpecial
        ? specialEmojis[Math.floor(Math.random() * specialEmojis.length)]
        : STAR_EMOJIS[Math.floor(Math.random() * STAR_EMOJIS.length)];

      newStars.push({
        id: `star-${Date.now()}-${i}`,
        left: `${randomInRange(0, 100)}%`,
        top: isFalling ? '-10%' : `${randomInRange(0, 100)}%`,
        size: `${size}px`,
        emoji,
        color: isFalling ? '#ffffff' : STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        duration: `${duration}s`,
        delay: `${delay}s`,
        rotation,
        opacity: isFalling ? 0.9 : randomInRange(0.8, 1),
        isSpecial,
        isFalling,
        endY: isFalling ? '110%' : '0%',
        zIndex: isSpecial ? 3 : (isFalling ? 1 : 2)
      });
    }

    setStars(newStars);

    setTimeout(() => {
      setRainbows(createRainbow());
    }, 300);
  }, []);

  useEffect(() => {
    createStars();

    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => {
        setIsVisible(false);
        if (onClose) onClose();
      }, 1000);
    }, 8000);

    const superTimer = setTimeout(() => {
      setShowSuper(true);
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearTimeout(superTimer);
    };
  }, [onClose, createStars]);

  const handleClose = () => {
    setIsExiting(true);
    setTimeout(() => {
      setIsVisible(false);
      if (onClose) onClose();
    }, 1000);
  };

  if (!isVisible) return null;

  return (
    <div className={`positive-reinforcement ${isExiting ? 'exiting' : ''}`}>
      <div className="stars-container">
        {stars.map((star) => (
          <span
            key={star.id}
            className={`star-emoji ${star.isSpecial ? 'special' : ''} ${star.isFalling ? 'falling' : ''}`}
            style={{
              '--size': star.size,
              '--color': star.color,
              '--duration': star.duration,
              '--delay': star.delay,
              '--rotation': `${star.rotation}deg`,
              '--opacity': star.opacity,
              '--z-index': star.zIndex,
              left: star.left,
              top: star.top,
              position: 'absolute',
              fontSize: star.size,
              color: star.color,
              opacity: star.opacity,
              zIndex: star.zIndex,
              transform: `translate(-50%, -50%) rotate(${star.rotation}deg)`
            }}
          >
            {star.emoji}
          </span>
        ))}

        {rainbows.map((rainbow) => (
          <div
            key={rainbow.id}
            className="rainbow-arc"
            style={{
              left: rainbow.left,
              top: rainbow.top,
              width: rainbow.width,
              height: rainbow.height,
              borderColor: rainbow.borderColor,
              opacity: rainbow.opacity,
              animationDelay: rainbow.delay,
              animationDuration: rainbow.duration,
            }}
          />
        ))}
      </div>

      {showSuper && (
        <div className="super-text">
          <span className="super-text-inner">Super! 🎉</span>
        </div>
      )}

      <button
        className="close-button"
        onClick={handleClose}
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  );
};

export default PositiveReinforcement;
