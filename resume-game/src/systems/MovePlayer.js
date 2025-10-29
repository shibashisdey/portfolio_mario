import Matter from "matter-js";

// Simple keyboard tracker (persists across calls)
if (!globalThis.__resume_game_keys) {
	globalThis.__resume_game_keys = {};
	window.addEventListener("keydown", (e) => { globalThis.__resume_game_keys[e.key] = true; });
	window.addEventListener("keyup", (e) => { globalThis.__resume_game_keys[e.key] = false; });
}

export const MovePlayer = (entities, { time }) => {
	const keys = globalThis.__resume_game_keys;
	const physics = entities.physics;
	if (!physics || !physics.engine) return entities;

	const engine = physics.engine;
	const player = entities.player;
	if (!player || !player.body) {
		Matter.Engine.update(engine, time.delta);
		return entities;
	}

	const body = player.body;

	// Horizontal movement
	const speed = 6; // pixels per frame approx
	let vx = 0;
	if (keys.ArrowLeft || keys.a) vx = -speed;
	if (keys.ArrowRight || keys.d) vx = speed;

	// Apply velocity directly for snappy controls
	Matter.Body.setVelocity(body, { x: vx, y: body.velocity.y });

	// Jump - simple grounded check based on small downward ray: if velocity y ~ 0 or touching a block
	const canJump = Math.abs(body.velocity.y) < 1.2;
	if ((keys.ArrowUp || keys.w || keys[" "]) && canJump) {
		Matter.Body.setVelocity(body, { x: body.velocity.x, y: -14 });
	}

	Matter.Engine.update(engine, time.delta);

	return entities;
};

export default MovePlayer;
