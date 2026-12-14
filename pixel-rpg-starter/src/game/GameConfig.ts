import Phaser from "phaser";
import { WorldScene } from "../scenes/WorldScene";

export const GAME_WIDTH = 960;
export const GAME_HEIGHT = 540;

export function createGame(): Phaser.Game {
  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: "game",
    width: GAME_WIDTH,
    height: GAME_HEIGHT,
    backgroundColor: "#263b30",
    pixelArt: true,
    roundPixels: true,
    antialias: false,
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    physics: {
      default: "arcade",
      arcade: {
        gravity: { x: 1, y: 0 },
        debug: false,
      },
    },
    scene: [WorldScene],
  };

  return new Phaser.Game(config);
}
