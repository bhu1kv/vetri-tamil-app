import React from 'react';
import { useNavigate } from 'react-router-dom';
import './TamilVarnamalaPage.css';
import wordsData from '../data/words';

const TamilVarnamalaPage = () => {
    const consonants = [
        // First row
        'க', 'ங', 'ச', 'ஞ', 'ட', 'ண',
        // Second row
        'ந', 'த', 'ப', 'ம', 'ய', 'ர',
        // Third row
        'ல', 'வ', 'ழ', 'ள', 'ற', 'ன',
        // Fourth row (Grantha letters)
        'ஷ', 'ஸ', 'ஜ', 'ஹ', 'க்ஷ'
    ];
    const navigate = useNavigate();

    const handleLetterClick = (letter) => {
        console.log('Clicked letter:', letter);
        const letterData = wordsData[letter];
        console.log('Letter data:', letterData);

        if (letterData && letterData.words && letterData.words.length > 0) {
            console.log('Words found:', letterData.words);
            
            // Check if there's an instruction page for this letter
            const hasInstruction = letterData.words.some(w => w && w.type === 'instruction');
            
            if (hasInstruction) {
                // Navigate to the instruction page first
                navigate(`/word/${letter}/instructions`);
            } else {
                // If no instruction page, navigate to the first word
                const firstWord = letterData.words.find(w => w && w.word);
                if (firstWord) {
                    navigate(`/word/${letter}/${encodeURIComponent(firstWord.word)}`);
                }
            }
        } else {
            console.error('No words found for letter:', letter);
        }
    };

    return (
        <div className="varnamala-container">
            <div className="consonants-section">
                <h2>Mei Ezhuthukkal (Consonants)</h2>
                <div className="consonants-grid">
                    {consonants.map(consonant => (
                        <button key={consonant} className="consonant-button" onClick={() => handleLetterClick(consonant)}>{consonant}</button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TamilVarnamalaPage;
