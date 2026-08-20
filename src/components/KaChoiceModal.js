import React from 'react';
import './InstructionsPage.css';
import './KaChoiceModal.css';

const KaChoiceModal = ({ onClose, onChooseWord, onChooseSentences, onChooseStory }) => {
  return (
    <div className="ka-modal-overlay" onClick={onClose}>
      <div className="ka-modal-card instructions-card" onClick={(e) => e.stopPropagation()}>
        <h1>வழிமுறைகள்</h1>
        <ul>
          <li style={{listStyle: 'none'}}>தயவுசெய்து ஒன்றைத் தேர்ந்தெடுக்கவும்</li>
        </ul>
        <div className="ka-modal-actions">
          <button className="continue-button" onClick={onChooseWord}>சொல்</button>
          <button className="continue-button" onClick={onChooseSentences}>வாக்கியம்</button>
          <button className="continue-button" onClick={onChooseStory}>கதை</button>
        </div>
        <button className="ka-modal-close" onClick={onClose} aria-label="Close">✕</button>
      </div>
    </div>
  );
};

export default KaChoiceModal;
