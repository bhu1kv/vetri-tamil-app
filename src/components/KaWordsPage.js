import React from 'react';
import { useNavigate } from 'react-router-dom';
import wordsData from '../data/words';
import './KaWordsPage.css';

const KaWordsPage = () => {
    const navigate = useNavigate();
    
    // Get all words starting with 'க'
    const kaWords = [];
    
    // Loop through all letters to find words starting with 'க'
    Object.values(wordsData).forEach(letterData => {
        if (letterData.words) {
            letterData.words.forEach(wordObj => {
                if (wordObj.word.startsWith('க')) {
                    kaWords.push(wordObj);
                }
            });
        }
    });

    const handleWordClick = (word) => {
        // Navigate to the word's detail page if needed
        // For now, just log the word
        console.log('Selected word:', word);
    };

    return (
        <div className="ka-words-container">
            <h1>க-வில் தொடங்கும் சொற்கள்</h1>
            <div className="ka-words-grid">
                {kaWords.map((wordObj, index) => (
                    <div 
                        key={index} 
                        className="ka-word-card"
                        data-word={wordObj.word}
                        onClick={() => handleWordClick(wordObj.word)}
                    >
                        <div className="word-display">
                            <span className="tamil-word">{wordObj.word}</span>
                            {wordObj.splitText && (
                                <span className="split-text">{wordObj.splitText}</span>
                            )}
                        </div>
                        {wordObj.image && (
                            <div className="word-image">
                                <img 
                                    src={wordObj.image} 
                                    alt={wordObj.word}
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            </div>
                        )}
                        {wordObj.audio && (
                            <audio>
                                <source src={wordObj.audio} type="audio/mpeg" />
                                Your browser does not support the audio element.
                            </audio>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default KaWordsPage;
