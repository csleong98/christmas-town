import * as PIXI from 'pixi.js';
import { CONFIG } from './config.js';

export class GameMap {
    constructor(app) {
        this.app = app;
        this.container = new PIXI.Container();
        this.tileSize = CONFIG.TILE_SIZE;

        // Define a Christmas town map layout
        // 0 = snow, 1 = tree, 2 = path, 3 = building, 4 = ice
        this.mapData = [
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 3, 3, 0, 1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1, 0, 3, 3, 3, 0, 0, 0, 1],
            [1, 0, 3, 3, 0, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 3, 3, 3, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 0, 0, 0, 0, 2, 0, 4, 4, 4, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
            [1, 0, 0, 0, 2, 2, 2, 2, 2, 0, 4, 4, 4, 0, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 4, 4, 4, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 0, 3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 3, 3, 0, 0, 1],
            [1, 0, 3, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 3, 3, 0, 0, 1],
            [1, 0, 0, 0, 2, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 2, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 3, 3, 3, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 0, 2, 0, 0, 0, 0, 0, 3, 3, 3, 0, 0, 0, 0, 0, 2, 0, 0, 0, 1, 1, 1],
            [1, 0, 0, 0, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
        ];

        this.rows = this.mapData.length;
        this.cols = this.mapData[0].length;

        this.createMap();
    }

    createMap() {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.cols; col++) {
                const tileType = this.mapData[row][col];
                const tile = this.createTile(tileType, col, row);
                this.container.addChild(tile);
            }
        }
    }

    createTile(type, col, row) {
        const graphics = new PIXI.Graphics();
        const x = col * this.tileSize;
        const y = row * this.tileSize;

        switch(type) {
            case CONFIG.TILES.SNOW:
                // Snow tile
                graphics.beginFill(CONFIG.COLORS.GROUND);
                graphics.drawRect(x, y, this.tileSize, this.tileSize);
                graphics.endFill();
                // Add snow texture
                graphics.beginFill(0xFFFFFF, 0.3);
                for (let i = 0; i < 5; i++) {
                    const sx = x + Math.random() * this.tileSize;
                    const sy = y + Math.random() * this.tileSize;
                    graphics.drawCircle(sx, sy, 1);
                }
                graphics.endFill();
                break;

            case CONFIG.TILES.TREE:
                // Pine tree
                graphics.beginFill(CONFIG.COLORS.GROUND);
                graphics.drawRect(x, y, this.tileSize, this.tileSize);
                graphics.endFill();

                // Tree trunk
                graphics.beginFill(0x654321);
                graphics.drawRect(x + 12, y + 20, 8, 12);
                graphics.endFill();

                // Tree foliage (triangular)
                graphics.beginFill(CONFIG.COLORS.PINE);
                graphics.moveTo(x + 16, y + 5);
                graphics.lineTo(x + 8, y + 22);
                graphics.lineTo(x + 24, y + 22);
                graphics.closePath();
                graphics.endFill();
                break;

            case CONFIG.TILES.PATH:
                // Stone path
                graphics.beginFill(CONFIG.COLORS.PATH);
                graphics.drawRect(x, y, this.tileSize, this.tileSize);
                graphics.endFill();
                // Add some detail
                graphics.lineStyle(1, 0x000000, 0.1);
                graphics.drawRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4);
                break;

            case CONFIG.TILES.BUILDING:
                // Building (red house)
                graphics.beginFill(CONFIG.COLORS.GROUND);
                graphics.drawRect(x, y, this.tileSize, this.tileSize);
                graphics.endFill();

                // House body
                graphics.beginFill(CONFIG.COLORS.BUILDING);
                graphics.drawRect(x + 4, y + 12, 24, 20);
                graphics.endFill();

                // Roof
                graphics.beginFill(0x8B0000);
                graphics.moveTo(x + 16, y + 4);
                graphics.lineTo(x + 2, y + 14);
                graphics.lineTo(x + 30, y + 14);
                graphics.closePath();
                graphics.endFill();

                // Window
                graphics.beginFill(0xFFFF00, 0.8);
                graphics.drawRect(x + 12, y + 18, 8, 8);
                graphics.endFill();
                break;

            case CONFIG.TILES.ICE:
                // Ice rink
                graphics.beginFill(CONFIG.COLORS.ICE);
                graphics.drawRect(x, y, this.tileSize, this.tileSize);
                graphics.endFill();
                // Shine effect
                graphics.beginFill(0xFFFFFF, 0.2);
                graphics.drawRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4);
                graphics.endFill();
                break;
        }

        // Grid lines for visibility
        graphics.lineStyle(0.5, 0x000000, 0.1);
        graphics.drawRect(x, y, this.tileSize, this.tileSize);

        return graphics;
    }

    isWalkable(x, y) {
        const col = Math.floor(x / this.tileSize);
        const row = Math.floor(y / this.tileSize);

        if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) {
            return false;
        }

        const tileType = this.mapData[row][col];
        return tileType !== CONFIG.TILES.TREE && tileType !== CONFIG.TILES.BUILDING;
    }

    getContainer() {
        return this.container;
    }
}
