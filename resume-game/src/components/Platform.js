import React from "react";

export const Platform = ({ body, color }) => {
	const width = body.bounds.max.x - body.bounds.min.x;
	const height = body.bounds.max.y - body.bounds.min.y;
	const x = body.position.x - width / 2;
	const y = body.position.y - height / 2;

	return (
		<div style={{
			position: "absolute",
			left: x,
			top: y,
			width,
			height,
			backgroundColor: color || "#654321",
		}} />
	);
};

export default Platform;
