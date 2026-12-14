import Phaser from "phaser";

const TILE_SIZE = 32;
const WORLD_COLUMNS = 60;
const WORLD_ROWS = 42;
const WORLD_WIDTH = TILE_SIZE * WORLD_COLUMNS;
const WORLD_HEIGHT = TILE_SIZE * WORLD_ROWS;
const PLAYER_SPEED = 150;

type MovementKeys = {
  up: Phaser.Input.Keyboard.Key;
  down: Phaser.Input.Keyboard.Key;
  left: Phaser.Input.Keyboard.Key;
  right: Phaser.Input.Keyboard.Key;
};

export class WorldScene extends Phaser.Scene {
  private player!: Phaser.GameObjects.Rectangle;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: MovementKeys;

  constructor() {
    super("WorldScene");
  }

  create(): void {
    this.physics.world.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    this.drawWorld();

    this.player = this.add
      .rectangle(7 * TILE_SIZE, 7 * TILE_SIZE, 16, 22, 0xe9a65a)
      .setStrokeStyle(2, 0x49352b)
      .setDepth(10);

    this.physics.add.existing(this.player);

    const body = this.player.body as Phaser.Physics.Arcade.Body;
    body.setCollideWorldBounds(true);
    body.setSize(12, 16);

    this.cursors = this.input.keyboard!.createCursorKeys();

    const keyboard = this.input.keyboard!;
    this.wasd = {
      up: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      down: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      left: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      right: keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D)
    };

    const camera = this.cameras.main;
    camera.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    camera.startFollow(this.player, true, 0.12, 0.12);
    camera.setZoom(1);

    this.add
      .text(16, 16, "LITTLE MEADOW  |  WASD / ARROWS TO MOVE", {
        fontFamily: "monospace",
        fontSize: "16px",
        color: "#fff2c6",
        backgroundColor: "#263b30cc",
        padding: { x: 10, y: 8 }
      })
      .setScrollFactor(0)
      .setDepth(100);
  }

  update(): void {
    const body = this.player.body as Phaser.Physics.Arcade.Body;
    const direction = new Phaser.Math.Vector2(0, 0);

    if (this.cursors.left.isDown || this.wasd.left.isDown) direction.x -= 1;
    if (this.cursors.right.isDown || this.wasd.right.isDown) direction.x += 1;
    if (this.cursors.up.isDown || this.wasd.up.isDown) direction.y -= 1;
    if (this.cursors.down.isDown || this.wasd.down.isDown) direction.y += 1;

    if (direction.lengthSq() > 0) {
      direction.normalize().scale(PLAYER_SPEED);
    }

    body.setVelocity(direction.x, direction.y);
  }

  private drawWorld(): void {
    const graphics = this.add.graphics();

    // Base grass and subtle checkerboard variation.
    graphics.fillStyle(0x557c4b, 1);
    graphics.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    for (let row = 0; row < WORLD_ROWS; row += 1) {
      for (let column = 0; column < WORLD_COLUMNS; column += 1) {
        const variation = (row * 7 + column * 11) % 5;

        if (variation === 0) {
          graphics.fillStyle(0x5d8551, 1);
          graphics.fillRect(
            column * TILE_SIZE,
            row * TILE_SIZE,
            TILE_SIZE,
            TILE_SIZE
          );
        } else if (variation === 1) {
          graphics.fillStyle(0x4f7547, 1);
          graphics.fillRect(
            column * TILE_SIZE,
            row * TILE_SIZE,
            TILE_SIZE,
            TILE_SIZE
          );
        }
      }
    }

    // A simple winding dirt path through the meadow.
    graphics.fillStyle(0xb99a62, 1);
    graphics.fillRect(0, 8 * TILE_SIZE, WORLD_WIDTH, 3 * TILE_SIZE);
    graphics.fillRect(18 * TILE_SIZE, 8 * TILE_SIZE, 3 * TILE_SIZE, 18 * TILE_SIZE);
    graphics.fillRect(18 * TILE_SIZE, 23 * TILE_SIZE, 22 * TILE_SIZE, 3 * TILE_SIZE);

    graphics.fillStyle(0xc8aa70, 1);
    graphics.fillRect(0, 8 * TILE_SIZE, WORLD_WIDTH, 5);
    graphics.fillRect(18 * TILE_SIZE, 8 * TILE_SIZE, 5, 18 * TILE_SIZE);
    graphics.fillRect(18 * TILE_SIZE, 23 * TILE_SIZE, 22 * TILE_SIZE, 5);

    // Decorative stones and shrubs.
    for (let i = 0; i < 34; i += 1) {
      const x = ((i * 173 + 91) % (WORLD_COLUMNS - 2) + 1) * TILE_SIZE;
      const y = ((i * 97 + 53) % (WORLD_ROWS - 2) + 1) * TILE_SIZE;

      if (Math.abs(y - 9.5 * TILE_SIZE) < 2 * TILE_SIZE) continue;

      graphics.fillStyle(i % 2 === 0 ? 0x355d3c : 0x416b42, 1);
      graphics.fillRect(x, y, 12, 9);
      graphics.fillStyle(0x78965a, 1);
      graphics.fillRect(x + 3, y - 3, 6, 4);
    }

    // World boundary.
    graphics.lineStyle(8, 0x304d36, 1);
    graphics.strokeRect(4, 4, WORLD_WIDTH - 8, WORLD_HEIGHT - 8);
  }
}
