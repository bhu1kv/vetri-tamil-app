import React from 'react';
import './PuzzlePiece.css';

const PuzzlePiece = () => {
    return (
        <div className="puzzle-container">
            <div className="piece-a">🧩</div>
            <div className="piece-b">🚫</div>
            <div className="puzzle-text">Hmm, not yet.</div>
        </div>
    );
};

export default PuzzlePiece;
