import * as PIXI from 'pixi.js';
import { CONFIG } from './config.js';
import { gsap } from 'gsap';

export class Player {
    constructor(app, map) {
        this.app = app;
        this.map = map;
        this.x = CONFIG.TILE_SIZE * 5;
        this.y = CONFIG.TILE_SIZE * 5;
        this.speed = CONFIG.PLAYER_SPEED;

        this.keys = {
            up: false,
            down: false,
            left: false,
            right: false
        };

        this.container = new PIXI.Container();
        this.createPlayer();
        this.setupControls();

        this.container.x = this.x;
        this.container.y = this.y;
    }

    createPlayer() {
        // Create a simple character sprite
        const graphics = new PIXI.Graphics();

        // Body (Santa/elf character)
        graphics.beginFill(CONFIG.COLORS.PLAYER);
        graphics.drawCircle(0, 0, 12);
        graphics.endFill();

        // Hat
        graphics.beginFill(0xDC143C);
        graphics.moveTo(-10, -5);
        graphics.lineTo(0, -15);
        graphics.lineTo(10, -5);
        graphics.closePath();
        graphics.endFill();

        // Hat pom-pom
        graphics.beginFill(0xFFFFFF);
        graphics.drawCircle(0, -15, 3);
        graphics.endFill();

        // Eyes
        graphics.beginFill(0x000000);
        graphics.drawCircle(-4, -2, 2);
        graphics.drawCircle(4, -2, 2);
        graphics.endFill();

        // Belt
        graphics.lineStyle(2, 0x000000);
        graphics.moveTo(-12, 3);
        graphics.lineTo(12, 3);

        this.sprite = graphics;
        this.container.addChild(this.sprite);

        // Add a subtle float animation
        gsap.to(this.sprite, {
            y: -2,
            duration: 0.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
    }

    setupControls() {
        window.addEventListener('keydown', (e) => {
            switch(e.key.toLowerCase()) {
                case 'arrowup':
                case 'w':
                    this.keys.up = true;
                    e.preventDefault();
                    break;
                case 'arrowdown':
                case 's':
                    this.keys.down = true;
                    e.preventDefault();
                    break;
                case 'arrowleft':
                case 'a':
                    this.keys.left = true;
                    e.preventDefault();
                    break;
                case 'arrowright':
                case 'd':
                    this.keys.right = true;
                    e.preventDefault();
                    break;
            }
        });

        window.addEventListener('keyup', (e) => {
            switch(e.key.toLowerCase()) {
                case 'arrowup':
                case 'w':
                    this.keys.up = false;
                    break;
                case 'arrowdown':
                case 's':
                    this.keys.down = false;
                    break;
                case 'arrowleft':
                case 'a':
                    this.keys.left = false;
                    break;
                case 'arrowright':
                case 'd':
                    this.keys.right = false;
                    break;
            }
        });
    }

    update() {
        let newX = this.x;
        let newY = this.y;

        if (this.keys.up) newY -= this.speed;
        if (this.keys.down) newY += this.speed;
        if (this.keys.left) newX -= this.speed;
        if (this.keys.right) newX += this.speed;

        // Check if new position is walkable
        const playerRadius = 12;
        if (this.map.isWalkable(newX, newY + playerRadius) &&
            this.map.isWalkable(newX, newY - playerRadius) &&
            this.map.isWalkable(newX + playerRadius, newY) &&
            this.map.isWalkable(newX - playerRadius, newY)) {
            this.x = newX;
            this.y = newY;

            // Update rotation based on movement
            if (this.keys.left) {
                this.sprite.rotation = -0.1;
            } else if (this.keys.right) {
                this.sprite.rotation = 0.1;
            } else {
                this.sprite.rotation = 0;
            }
        }

        this.container.x = this.x;
        this.container.y = this.y;
    }

    getContainer() {
        return this.container;
    }
}
