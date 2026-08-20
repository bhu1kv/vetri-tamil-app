import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './InstructionsPage.css';
import wordsData from '../data/words';

const PreKInstructions = () => {
  const navigate = useNavigate();
  const { letter } = useParams();

  const handleContinue = () => {
    const letterData = wordsData[letter] || { words: [] };
    const firstWord = letterData.words?.find(w => w.word)?.word;
    if (firstWord) {
      navigate(`/word/${letter}/${encodeURIComponent(firstWord)}`);
    } else {
      navigate('/varnamala');
    }
  };

  return (
    <div className="instructions-container">
      <div className="instructions-card">
        <h1>வழிமுறைகள்</h1>
        <ul>
          <li style={{listStyle: 'none'}}>
            வார்த்தைகளின் தொடக்கத்தில் “க” என்ற எழுத்து இருக்கும் சில வார்த்தைகள் இங்கே உள்ளன
          </li>
        </ul>
        <button className="continue-button" onClick={handleContinue}>Continue</button>
      </div>
    </div>
  );
};

export default PreKInstructions;
