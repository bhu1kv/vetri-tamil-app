import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './WordPage.css';
import WordModal from './WordModal';
import wordsData from '../data/words.js';

// Import all new reinforcement components
import RocketBlastOff from './RocketBlastOff';
import MagicalRainbow from './MagicalRainbow';
import TreasureChest from './TreasureChest';
import AnimalHighFive from './AnimalHighFive';
import CloudRain from './CloudRain';
import PuzzlePiece from './PuzzlePiece';
import FallingStar from './FallingStar';
import DroopingIceCream from './DroopingIceCream';

// Helper to map component names from data file to actual components
const reinforcementComponents = {
    RocketBlastOff,
    MagicalRainbow,
    TreasureChest,
    AnimalHighFive,
    DroopingIceCream
};

const WordPage = () => {
    console.log('WordPage component rendering...');
    const { letter } = useParams();
    console.log('Current letter from URL:', letter);
    
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const [showVideo, setShowVideo] = useState(false);
    const [currentVideo, setCurrentVideo] = useState('');
    const [activeReinforcement, setActiveReinforcement] = useState(null);
    
    console.log('Loading data for letter:', letter);
    const letterData = wordsData[letter] || { words: [], reinforcements: {} };
    const { words, reinforcements } = letterData;
    console.log('Words found:', words.length);

    const negativeVideos = [
        '/videos/negative.mp4',
        '/videos/negative1.mp4',
        '/videos/negative2.mp4',
        '/videos/negative3.mp4',
        '/videos/negative4.mp4'
    ];

    const handleTryAgainClick = () => {
        const randomVideo = negativeVideos[Math.floor(Math.random() * negativeVideos.length)];
        setCurrentVideo(randomVideo);
        setShowVideo(true);
    };

    const handleVideoEnd = () => {
        setShowVideo(false);
    };

    const handleOverlayClick = (e) => {
        if (e.target === e.currentTarget) {
            setShowVideo(false);
        }
    };

    const handleScreenClick = (e) => {
        if (e.target.closest('.word-card') || e.target.closest('.modal-overlay') || 
            e.target.closest('.back-button') || e.target.closest('.try-again-button')) {
            return;
        }

        if (e.clientX > window.innerWidth / 2) {
            setActiveReinforcement('positive');
            setTimeout(() => setActiveReinforcement(null), 5000);
        } else {
            setActiveReinforcement('negative');
            setTimeout(() => setActiveReinforcement(null), 4000);
        }
    };

{{ ... }}
        if (!activeReinforcement) return null;

        const componentName = reinforcements[activeReinforcement];
        const Component = reinforcementComponents[componentName];

        return Component ? <Component /> : null;

    const renderReinforcement = () => {
        if (!activeReinforcement) return null;
        const componentName = reinforcements[activeReinforcement];
        const Component = reinforcementComponents[componentName];
        return Component ? <Component /> : null;
    };

    React.useEffect(() => {
        if (words.length > 0) {
            // Navigate to the first item (could be word or instruction)
            const firstItem = words[0];
            if (firstItem?.type === 'instruction') {
                navigate(`/word/${letter}/instructions`);
            } else if (firstItem?.word) {
                navigate(`/word/${letter}/${encodeURIComponent(firstItem.word)}`);
            }
        }
        }
    }, [letter, words, navigate]);

    if (words.length === 0) {
        return (
            <div className="word-page-container">
                <h2>No words found for this letter.</h2>
                <button onClick={() => navigate('/varnamala')} className="back-button">Back to Letters</button>
            </div>
        );
    }

    console.log('Rendering main return...');
                                    maxHeight: '100%',
                                    objectFit: 'contain',
                                    outline: 'none',
                                    pointerEvents: 'none',
                                    WebkitUserSelect: 'none',
                                    userSelect: 'none',
                                    background: 'transparent'
                                }}
                            />
                        </div>
                    </div>
                </div>
            )}

            <div className="no-words-message">
                <h2>Click on any consonant to hear its sound</h2>
            </div>
            
            {/* Bottom buttons container - with more explicit styling */}
            <div style={{
                position: 'fixed',
                bottom: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '20px',
                zIndex: 1000,
                padding: '15px',
                backgroundColor: 'rgba(255,255,255,0.9)',
                borderRadius: '10px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                border: '2px solid #e0e0e0'
            }}>
                <button 
                    onClick={handleTryAgainClick}
                    style={{
                        padding: '12px 24px',
                        background: '#f44336',
                        color: 'white',
                        border: 'none',
                        borderRadius: '25px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                    }}
                >
                    Try Again
                </button>
                <button 
                    onClick={() => navigate('/varnamala')}
                    style={{
                        padding: '12px 24px',
                        background: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '25px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
                    }}
                >
                    ← Back to Consonants
                </button>
            </div>
        </div>
    );
};

export default WordPage;
