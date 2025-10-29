import Matter from 'matter-js';
import React from 'react';
import Player from '../components/Player.jsx';
import Platform from '../components/Platform.jsx';

// Create a level: add bodies to the engine's world and return an entities map
export function createLevel(engine) {
  const world = engine.world;
  const WORLD_WIDTH = 3200;

  // player
  const player = Matter.Bodies.rectangle(150, 300, 50, 50, { label: 'player' });

  // Create ground segments with gaps
  const grounds = [];
  // ground segments: [xCenter, width]
  const groundSegments = [
    [400, 800],
    [1200, 500],
    [1800, 600],
    [2500, 800]
  ];
  groundSegments.forEach(([x, w], i) => {
    grounds.push(Matter.Bodies.rectangle(x, 590, w, 40, { isStatic: true, label: `ground_${i}` }));
  });

  // platforms
  const platforms = [
    Matter.Bodies.rectangle(500, 450, 240, 20, { isStatic: true }),
    Matter.Bodies.rectangle(900, 380, 200, 20, { isStatic: true }),
    Matter.Bodies.rectangle(1400, 420, 300, 20, { isStatic: true }),
    Matter.Bodies.rectangle(2000, 360, 240, 20, { isStatic: true }),
    Matter.Bodies.rectangle(2600, 420, 300, 20, { isStatic: true })
  ];

  // pickups
  const pickups = [
    { key: 'summary', body: Matter.Bodies.circle(520, 410, 14, { isStatic: true, isSensor: true, label: 'pickup_summary' }) },
    { key: 'experience', body: Matter.Bodies.circle(950, 350, 14, { isStatic: true, isSensor: true, label: 'pickup_experience' }) },
    { key: 'skills', body: Matter.Bodies.circle(1500, 380, 14, { isStatic: true, isSensor: true, label: 'pickup_skills' }) },
    { key: 'contact', body: Matter.Bodies.circle(2700, 480, 14, { isStatic: true, isSensor: true, label: 'pickup_contact' }) }
  ];

  Matter.World.add(world, [player, ...grounds, ...platforms, ...pickups.map(p => p.body)]);

  const ents = {
    physics: { engine },
    player: { body: player, color: '#e34b4b', renderer: <Player /> }
  };

  // add ground entities
  grounds.forEach((g, i) => {
    ents[`ground_${i}`] = { body: g, color: '#6b4a2b', renderer: <Platform /> };
  });

  // add platforms
  platforms.forEach((p, i) => {
    ents[`platform_${i}`] = { body: p, color: '#6b4a2b', renderer: <Platform /> };
  });

  // pickups
  pickups.forEach(p => {
    ents[`pickup_${p.key}`] = { body: p.body, key: p.key, color: 'gold', renderer: <Platform /> };
  });

  return { entities: ents, worldWidth: WORLD_WIDTH };
}

// export default createLevel;
// import Matter from 'matter-js';
// import React from 'react';
// import Player from '../components/Player.jsx';
// import Platform from '../components/Platform.jsx';

// // Create a level: add bodies to the engine's world and return an entities map
// export function createLevel(engine) {
//   const world = engine.world;
//   const WORLD_WIDTH = 3200;

//   // player
//   const player = Matter.Bodies.rectangle(150, 300, 50, 50, { label: 'player' });

//   // Create ground segments with gaps
//   const grounds = [];
//   // ground segments: [xCenter, width]
//   const groundSegments = [
//     [400, 800],
//     [1200, 500],
//     [1800, 600],
//     [2500, 800]
//   ];
//   groundSegments.forEach(([x, w], i) => {
//     grounds.push(Matter.Bodies.rectangle(x, 590, w, 40, { isStatic: true, label: `ground_${i}` }));
//   });

//   // platforms
//   const platforms = [
//     Matter.Bodies.rectangle(500, 450, 240, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(900, 380, 200, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(1400, 420, 300, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(2000, 360, 240, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(2600, 420, 300, 20, { isStatic: true })
//   ];

