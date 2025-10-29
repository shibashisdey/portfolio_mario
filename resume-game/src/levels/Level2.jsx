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

  // platforms (scatter)
  const platforms = [
    Matter.Bodies.rectangle(600, 450, 240, 20, { isStatic: true }),
    Matter.Bodies.rectangle(1000, 380, 200, 20, { isStatic: true }),
    Matter.Bodies.rectangle(1400, 420, 300, 20, { isStatic: true }),
    Matter.Bodies.rectangle(1900, 360, 240, 20, { isStatic: true }),
    Matter.Bodies.rectangle(2400, 420, 300, 20, { isStatic: true }),
  ];

  // pickups: experience entries (one pickup per experience item)
  const pickups = [];
  (resumeData.experience || []).forEach((exp, i) => {
    const x = 600 + i * 400;
    pickups.push({ key: `experience_${i}`, body: Matter.Bodies.circle(x, 340, 14, { isStatic: true, isSensor: true, label: `pickup_experience_${i}` }) });
  });

  // pickups: skills (one pickup per skill)
  (resumeData.skills || []).forEach((skill, i) => {
    const x = 450 + i * 120;
    const safe = String(skill).replace(/[^a-z0-9]+/gi, '_');
    pickups.push({ key: `skills_${safe}_${i}`, body: Matter.Bodies.circle(x, 520, 12, { isStatic: true, isSensor: true, label: `pickup_skills_${safe}_${i}` }) });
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
