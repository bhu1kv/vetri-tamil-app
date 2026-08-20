import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './SingleWordPage.css';
import './Sentences.css';
import wordsData from '../data/words.js';
import Butterflies from './Butterflies';

const SingleWordPage = () => {
    // All hooks must be called at the top level
    const { letter, word, index } = useParams();
    const navigate = useNavigate();

    // State hooks
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [showVideo, setShowVideo] = useState(false);
    const [currentVideo, setCurrentVideo] = useState('');
    const [showTryAgain, setShowTryAgain] = useState(false);
    const videoRef = useRef(null);
    
    // List of available reward videos
    const rewardVideos = React.useMemo(() => [
        '/videos/positive.mp4',
        '/videos/positive1.mp4',
        '/videos/positive2.mp4',
    ], []);

    // List of available negative feedback videos
    const negativeVideos = React.useMemo(() => [
        '/videos/negative.mp4',
        '/videos/negative1.mp4',
        '/videos/negative2.mp4',
        '/videos/negative3.mp4',
        '/videos/negative4.mp4'
    ], []); // Empty dependency array means this is only created once
    const [butterflies, setButterflies] = useState([
        { id: 1, isColored: false, hue: 280 },
        { id: 2, isColored: false, hue: 300 },
        { id: 3, isColored: false, hue: 320 },
        { id: 4, isColored: false, hue: 340 },
        { id: 5, isColored: false, hue: 0 },
    ]);

    // Get the current word data
    const letterData = wordsData[letter] || { words: [] };
    const allWords = React.useMemo(() => letterData.words || [], [letterData.words]);
    
    // Find the current word or instruction
    const currentItem = allWords.find((w, idx) => {
        // Match regular word or instruction page
        return (w && w.word === word) || 
               (w && w.type === 'instruction' && (word === 'instructions' || idx.toString() === word));
    });
    
    const wordIndex = allWords.findIndex((w, idx) => {
        // Match regular word or instruction page by index
        return (w && w.word === word) || 
               (w && w.type === 'instruction' && (word === 'instructions' || idx.toString() === word));
    });
    
    const hasNext = wordIndex < allWords.length - 1;
    const hasPrevious = wordIndex > 0;

    // Debug logs
    console.log('Letter:', letter);
    console.log('Word:', word);
    console.log('Word data:', currentItem);
    console.log('Word index:', wordIndex);
    console.log('All words:', allWords);

    // Handle navigation
    const navigateToWord = useCallback((direction) => {

        let newIndex = direction === 'next' ? wordIndex + 1 : wordIndex - 1;

        // Special case: If we're on an instruction page, find the next non-instruction word
        if (currentItem?.type === 'instruction' && direction === 'next') {
            // Find the first word (non-instruction, non-story) after the current position
            for (let i = wordIndex + 1; i < allWords.length; i++) {
                const item = allWords[i];
                if (!item.type && item.word) {
                    navigate(`/word/${letter}/${encodeURIComponent(item.word)}`);
                    return;
                }
            }
            // If no word found, go to the first word in the list
            const firstWord = allWords.find(item => !item.type && item.word);
            if (firstWord) {
                navigate(`/word/${letter}/${encodeURIComponent(firstWord.word)}`);
            }
            return;
        }

        // Find next/previous item that exists
        while (newIndex >= 0 && newIndex < allWords.length) {
            const nextItem = allWords[newIndex];
            
            // Handle instruction pages
            if (nextItem?.type === 'instruction') {
                navigate(`/word/${letter}/instructions`);
                return;
            }
            
            // Handle story pages
            if (nextItem?.type === 'story') {
                navigate(`/word/${letter}/story`);
                return;
            }
            
            // Handle regular word pages
            if (nextItem?.word) {
                navigate(`/word/${letter}/${encodeURIComponent(nextItem.word)}`);
                return;
            }
            
            direction === 'next' ? newIndex++ : newIndex--;
        }

        // If we need to change sections
        const letters = Object.keys(wordsData);
        const currentLetterIndex = letters.indexOf(letter);

        if (direction === 'next' && newIndex >= allWords.length) {
            // Check if there's a story in the current section
            const hasStory = allWords.some(item => item.type === 'story');
            if (hasStory) {
                navigate(`/word/${letter}/story`);
                return;
            }
            
            // Find next non-empty section
            for (let i = currentLetterIndex + 1; i < letters.length; i++) {
                const nextLetter = letters[i];
                const nextWords = (wordsData[nextLetter]?.words || []).filter(w => w?.word);
                if (nextWords.length > 0) {
                    navigate(`/word/${nextLetter}/${encodeURIComponent(nextWords[0].word)}`);
                    return;
                }
            }
        }
        else if (direction === 'previous' && newIndex < 0) {
            // Find previous non-empty section
            for (let i = currentLetterIndex - 1; i >= 0; i--) {
                const prevLetter = letters[i];
                const prevWords = (wordsData[prevLetter]?.words || []).filter(w => w?.word);
                if (prevWords.length > 0) {
                    const lastWord = prevWords[prevWords.length - 1];
                    navigate(`/word/${prevLetter}/${encodeURIComponent(lastWord.word)}`);
                    return;
                }
            }
        }
    }, [letter, wordIndex, allWords, navigate]);

    // Handle image load
    const handleImageLoad = useCallback(() => {
        setIsImageLoaded(true);
    }, []);

    // Handle audio playback
    const playAudio = useCallback((audioPath) => {
        if (!audioPath) {
            console.warn('No audio path provided');
            return;
        }
        try {
            const audio = new Audio(process.env.PUBLIC_URL + audioPath);
            audio.play().catch(error => {
                console.error('Error playing audio:', error);
            });
            return audio;
        } catch (error) {
            console.error('Error creating audio element:', error);
        }
    }, []);

    // Image error handler is now handled inline with the onError prop

    // Reset butterflies when word changes
    useEffect(() => {
        setButterflies(prev => prev.map(b => ({ ...b, isColored: false })));
    }, [word, letter]);
    
    // Handle well done button click
    const handleWellDoneClick = useCallback(() => {
        // Select a random video from the array
        const randomVideo = rewardVideos[Math.floor(Math.random() * rewardVideos.length)];
        
        // Set the video and show the player
        setCurrentVideo(randomVideo);
        setShowVideo(true);
    }, [rewardVideos]);

    // Handle try again button click
    const handleTryAgainClick = useCallback(() => {
        // Select a random negative feedback video
        const randomVideo = negativeVideos[Math.floor(Math.random() * negativeVideos.length)];
        
        // Set the video and show the player
        setCurrentVideo(randomVideo);
        setShowVideo(true);
        
        // Hide the try again button after clicking
        setShowTryAgain(false);
    }, [negativeVideos]);
    
    // Handle video end with fade out
    const handleVideoEnd = useCallback(() => {
        const videoPopup = document.querySelector('.video-popup');
        if (videoPopup) {
            videoPopup.style.animation = 'fadeOut 0.5s forwards';
            setTimeout(() => {
                setShowVideo(false);
            }, 500);
        } else {
            setShowVideo(false);
        }
    }, []);
    
    // Close video when clicking outside
    const handleOverlayClick = useCallback((e) => {
        if (e.target === e.currentTarget) {
            setShowVideo(false);
            if (videoRef.current) {
                videoRef.current.pause();
            }
        }
    }, []);

    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowRight' && hasNext) {
                navigateToWord('next');
            } else if (e.key === 'ArrowLeft' && hasPrevious) {
                navigateToWord('previous');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [hasNext, hasPrevious, navigateToWord]);

    // Error boundary state
    const [hasErrorState, setHasErrorState] = useState(false);

    // Error boundary effect
    useEffect(() => {
        const errorHandler = (error) => {
            console.error('Error in SingleWordPage:', error);
            setHasErrorState(true);
        };

        // Add error event listener
        window.addEventListener('error', errorHandler);
        
        // Cleanup
        return () => {
            window.removeEventListener('error', errorHandler);
        };
    }, []);

    // Error boundary fallback UI
    if (hasErrorState) {
        return (
            <div className="error-fallback" style={{ padding: '20px', textAlign: 'center' }}>
                <h2>Oops! Something went wrong.</h2>
                <p>There was an error loading this word. Please try again.</p>
                <button 
                    onClick={() => window.location.reload()} 
                    style={{
                        padding: '8px 16px',
                        marginTop: '10px',
                        backgroundColor: '#4CAF50',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Reload Page
                </button>
            </div>
        );
    }

    // If word not found
    if (!currentItem) {
        // Check if this is an instruction page request
        if (word === 'instructions') {
            const instructionItem = allWords.find(w => w?.type === 'instruction');
            if (instructionItem) {
                return (
                    <div className="instructions-page">
                        <h1>{instructionItem.title}</h1>
                        <p>{instructionItem.content}</p>
                        <button 
                            onClick={() => {
                                // Find the first word after the instruction
                                const firstWord = allWords.find(w => w?.word);
                                if (firstWord) {
                                    navigate(`/word/${letter}/${encodeURIComponent(firstWord.word)}`);
                                }
                            }}
                            className="continue-button"
                        >
                            Continue
                        </button>
                    </div>
                );
            }
        }
        
        return (
            <div className="word-not-found">
                <h2>Word not found</h2>
                <p>Could not find: {word || 'Unknown word'}</p>
                <button onClick={() => navigate('/varnamala')} className="back-button">
                    ← Back to Consonants
                </button>
            </div>
        );
    }

    // Handle sentences type content
    if (currentItem.type === 'sentences') {
        const sentences = currentItem.content;
        const currentIndex = index ? parseInt(index) - 1 : 0;
        const currentSentence = sentences[currentIndex];
        const hasNextSentence = currentIndex < sentences.length - 1;
        const hasPrevSentence = currentIndex > 0;

        // Show sentence in word page format
        return (
            <div className="word-page">
                <div className="word-content">
                    <div className="word-display">
                        <h1 className="word-text">{currentSentence.text}</h1>
                        <div className="word-image-container">
                            <img 
                                src={currentSentence.image} 
                                alt={currentSentence.text}
                                className={`word-image ${isImageLoaded ? 'loaded' : ''}`}
                                onLoad={handleImageLoad}
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = '/images/placeholder.png';
                                }}
                            />
                        </div>
                        <div className="audio-container" onClick={() => playAudio(currentSentence.audio)}>
                            <span className="audio-icon">🔊</span>
                            <span className="audio-text">Play Audio</span>
                        </div>
                    </div>

                    <div className="butterflies-container">
                        <Butterflies 
                            count={5} 
                            butterflies={butterflies}
                            setButterflies={setButterflies}
                        />
                    </div>

                    <div className="navigation-buttons">
                        <button 
                            className={`nav-button ${!hasPrevSentence ? 'disabled' : ''}`}
                            onClick={() => hasPrevSentence && navigate(`/word/${letter}/sentences/${currentIndex}`)}
                            disabled={!hasPrevSentence}
                        >
                            ← முந்தையது
                        </button>
                        <span className="page-indicator">
                            {currentIndex + 1} / {sentences.length}
                        </span>
                        <button 
                            className="nav-button"
                            onClick={() => {
                                if (hasNextSentence) {
                                    navigate(`/word/${letter}/sentences/${currentIndex + 2}`);
                                } else {
                                    // Go back to consonants when done with all sentences
                                    navigate('/varnamala');
                                }
                            }}
                        >
                            {hasNextSentence ? 'அடுத்தது →' : 'முடிந்தது'}
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="single-word-page">
            <div className={`single-word-container ${isImageLoaded ? 'content-visible' : 'content-hidden'}`}>
                <div className="word-content">
                    {/* Butterflies */}
                    <div className="butterflies-section">
                        <Butterflies
                            wordId={word}
                            isActive={true}
                            butterflies={butterflies}
                            setButterflies={setButterflies}
                        />
                    </div>

                    {/* Word Image */}
                    <div 
                        className="word-image-container"
                        onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            return false;
                        }}
                        onMouseDown={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            return false;
                        }}
                        style={{
                            pointerEvents: 'auto',
                            cursor: 'default'
                        }}
                    >
                        <img
                            src={process.env.PUBLIC_URL + currentItem.image}
                            alt={currentItem.word}
                            className="word-image"
                            onLoad={handleImageLoad}
                            style={{ 
                                opacity: isImageLoaded ? 1 : 0,
                                pointerEvents: 'none',
                                userSelect: 'none',
                                WebkitUserSelect: 'none',
                                msUserSelect: 'none',
                                MozUserSelect: 'none'
                            }}
                            draggable="false"
                            onContextMenu={(e) => {
                                e.preventDefault();
                                return false;
                            }}
                        />
                    </div>

                    {/* Word Text */}
                    {isImageLoaded && (
                        <div className="word-text-container">
                            <h1
                                className="word-text"
                                onClick={() => playAudio(currentItem.audio)}
                                style={{ cursor: 'pointer' }}
                            >
                                {currentItem.word}
                            </h1>
                            {currentItem.splitText && (
                                <div
                                    className="split-text"
                                    onClick={() => playAudio(currentItem.splitTextAudio)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {currentItem.splitText}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="word-navigation">
                        <button
                            onClick={() => navigateToWord('previous')}
                            disabled={!hasPrevious}
                            className="nav-button"
                        >
                            ← Previous
                        </button>
                        <div className="word-position">
                            {wordIndex + 1} / {allWords.length}
                        </div>
                        <button
                            onClick={() => navigateToWord('next')}
                            disabled={!hasNext}
                            className="nav-button"
                        >
                            Next →
                        </button>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="word-actions">
                        <button 
                            onClick={handleTryAgainClick}
                            className="try-again-button"
                        >
                            Try Again
                        </button>
                        <button
                            onClick={() => navigate('/varnamala')}
                            className="back-button"
                        >
                            ← Back to Consonants
                        </button>
                        <button 
                            onClick={handleWellDoneClick}
                            className="well-done-button"
                        >
                            Well Done
                        </button>
                        
                        {/* Video Popup */}
                        {showVideo && (
                            <div className="video-popup-overlay" onClick={handleOverlayClick}>
                                <div className="video-popup">
                                    <div style={{
                                        position: 'relative',
                                        width: '100%',
                                        height: '100%',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        backgroundColor: 'transparent',
                                        background: 'none',
                                        border: 'none',
                                        outline: 'none',
                                        boxShadow: 'none'
                                    }}>
                                        {currentVideo ? (
                                            <div style={{
                                                position: 'relative',
                                                width: '100%',
                                                height: '100%',
                                                display: 'flex',
                                                justifyContent: 'center',
                                                alignItems: 'center'
                                            }}>
                                                <video 
                                                    ref={videoRef}
                                                    src={process.env.PUBLIC_URL + currentVideo}
                                                    onEnded={handleVideoEnd}
                                                    autoPlay
                                                    playsInline
                                                    disablePictureInPicture
                                                    disableRemotePlayback
                                                    style={{
                                                        maxWidth: '100%',
                                                        maxHeight: '100%',
                                                        objectFit: 'contain',
                                                        outline: 'none',
                                                        pointerEvents: 'none',
                                                        WebkitUserSelect: 'none',
                                                        userSelect: 'none',
                                                        background: 'transparent',
                                                        mixBlendMode: 'screen'
                                                    }}
                                                    controls={false}
                                                    controlsList="nodownload noplaybackrate nofullscreen"
                                                />
                                            </div>
                                        ) : (
                                            <div style={{
                                                color: 'white',
                                                textAlign: 'center',
                                                padding: '20px',
                                                backgroundColor: 'rgba(0,0,0,0.5)',
                                                borderRadius: '10px'
                                            }}>
                                                <p>Loading video...</p>
                                            </div>
                                        )}
                                    </div>
                                    <button 
                                        className="close-video" 
                                        onClick={() => {
                                            setShowVideo(false);
                                            if (videoRef.current) {
                                                videoRef.current.pause();
                                            }
                                        }}
                                    >
                                        ×
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleWordPage;