//   // pickups
//   const pickups = [
//     { key: 'summary', body: Matter.Bodies.circle(520, 410, 14, { isStatic: true, isSensor: true, label: 'pickup_summary' }) },
//     { key: 'experience', body: Matter.Bodies.circle(950, 350, 14, { isStatic: true, isSensor: true, label: 'pickup_experience' }) },
//     { key: 'skills', body: Matter.Bodies.circle(1500, 380, 14, { isStatic: true, isSensor: true, label: 'pickup_skills' }) },
//     { key: 'contact', body: Matter.Bodies.circle(2700, 480, 14, { isStatic: true, isSensor: true, label: 'pickup_contact' }) }
//   ];

//   Matter.World.add(world, [player, ...grounds, ...platforms, ...pickups.map(p => p.body)]);

//   const ents = {
//     physics: { engine },
//     player: { body: player, color: '#e34b4b', renderer: <Player /> }
//   };

//   // add ground entities
//   grounds.forEach((g, i) => {
//     ents[`ground_${i}`] = { body: g, color: '#6b4a2b', renderer: <Platform /> };
//   });

//   // add platforms
//   platforms.forEach((p, i) => {
//     ents[`platform_${i}`] = { body: p, color: '#6b4a2b', renderer: <Platform /> };
//   });

//   // pickups
//   pickups.forEach(p => {
//     ents[`pickup_${p.key}`] = { body: p.body, key: p.key, color: 'gold', renderer: <Platform /> };
//   });

//   return { entities: ents, worldWidth: WORLD_WIDTH };
// }

// export default createLevel;

// import Matter from 'matter-js';
// import React from 'react';

// // Create a level: add bodies to the engine's world and return an entities map
// export function createLevel(engine) {
//   const world = engine.world;
//   const WORLD_WIDTH = 3200;

//   // player
//   const player = Matter.Bodies.rectangle(150, 300, 50, 50, { label: 'player' });

//   // Create ground segments with gaps
//   const grounds = [];
//   // ground segments: [xCenter, width]
//   const groundSegments = [
//     [400, 800],
//     [1200, 500],
//     [1800, 600],
//     [2500, 800]
//   ];
//   groundSegments.forEach(([x, w], i) => {
//     grounds.push(Matter.Bodies.rectangle(x, 590, w, 40, { isStatic: true, label: `ground_${i}` }));
//   });

//   // platforms
//   const platforms = [
//     Matter.Bodies.rectangle(500, 450, 240, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(900, 380, 200, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(1400, 420, 300, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(2000, 360, 240, 20, { isStatic: true }),
//     Matter.Bodies.rectangle(2600, 420, 300, 20, { isStatic: true })
//   ];

//   // pickups
//   const pickups = [
//     { key: 'summary', body: Matter.Bodies.circle(520, 410, 14, { isStatic: true, isSensor: true, label: 'pickup_summary' }) },
//     { key: 'experience', body: Matter.Bodies.circle(950, 350, 14, { isStatic: true, isSensor: true, label: 'pickup_experience' }) },
//     { key: 'skills', body: Matter.Bodies.circle(1500, 380, 14, { isStatic: true, isSensor: true, label: 'pickup_skills' }) },
//     { key: 'contact', body: Matter.Bodies.circle(2700, 480, 14, { isStatic: true, isSensor: true, label: 'pickup_contact' }) }
//   ];

//   Matter.World.add(world, [player, ...grounds, ...platforms, ...pickups.map(p => p.body)]);

//   const ents = {
//     physics: { engine },
//     player: { body: player, color: '#e34b4b', renderer: React.createElement(require('../components/Player.jsx').default) }
//   };

//   // add ground entities
//   grounds.forEach((g, i) => {
//     ents[`ground_${i}`] = { body: g, color: '#6b4a2b', renderer: React.createElement(require('../components/Platform.jsx').default) };
//   });

//   // add platforms
//   platforms.forEach((p, i) => {
//     ents[`platform_${i}`] = { body: p, color: '#6b4a2b', renderer: React.createElement(require('../components/Platform.jsx').default) };
//   });

//   // pickups
//   pickups.forEach(p => {
//     ents[`pickup_${p.key}`] = { body: p.body, key: p.key, color: 'gold', renderer: React.createElement(require('../components/Platform.jsx').default) };
//   });

//   return { entities: ents, worldWidth: WORLD_WIDTH };
// }

// export default createLevel;
