import React from 'react';
import { useNavigate } from 'react-router-dom';
import './InstructionsPage.css';

const InstructionsPage = () => {
    const navigate = useNavigate();

    const handleContinue = () => {
        navigate('/varnamala');
    };

    return (
        <div className="instructions-container">
            <div className="instructions-card">
                <h1>📖 பெற்றோர்களுக்கான வழிமுறைகள்</h1>
                <ul>
                    <li>1. இந்தப் பொருளை உங்கள் குழந்தையுடன் பயன்படுத்தி, சொற்களை தெளிவாகச் சொல்ல உதவுங்கள்.</li>
                    <li>2. இந்தப் பொருளில் உள்ள சொற்கள் முக்கியமான 10 மெய் ஒலிகளைப் பயிற்சி செய்ய உதவும்.</li>
                    <li>3. இந்தப் பொருளில் உள்ள ஒவ்வொரு சொல்லுக்கும், குழந்தை சரியாக உச்சரிக்க 5 முறை முயற்சி செய்ய வாய்ப்பு கொடுக்கப்பட்டுள்ளது.</li>
                    <li>4. குழந்தை சொற்களை தெளிவாக சொன்னாலும், சரியாக இல்லாமல் சொன்னாலும், அதற்கேற்ற மாதிரி படம் காட்டும் உதவியும், ஒலி கேட்கும் உதவியும் கொடுக்கப்பட்டுள்ளது. அதை எப்போது பயன்படுத்துவது என்பதைப் பெற்றோர் தான் கட்டுப்படுத்த முடியும்.</li>
                    <li>5. இந்தப் பொருளை வீட்டில் பயன்படுத்தும்போது, பேச்சு மொழி நிபுணர் கற்றுக் கொடுத்த தூண்டல் முறைகளை தயவுசெய்து பின்பற்றுங்கள்.</li>
                </ul>
                <button className="continue-button" onClick={handleContinue}>Continue</button>
            </div>
        </div>
    );
};

export default InstructionsPage;
