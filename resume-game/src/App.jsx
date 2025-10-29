// src/App.js
import React, { useEffect, useRef, useState } from "react";
// We replaced react-game-engine with a tiny in-component loop to avoid an extra dependency
import Matter from "matter-js";
import Player from "./components/Player.jsx";
import Platform from "./components/Platform.jsx";
import ResumePanel from "./components/ResumePanel.jsx";
import { MovePlayer } from "./systems/MovePlayer";
import resumeData from "./assets/resume.json";
import FloatingNote from "./components/FloatingNote.jsx";
import "./App.css";
import createLevel1 from "./levels/Level1.jsx";
import createLevel2 from "./levels/Level2.jsx";
import createLevel3 from "./levels/Level3.jsx";
import GameOverPanel from "./components/GameOverPanel.jsx";

function App() {
  const engineRef = useRef(Matter.Engine.create({ enableSleeping: false }));
  const [entities, setEntities] = useState(null);
  const [resumeVisible, setResumeVisible] = useState(false);
  const [resumeKey, setResumeKey] = useState(null);
  const [cameraX, setCameraX] = useState(0);
  const gameAreaRef = useRef(null);
  const [worldWidth, setWorldWidth] = useState(3200); // make the level longer and update per-level
  const cameraXRef = useRef(0);
  const [currentLevel, setCurrentLevel] = useState(1);

  // helper: build/load a given level number
  const loadLevel = (n) => {
    const engine = engineRef.current;
    const world = engine.world;
    // clear existing bodies
    Matter.World.clear(world, false);
    let res;
    if (n === 1) res = createLevel1(engine);
    else if (n === 2) res = createLevel2(engine);
    else res = createLevel3(engine);
    setEntities(res.entities);
    setWorldWidth(res.worldWidth || 3200);
    setCurrentLevel(n);
    // reset camera
    cameraXRef.current = 0;
    setCameraX(0);
  };

  useEffect(() => {
    const engine = engineRef.current;
    const world = engine.world;

  // On mount, build the initial level
  loadLevel(1);

    // collision handler - create a floating note inside the world instead of overlay modal
    const onCollision = (event) => {
      event.pairs.forEach(pair => {
        const a = pair.bodyA;
        const b = pair.bodyB;
        let pickupBody = null;
        if (a.label && a.label.startsWith("pickup_") && b.label === "player") pickupBody = a;
        if (b.label && b.label.startsWith("pickup_") && a.label === "player") pickupBody = b;
        if (pickupBody) {
          const rawKey = pickupBody.label.replace("pickup_", "");
          const key = rawKey; // for entity key naming
          // capture position
          const pos = { x: pickupBody.position.x, y: pickupBody.position.y + 24 };
          // remove pickup from world and entities
          Matter.World.remove(world, pickupBody);
          setEntities(prev => {
            if (!prev) return prev;
            const copy = { ...prev };
            delete copy[`pickup_${key}`];

            // create a transient floating note entity inside the world
            const id = `note_${key}_${Date.now()}`;
            const noteText = (() => {
              // handle specially encoded pickup keys
              if (rawKey.startsWith('skills_')) {
                // format: skills_{safe}_{i}
                const parts = rawKey.split('_');
                // drop the 'skills' prefix and possible trailing index
                if (parts.length >= 2) {
                  const skillParts = parts.slice(1, parts.length - 1);
                  const candidate = skillParts.join(' ');
                  // fall back: replace underscores from full remainder
                  const decoded = rawKey.slice(7).replace(/_/g, ' ').replace(/ \d+$/, '');
                  return decoded;
                }
              }
              if (rawKey.startsWith('experience_')) {
                const idx = parseInt(rawKey.split('_')[1], 10);
                const v = (resumeData.experience || [])[idx];
                if (v) return `${v.title || ''} — ${v.company || ''} ${v.dates || ''}`;
              }
              if (rawKey.startsWith('education_')) {
                const idx = parseInt(rawKey.split('_')[1], 10);
                const v = (resumeData.education || [])[idx];
                if (v) return `${v.school || ''} — ${v.degree || ''} ${v.gpa || ''}`;
              }
              if (rawKey.startsWith('personal_')) {
                const idx = parseInt(rawKey.split('_')[1], 10);
                const v = (resumeData.personal_projects || [])[idx];
                if (v) return `${v.title || ''} — ${v.tools || ''}`;
              }
              if (rawKey.startsWith('professional_')) {
                const idx = parseInt(rawKey.split('_')[1], 10);
                const v = (resumeData.professional_projects || [])[idx];
                if (v) return `${v.title || ''} — ${v.client_summary || (v.details && v.details[0]) || ''}`;
              }
              // fallback to previous logic using top-level keys
              const v = resumeData[key];
              if (!v) return key;
              if (typeof v === 'string') return v;
              if (Array.isArray(v)) {
                // collapse most relevant lines for display
                if (key === 'experience' || key === 'professional_projects') {
                  return v.map(it => `${it.title || it.company || ''} — ${it.company || it.dates || ''}`).join(' · ');
                }
                return v.slice(0,3).map(it => (it.title || it.school || JSON.stringify(it))).join(' · ');
              }
              if (typeof v === 'object') return (v.title || v.name || JSON.stringify(v));
              return String(v);
            })();

            copy[id] = { body: { position: pos }, text: noteText, renderer: <FloatingNote /> };

            // schedule removal after some seconds
            setTimeout(() => {
              setEntities(prev2 => {
                if (!prev2) return prev2;
                const copy2 = { ...prev2 };
                delete copy2[id];
                return copy2;
              });
            }, 10000);

            return copy;
          });
        }
      });
    };

  Matter.Events.on(engine, "collisionStart", onCollision);

    return () => {
      Matter.Events.off(engine, "collisionStart", onCollision);
      // clear world and engine when unmounting
      Matter.World.clear(world, false);
      Matter.Engine.clear(engine);
    };
  }, []);

  // restart level: clear world and rebuild
  const restartLevel = () => {
    const engine = engineRef.current;
    const world = engine.world;
    // clear existing bodies
    Matter.World.clear(world, false);
    // rebuild
    loadLevel(currentLevel);
    setGameOver(false);
    setPaused(false);
  };

  const [gameOver, setGameOver] = useState(false);
  const [paused, setPaused] = useState(false);

  const handleCloseResume = () => {
    setResumeVisible(false);
    setResumeKey(null);
  };

  // small render/animation loop: call MovePlayer per frame and re-render entity positions
  const [, setTick] = React.useState(0);
  useEffect(() => {
    let last = performance.now();
    let mounted = true;
    const loop = (t) => {
      if (!mounted) return;
      const delta = t - last;
      last = t;
      if (entities && !paused) {
        // update physics via MovePlayer system (it calls Matter.Engine.update internally)
        MovePlayer(entities, { time: { delta } });
        // update camera to follow player (smoothed)
        try {
          const playerBody = entities.player && entities.player.body;
          const viewportWidth = gameAreaRef.current ? gameAreaRef.current.clientWidth : window.innerWidth;
          if (playerBody) {
            const target = Math.max(0, Math.min(playerBody.position.x - viewportWidth / 2, worldWidth - viewportWidth));
            // smooth the camera using a lerp
            const prev = cameraXRef.current || 0;
            const lerpFactor = 0.12; // tweak for smoothness (0..1)
            const smoothed = prev + (target - prev) * lerpFactor;
            cameraXRef.current = smoothed;
            setCameraX(smoothed);
            // check for falling out of world (game over)
            if (playerBody.position.y > 760) {
              setGameOver(true);
              setPaused(true);
            }
          }
        } catch (e) {
          // ignore camera errors
        }
      }
      setTick(x => x + 1);
      requestAnimationFrame(loop);
    };
    const id = requestAnimationFrame(loop);
    return () => { mounted = false; cancelAnimationFrame(id); };
  }, [entities, paused, worldWidth, currentLevel]);

  return (
    <div className="game-root">
      <div className="hud">
        <div className="controls">Move: ← → / A D • Jump: ↑ / W / Space</div>
        <div className="title">Shibashis' Resume Game</div>
      </div>
      <div className="game-area" role="application" ref={gameAreaRef}>
  <div className="world" style={{ width: worldWidth + "px", transform: `translateX(${-cameraX}px)` }}>
          {entities && Object.keys(entities).map(key => {
            const ent = entities[key];
            if (!ent || !ent.renderer) return null;
            // clone the renderer and pass in body/color/text if available
            // pass onReadMore handler for notes/pickups that have a sectionKey
            const onReadMore = ent.sectionKey ? (() => { setResumeKey(ent.sectionKey); setResumeVisible(true); }) : undefined;
            return React.cloneElement(ent.renderer, { body: ent.body, color: ent.color, text: ent.text, key, onReadMore, sectionKey: ent.sectionKey });
          })}
        </div>
      </div>

      <ResumePanel
        visible={resumeVisible}
        sectionKey={resumeKey}
        data={resumeKey ? resumeData[resumeKey] : null}
        displayMode={resumeKey === 'skills' ? 'bottom' : 'overlay'}
        onClose={handleCloseResume}
      />
      <GameOverPanel visible={gameOver} onRestart={restartLevel} />
    </div>
  );
}

export default App;
