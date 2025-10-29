// src/components/Player.js
import { useEffect } from "react";

export const Player = ({ body, color }) => {
  const width = 50, height = 50;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;

  return (
    <div style={{
      position: "absolute",
      left: x,
      top: y,
      width,
      height,
      backgroundColor: color || "red",
    }} />
  );
};
