import * as PIXI from 'pixi.js';
import { CONFIG } from './config.js';
import { GameMap } from './Map.js';
import { Player } from './Player.js';

export class Game {
    constructor() {
        this.app = null;
        this.map = null;
        this.player = null;
        this.camera = { x: 0, y: 0 };
    }

    async init() {
        // Create PixiJS application
        this.app = new PIXI.Application();

        await this.app.init({
            width: CONFIG.GAME_WIDTH,
            height: CONFIG.GAME_HEIGHT,
            backgroundColor: CONFIG.COLORS.GROUND,
            antialias: true
        });

        // Add canvas to DOM
        const container = document.getElementById('game-container');
        container.appendChild(this.app.canvas);
        this.app.canvas.id = 'game-canvas';

        // Create game world container
        this.worldContainer = new PIXI.Container();
        this.app.stage.addChild(this.worldContainer);

        // Create map
        this.map = new GameMap(this.app);
        this.worldContainer.addChild(this.map.getContainer());

        // Create player
        this.player = new Player(this.app, this.map);
        this.worldContainer.addChild(this.player.getContainer());

        // Start game loop
        this.app.ticker.add(() => this.update());

        // Hide loading screen
        document.getElementById('loading').classList.add('hidden');
        document.getElementById('ui-overlay').classList.remove('hidden');
        document.getElementById('controls').classList.remove('hidden');

        // Add particles (snow effect)
        this.createSnowParticles();
    }

    createSnowParticles() {
        this.snowParticles = [];
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = new PIXI.Graphics();
            particle.beginFill(0xFFFFFF, 0.8);
            particle.drawCircle(0, 0, Math.random() * 2 + 1);
            particle.endFill();

            particle.x = Math.random() * CONFIG.GAME_WIDTH;
            particle.y = Math.random() * CONFIG.GAME_HEIGHT;
            particle.speed = Math.random() * 1 + 0.5;
            particle.drift = Math.random() * 0.5 - 0.25;

            this.app.stage.addChild(particle);
            this.snowParticles.push(particle);
        }
    }

    update() {
        // Update player
        if (this.player) {
            this.player.update();

            // Update camera to follow player
            this.updateCamera();
        }

        // Update snow particles
        if (this.snowParticles) {
            this.snowParticles.forEach(particle => {
                particle.y += particle.speed;
                particle.x += particle.drift;

                // Wrap around
                if (particle.y > CONFIG.GAME_HEIGHT) {
                    particle.y = 0;
                    particle.x = Math.random() * CONFIG.GAME_WIDTH;
                }
                if (particle.x > CONFIG.GAME_WIDTH) particle.x = 0;
                if (particle.x < 0) particle.x = CONFIG.GAME_WIDTH;
            });
        }
    }

    updateCamera() {
        // Center camera on player
        const targetX = CONFIG.GAME_WIDTH / 2 - this.player.x;
        const targetY = CONFIG.GAME_HEIGHT / 2 - this.player.y;

        // Smooth camera movement
        this.camera.x += (targetX - this.camera.x) * 0.1;
        this.camera.y += (targetY - this.camera.y) * 0.1;

        // Apply camera transform to world
        this.worldContainer.x = this.camera.x;
        this.worldContainer.y = this.camera.y;
    }

    destroy() {
        if (this.app) {
            this.app.destroy(true);
        }
    }
}
