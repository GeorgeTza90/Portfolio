# Little Meadow — Pixel RPG Starter

A small top-down 2D RPG browser prototype built with Phaser 4, TypeScript and Vite.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Controls

- Move: WASD or arrow keys
- The camera follows the player.
- The player is constrained to the world bounds.

## Production build

```bash
npm run build
npm run preview
```

## Current scope

- Phaser game bootstrap and configuration
- Pixel-art rendering settings
- Procedurally drawn placeholder meadow
- Player movement with normalized diagonal speed
- Arcade Physics world bounds
- Camera follow and fixed HUD label

## Suggested next milestones

1. Replace the placeholder player with a 4-direction sprite sheet.
2. Load a Tiled map with collision layers.
3. Add NPC interaction and dialogue.
4. Add combat, health and enemy AI.
5. Add inventory, quests and browser save/load.
