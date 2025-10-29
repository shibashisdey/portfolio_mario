import Matter from 'matter-js';
import React from 'react';
import Player from '../components/Player.jsx';
import Platform from '../components/Platform.jsx';
import resumeData from '../assets/resume.json';

export default function createLevel(engine) {
  const world = engine.world;
  const WORLD_WIDTH = 3200;

  const player = Matter.Bodies.rectangle(150, 300, 50, 50, { label: 'player' });

  // ground
  const grounds = [Matter.Bodies.rectangle(WORLD_WIDTH/2, 590, WORLD_WIDTH, 40, { isStatic: true, label: 'ground_0' })];

  // platforms
  const platforms = [
    Matter.Bodies.rectangle(600, 450, 240, 20, { isStatic: true }),
    Matter.Bodies.rectangle(1000, 380, 200, 20, { isStatic: true }),
    Matter.Bodies.rectangle(1500, 420, 300, 20, { isStatic: true }),
    Matter.Bodies.rectangle(2000, 360, 240, 20, { isStatic: true }),
    Matter.Bodies.rectangle(2500, 420, 300, 20, { isStatic: true }),
  ];

  const pickups = [];
  // personal projects
  (resumeData.personal_projects || []).forEach((p, i) => {
    const x = 600 + i * 500;
    pickups.push({ key: `personal_${i}`, body: Matter.Bodies.circle(x, 340, 14, { isStatic: true, isSensor: true, label: `pickup_personal_${i}` }) });
  });

  // professional projects
  (resumeData.professional_projects || []).forEach((p, i) => {
    const x = 800 + i * 600;
    pickups.push({ key: `professional_${i}`, body: Matter.Bodies.circle(x, 500, 14, { isStatic: true, isSensor: true, label: `pickup_professional_${i}` }) });
  });

  Matter.World.add(world, [player, ...grounds, ...platforms, ...pickups.map(p => p.body)]);

  const ents = {
    physics: { engine },
    player: { body: player, color: '#e34b4b', renderer: <Player /> }
  };

  grounds.forEach((g, i) => { ents[`ground_${i}`] = { body: g, color: '#6b4a2b', renderer: <Platform /> }; });
  platforms.forEach((p, i) => { ents[`platform_${i}`] = { body: p, color: '#6b4a2b', renderer: <Platform /> }; });
  pickups.forEach(p => { ents[`pickup_${p.key}`] = { body: p.body, key: p.key, color: 'gold', renderer: <Platform /> }; });

  return { entities: ents, worldWidth: WORLD_WIDTH };
}
