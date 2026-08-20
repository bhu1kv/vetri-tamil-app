import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './InstructionsPage.css';

const PostSentencesInstructions = () => {
  const navigate = useNavigate();
  const { letter } = useParams();

  const handleContinue = () => {
    // After these instructions, go to story if available; otherwise back to varnamala
    navigate(`/word/${letter}/story`);
  };

  return (
    <div className="instructions-container">
      <div className="instructions-card">
        <h1>வழிமுறைகள்</h1>
        <ul>
          <li style={{listStyle: 'none'}}>
            கொடுக்கப்பட்டுள்ள மாதிரிக் கதையை உங்கள் குழந்தைக்குச் சொல்லி,அதிலிருந்து கேள்விகளைக் கேட்டு, வாக்கியங்களில் பதிலளிக்க குழந்தையை ஊக்குவிக்கவும்
          </li>
        </ul>
        <button className="continue-button" onClick={handleContinue}>Continue</button>
      </div>
    </div>
  );
};

export default PostSentencesInstructions;
