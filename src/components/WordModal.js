import React from 'react';
import './WordModal.css';

const WordModal = ({ word, image, onClose }) => {
    if (!word) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <img src={image} alt={word} className="modal-image" />
                <h2 className="modal-word">{word}</h2>
                <button className="close-button" onClick={onClose}>Close</button>
            </div>
        </div>
    );
};

export default WordModal;
