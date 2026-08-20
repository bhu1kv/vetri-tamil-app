import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './StoryPage.css';
import wordsData from '../data/words';
import NegativeReinforcement from './NegativeReinforcement';

const StoryPage = () => {
  const { letter } = useParams();
  const navigate = useNavigate();
  const audioRef = useRef(null);
  
  // Get the current letter's data
  const letterData = wordsData[letter] || { words: [] };
  const storyItem = letterData.words.find(item => item.type === 'story');
  
  // Find the index of the story in the words array
  const storyIndex = letterData.words.findIndex(item => item.type === 'story');
  const totalWords = letterData.words.length;
  const hasNext = storyIndex < totalWords - 1;
  const hasPrevious = storyIndex > 0;

  // Compute previous word before sentences to mirror sentence page conditions
  const sentencesIndex = letterData.words.findIndex(item => item.type === 'sentences');
  const prevWord = sentencesIndex > 0 ? letterData.words[sentencesIndex - 1] : null;

  // Reinforcement state
  const [showNegativeFeedback, setShowNegativeFeedback] = useState(false);

  // Handle navigation
  const handleNavigation = useCallback((direction) => {
    if (direction === 'next' && hasNext) {
      const nextItem = letterData.words[storyIndex + 1];
      if (nextItem.type === 'sentences') {
        navigate(`/word/${letter}/sentences`);
      } else if (nextItem.word) {
        navigate(`/word/${letter}/${encodeURIComponent(nextItem.word)}`);
      }
    } else if (direction === 'previous' && hasPrevious) {
      const prevItem = letterData.words[storyIndex - 1];
      if (prevItem.type === 'sentences') {
        navigate(`/word/${letter}/sentences`);
      } else if (prevItem.word) {
        navigate(`/word/${letter}/${encodeURIComponent(prevItem.word)}`);
      }
    }
  }, [hasNext, hasPrevious, letter, letterData.words, storyIndex, navigate]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' && hasNext) {
        handleNavigation('next');
      } else if (e.key === 'ArrowLeft' && hasPrevious) {
        handleNavigation('previous');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [hasNext, hasPrevious, handleNavigation]);

  if (!storyItem) {
    return (
      <div className="story-container">
        <div className="story-content">
          <h1>Story Not Found</h1>
          <button 
            onClick={() => navigate('/varnamala')}
            className="back-button"
          >
            Back to Consonants
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="story-container">
      <div className="story-content">
        <h1 className="story-title">{storyItem.title || 'சிறுகதை'}</h1>
        {storyItem.image && (
          <div className="story-image-wrapper" style={{ textAlign: 'center', marginBottom: '16px' }}>
            {(() => {
              // Build fallbacks for common placement/encoding differences
              const original = storyItem.image;
              const hasSpace = original.includes(' ');
              const toggledSpace = hasSpace ? original.replace(/ /g, '%20') : original.replace(/%20/g, ' ');
              const inImages = original.startsWith('/images/');
              const toggledFolder = inImages ? original.replace('/images/', '/') : original.replace('/', '/images/');
              const toggledFolderSpace = inImages
                ? toggledSpace.replace('/images/', '/')
                : toggledSpace.replace('/', '/images/');
              const candidates = Array.from(new Set([
                original,
                toggledSpace,
                toggledFolder,
                toggledFolderSpace,
              ])).filter(Boolean);

              // React element with fallback onError cycling candidates
              let idx = 0;
              return (
                <img
                  src={candidates[0]}
                  alt={storyItem.title || 'Story image'}
                  className="story-image"
                  style={{ width: '60%', maxWidth: '560px', height: 'auto', borderRadius: '8px' }}
                  onError={(e) => {
                    idx += 1;
                    if (idx < candidates.length) {
                      e.currentTarget.src = candidates[idx];
                    }
                  }}
                />
              );
            })()}
          </div>
        )}
        <div className="story-text">
          {storyItem.content && storyItem.content.map((line, index) => (
            <p 
              key={index} 
              className="story-line"
              onClick={() => storyItem.audio && audioRef.current && audioRef.current.play()}
              style={{ cursor: storyItem.audio ? 'pointer' : 'default' }}
            >
              {line}
            </p>
          ))}
        </div>
        
        {/* Navigation and back buttons removed for story page as requested */}
        
        {storyItem.audio && (
          <span 
            className="audio-mic"
            onClick={() => audioRef.current && audioRef.current.play()}
            role="button"
            aria-label="Play story audio"
            title="Play"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '44px',
              height: '44px',
              borderRadius: '22px',
              background: '#f3f4f6',
              color: '#111827',
              fontSize: '20px',
              cursor: 'pointer',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)',
              marginTop: '8px'
            }}
          >
            🎤
          </span>
        )}
        
        {storyItem.audio && (
          <audio 
            ref={audioRef} 
            src={storyItem.audio} 
            preload="auto"
          />
        )}
        <div className="word-actions" style={{ marginTop: '16px' }}>
          {(prevWord?.word?.startsWith('க') || prevWord?.word?.startsWith('ங') || prevWord?.word?.startsWith('த') || prevWord?.word?.startsWith('ப') || prevWord?.word?.startsWith('ச') || prevWord?.word?.startsWith('ம')) && (
            <button 
              onClick={() => setShowNegativeFeedback(true)}
              className="try-again-button"
            >
              Try Again
            </button>
          )}
          <button 
            onClick={() => navigate('/varnamala')}
          >
            Back to Consonants
          </button>
          {(prevWord?.word?.startsWith('க') || prevWord?.word?.startsWith('த') || prevWord?.word?.startsWith('ப') || prevWord?.word?.startsWith('ச') || prevWord?.word?.startsWith('ம')) && (
            <button 
              onClick={() => {
                if (audioRef.current) {
                  audioRef.current.play().catch(e => console.error('Error playing audio:', e));
                }
              }}
              className="audio-button"
              title="Well Done!"
            >
              🎉 Well Done!
            </button>
          )}
          {showNegativeFeedback && (
            <NegativeReinforcement 
              show={showNegativeFeedback}
              onClose={() => setShowNegativeFeedback(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default StoryPage;
