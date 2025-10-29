import React from 'react';

export const GameOverPanel = ({ visible, onRestart }) => {
  if (!visible) return null;
  return (
    <div className="resume-overlay">
      <div className="resume-modal">
        <div className="resume-header">
          <h2 style={{ margin: 0 }}>Game Over</h2>
        </div>
        <div className="resume-body">
          <p>You fell into a gap — restart the level?</p>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={onRestart}>Restart Level</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameOverPanel;
