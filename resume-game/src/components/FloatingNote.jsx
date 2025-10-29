import React from 'react';

// Simple in-world note. Props:
// - body: { position: { x, y } }
// - text: string or JSX
// - key: unique key
export const FloatingNote = ({ body, text }) => {
  if (!body || !body.position) return null;
  const x = body.position.x;
  const y = body.position.y;

  return (
    <div className="floating-note" style={{ left: x, top: y }}>
      <div className="floating-note-inner">
        {typeof text === 'string' ? <div>{text}</div> : text}
      </div>
    </div>
  );
};

export default FloatingNote;
