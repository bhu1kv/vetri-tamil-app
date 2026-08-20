import React, { useState, useCallback, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './SentencePage.css';
import Butterflies from './Butterflies';
import wordsData from '../data/words';
const SentencePage = () => {
    const navigate = useNavigate();
    const { letter, index } = useParams();
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    // Remove unused state
    const [allButterfliesColored, setAllButterfliesColored] = useState(false); // eslint-disable-line no-unused-vars
    const [butterflies, setButterflies] = useState([
        { id: 1, isColored: false, hue: 0, saturation: 100, lightness: 50 },
        { id: 2, isColored: false, hue: 120, saturation: 100, lightness: 50 },
        { id: 3, isColored: false, hue: 240, saturation: 100, lightness: 50 },
        { id: 4, isColored: false, hue: 60, saturation: 100, lightness: 50 },
        { id: 5, isColored: false, hue: 300, saturation: 100, lightness: 50 },
    ]);
    
    const isActive = true; // Simplified since we don't need to update this state
    const [sentence, setSentence] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const wordId = 'sentence-1'; // Unique ID for this sentence page

    // Get sentence data
    useEffect(() => {
        if (!letter) {
            // If no letter is provided, use default sentence
            setSentence({
                text: 'காலைல கோழி கூவும்',
                audio: '/audio/sentence1.mp3',
                image: '/images/koli.png',
                currentIndex: 0,
                total: 1,
                hasNext: false,
                hasPrevious: false
            });
            setIsLoading(false);
            return;
        }
        
        const letterData = wordsData[letter] || { words: [] };
        const sentencesData = letterData.words.find(item => item.type === 'sentences');
        
        if (sentencesData?.content?.length > 0) {
            const sentenceIndex = index ? parseInt(index) - 1 : 0;
            const currentSentence = sentencesData.content[sentenceIndex];
            if (currentSentence) {
                setSentence({
                    ...currentSentence,
                    currentIndex: sentenceIndex,
                    total: sentencesData.content.length,
                    hasNext: sentenceIndex < sentencesData.content.length - 1,
                    hasPrevious: sentenceIndex > 0
                });
            }
        } else {
            // Fallback to default sentence if no sentences found
            setSentence({
                text: 'காலைல கோழி கூவும்',
                audio: '/audio/sentence1.mp3',
                image: '/images/koli.png',
                currentIndex: 0,
                total: 1,
                hasNext: false,
                hasPrevious: false
            });
        }
        setIsLoading(false);
    }, [letter, index]);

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

    const handleSentenceClick = () => {
        playAudio(sentence.audio);
    };

    const navigateToSentence = useCallback((direction) => {
        if (!sentence) return;
        
        const currentLetter = letter || 'க'; // Default to 'க' if no letter is provided
        const newIndex = direction === 'next' 
            ? sentence.currentIndex + 2 
            : sentence.currentIndex;
            
        navigate(`/word/${currentLetter}/sentence/${newIndex}`);
    }, [sentence, letter, navigate]);

    const handleBackToConsonants = useCallback(() => {
        navigate('/consonants');
    }, [navigate]);

    const handlePreviousClick = useCallback(() => {
        if (sentence?.hasPrevious) {
            navigateToSentence('previous');
        }
    }, [sentence, navigateToSentence]);

    const handleNextClick = useCallback(() => {
        if (sentence?.hasNext) {
            navigateToSentence('next');
        } else {
            navigate('/consonants');
        }
    }, [sentence, navigateToSentence, navigate]);

    const handleImageLoad = () => {
        setIsImageLoaded(true);
    };

    return (
        <div className="sentence-page">
            <div className="butterflies-section">
                <Butterflies 
                    wordId={wordId}
                    butterflies={butterflies}
                    setButterflies={setButterflies}
                    isActive={isActive}
                />
            </div>

            <div className="sentence-content">
                {isLoading ? (
                    <div>Loading...</div>
                ) : sentence ? (
                    <>
                        <div className="sentence-image-container">
                            <img 
                                src={process.env.PUBLIC_URL + sentence.image} 
                                alt={sentence.text}
                                className={`sentence-image ${isImageLoaded ? 'loaded' : ''}`}
                                onLoad={handleImageLoad}
                                onError={(e) => {
                                    console.error('Error loading image:', sentence.image);
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>

                        <div 
                            className="sentence-text"
                            onClick={handleSentenceClick}
                            style={{ cursor: 'pointer' }}
                        >
                            {sentence.text}
                        </div>
                        
                        <div className="sentence-position">
                            {sentence.currentIndex + 1} / {sentence.total}
                        </div>
                    </>
                ) : (
                    <div className="sentence-not-found">
                        <h2>Sentence not found</h2>
                        <p>Could not find the requested sentence.</p>
                    </div>
                )}

                <div className="sentence-navigation">
                    <button 
                        className="nav-button"
                        onClick={handleBackToConsonants}
                    >
                        Back to Consonants
                    </button>
                    <div className="nav-buttons">
                        <button 
                            className="nav-button"
                            onClick={handlePreviousClick}
                            disabled={!sentence?.hasPrevious}
                        >
                            Previous
                        </button>
                        <button 
                            className="nav-button"
                            onClick={handleNextClick}
                            disabled={!sentence?.hasNext}
                        >
                            {sentence?.hasNext ? 'Next' : 'Finish'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SentencePage;
