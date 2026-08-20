import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './InstructionsPage.css';

const PreSentencesKaInstructions = () => {
  const navigate = useNavigate();
  const { letter } = useParams();

  const handleContinue = () => {
    // Go directly to the first sentence
    navigate(`/word/${letter}/sentences/1`);
  };

  return (
    <div className="instructions-container">
      <div className="instructions-card">
        <h1>வழிமுறைகள்</h1>
        <ul>
          <li style={{listStyle: 'none'}}>
            கொடுக்கப்பட்ட மாதிரி வாக்கியங்களில் இருந்து குழந்தையை உங்களுக்குப் பின் மீண்டும் வாக்கியங்களைச் சொல்லுங்கள்
          </li>
        </ul>
        <button className="continue-button" onClick={handleContinue}>Continue</button>
      </div>
    </div>
  );
};

export default PreSentencesKaInstructions;
