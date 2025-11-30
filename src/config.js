// Game configuration
export const CONFIG = {
    GAME_WIDTH: 800,
    GAME_HEIGHT: 600,
    TILE_SIZE: 32,
    PLAYER_SPEED: 2,

    // Colors
    COLORS: {
        SNOW: 0xFFFFFF,
        ICE: 0xB0E0E6,
        PINE: 0x2F4F2F,
        PATH: 0x8B7355,
        BUILDING: 0xDC143C,
        GROUND: 0xE8F4F8,
        PLAYER: 0xFF6B6B
    },

    // Map tiles (simple tile types)
    TILES: {
        SNOW: 0,      // Walkable snow
        TREE: 1,      // Pine tree (obstacle)
        PATH: 2,      // Stone path (walkable)
        BUILDING: 3,  // Building (obstacle)
        ICE: 4        // Ice rink (walkable)
    }
};
