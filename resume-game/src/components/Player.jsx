import React from "react";

export const Player = ({ body, color }) => {
  const width = 50, height = 50;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;

  return (
    <div className="player-entity" style={{
      position: "absolute",
      left: x,
      top: y,
      width,
      height,
      backgroundColor: color || "#e34b4b",
      borderRadius: 8,
      boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
      border: "2px solid rgba(0,0,0,0.25)"
    }} />
  );
};

export default Player;
