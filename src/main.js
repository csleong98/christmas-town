import { Game } from './Game.js';

// Initialize the game when the page loads
window.addEventListener('DOMContentLoaded', async () => {
    try {
        const game = new Game();
        await game.init();

        console.log('🎄 Christmas Town Adventure started! 🎄');
        console.log('Use Arrow Keys or WASD to move around');

        // Store game instance globally for debugging
        window.game = game;
    } catch (error) {
        console.error('Failed to start game:', error);
        document.getElementById('loading').textContent = 'Failed to load game. Please refresh.';
    }
});
