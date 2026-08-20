import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './WordSummaryPage.css';
import wordsData from '../data/words';

const WordSummaryPage = () => {
    const { letter } = useParams();
    const navigate = useNavigate();
    const letterData = wordsData[letter] || {};
    const words = letterData.words || [];

    const handleBackToWords = () => {
        navigate(`/word/${letter}`);
    };

    const handleBackToConsonants = () => {
        navigate('/varnamala');
    };

    return (
        <div className="summary-container">
            <h1 className="summary-title">Great Job!</h1>
            <div className="summary-content">
                <p>You've learned all the words starting with the letter <span className="tamil-letter">{letter}</span>:</p>
                <ul className="word-list">
                    {words.map((wordData, index) => (
                        <li key={index} className="word-item">
                            <span className="word">{wordData.word}</span>
                            {wordData.splitText && <span className="split-text">({wordData.splitText})</span>}
                        </li>
                    ))}
                </ul>
                <p>Practice these words and try to use them in sentences!</p>
            </div>
            <div className="button-group">
                <button 
                    onClick={handleBackToWords}
                    className="nav-button"
                >
                    ← Back to Words
                </button>
                <button 
                    onClick={handleBackToConsonants}
                    className="nav-button"
                >
                    ← Back to Consonants
                </button>
            </div>
        </div>
    );
};

export default WordSummaryPage;
