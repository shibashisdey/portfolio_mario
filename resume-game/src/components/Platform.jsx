import React from "react";

export const Platform = ({ body, color }) => {
  const width = body.bounds.max.x - body.bounds.min.x;
  const height = body.bounds.max.y - body.bounds.min.y;
  const x = body.position.x - width / 2;
  const y = body.position.y - height / 2;

  const isCircle = !!body.circleRadius;

  const baseStyle = {
    position: "absolute",
    left: x,
    top: y,
    width: isCircle ? (body.circleRadius * 2) : width,
    height: isCircle ? (body.circleRadius * 2) : height,
    backgroundColor: color || (isCircle ? "gold" : "#654321"),
    borderRadius: isCircle ? "50%" : 6,
    boxShadow: isCircle ? "0 6px 18px rgba(255,200,50,0.35)" : "0 6px 12px rgba(0,0,0,0.25)",
    border: isCircle ? "2px solid rgba(255,215,0,0.9)" : "1px solid rgba(0,0,0,0.2)",
  };

  const className = isCircle ? 'pickup-entity' : (width > 1000 ? 'platform-entity ground-visual' : 'platform-entity');

  return (
    <div className={className} style={baseStyle} />
  );
};

export default Platform;
