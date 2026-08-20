import React, { useEffect, useRef, useState, useCallback } from 'react';
import './Butterflies.css';

const Butterflies = ({ wordId, onAllColored, isActive, butterflies, setButterflies }) => {
    const containerRef = useRef(null);
    const wordContainerRef = useRef(null);
    const [showStars, setShowStars] = useState(false);
    const audioRef = useRef(null);

    // Load audio file
    useEffect(() => {
        audioRef.current = new Audio('/audio/cling.mp3');
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    // Position each butterfly in a horizontal line
    const getButterflyPosition = (index) => {
        const total = 5; // Fixed to 5 butterflies
        const spacing = 100 / (total + 1);
        const position = (index + 1) * spacing;
        return {
            left: `${position}%`,
            top: '50%',
            '--delay': `${index * 0.1}s`,
            '--scale': 0.7 + (index * 0.05), // Slight scale variation
            '--z-index': 1000 + index, // Ensure proper stacking
        };
    };

    // Ensure we always have exactly 5 butterflies with distinct colors
    useEffect(() => {
        if (butterflies.length !== 5) {
            setButterflies([
                { id: 1, isColored: false, hue: 0, saturation: 100, lightness: 50 },    // Red
                { id: 2, isColored: false, hue: 120, saturation: 100, lightness: 50 },  // Green
                { id: 3, isColored: false, hue: 240, saturation: 100, lightness: 50 },  // Blue
                { id: 4, isColored: false, hue: 60, saturation: 100, lightness: 50 },   // Yellow
                { id: 5, isColored: false, hue: 300, saturation: 100, lightness: 50 },  // Purple
            ]);
        }
    }, [butterflies.length, setButterflies]);

    const playClickSound = useCallback(() => {
        if (audioRef.current) {
            audioRef.current.currentTime = 0; // Rewind to start
            audioRef.current.play().catch(e => console.log('Audio play failed:', e));
        }
    }, []);

    const handleButterflyClick = useCallback((id) => {
        if (!isActive || butterflies.find(b => b.id === id)?.isColored) return;

        // Play click sound
        playClickSound();

        // Update the clicked butterfly
        const updatedButterflies = butterflies.map(butterfly =>
            butterfly.id === id
                ? { ...butterfly, isColored: true }
                : butterfly
        );

        setButterflies(updatedButterflies);

        // Get the butterfly element
        const butterfly = document.getElementById(`butterfly-${wordId}-${id}`);
        if (!butterfly) return;

        // Get the position of the word container
        const wordContainer = wordContainerRef.current || document.querySelector('.word-image-container');
        const wordRect = wordContainer ? wordContainer.getBoundingClientRect() : null;
        const butterflyRect = butterfly.getBoundingClientRect();

        // Calculate direction to word (from top to bottom)
        const moveY = wordRect ? (wordRect.top + wordRect.height/2) - (butterflyRect.top + butterflyRect.height/2) : 300;

        // Apply 3D transform for pop-out effect
        butterfly.style.transform = `translate3d(0, ${moveY}px, 1000px) rotateY(360deg) scale(2)`;
        butterfly.style.opacity = '0';
        butterfly.style.transition = 'transform 1.2s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 1.2s ease';

        // Reset butterfly position after animation
        setTimeout(() => {
            if (butterfly) {
                butterfly.style.transition = 'all 0.5s ease';
                butterfly.style.transform = 'translate(-50%, -50%)';
                butterfly.style.opacity = '1';
            }
        }, 1200);
    }, [isActive, butterflies, wordId, setButterflies, playClickSound]);

    // Check if all butterflies are colored
    useEffect(() => {
        const allColored = butterflies.length === 5 && butterflies.every(b => b.isColored);
        if (allColored && isActive) {
            setShowStars(true);
            onAllColored?.();

            const timer = setTimeout(() => {
                setShowStars(false);
            }, 2000);

            return () => clearTimeout(timer);
        }
    }, [butterflies, isActive, onAllColored]);

    // Render stars for celebration
    const renderStars = () => {
        if (!showStars) return null;

        return (
            <div className="celebration-stars">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="star"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            '--star-delay': `${Math.random() * 1.5}s`,
                            '--star-size': `${Math.random() * 20 + 10}px`
                        }}
                    >
                        ✨
                    </div>
                ))}
            </div>
        );
    };

    return (
        <div className="butterflies-container" ref={containerRef}>
            {Array(5).fill().map((_, index) => {
                const butterfly = butterflies[index] || {};
                const style = {
                    ...getButterflyPosition(index),
                    '--hue': butterfly.hue,
                    '--saturation': `${butterfly.saturation}%`,
                    '--lightness': `${butterfly.lightness}%`
                };

                return (
                    <div
                        key={`${wordId}-${index + 1}`}
                        id={`butterfly-${wordId}-${index + 1}`}
                        className={`butterfly ${butterfly.isColored ? 'colored' : ''} ${isActive ? 'active' : ''}`}
                        onClick={() => handleButterflyClick(index + 1)}
                        style={style}
                    >
                        <img
                            src="/images/butterfly.png"
                            alt="Butterfly"
                            className="butterfly-image"
                        />
                    </div>
                );
            })}
            {renderStars()}
            <div className="word-container" ref={wordContainerRef} />
        </div>
    );
};

export default React.memo(Butterflies);
