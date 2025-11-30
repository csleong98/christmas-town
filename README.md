# 🎄 Christmas Town Adventure

A web-based 2D RPG adventure game inspired by Google's I/O Adventure. Explore a charming Christmas-themed town, built with modern web technologies.

![Game Preview](https://img.shields.io/badge/Game-Christmas%20Adventure-red?style=for-the-badge&logo=google)

## 🎮 About

Christmas Town Adventure is a browser-based RPG that brings the magic of Google I/O Adventure to a festive winter wonderland. Walk around a snowy town filled with pine trees, cozy buildings, and an ice skating rink!

### Inspired by Google I/O Adventure

This project uses the same technology stack as Google's I/O Adventure:
- **PixiJS** - High-performance 2D WebGL rendering
- **GSAP** - Smooth animations
- **Vite** - Lightning-fast build tool

## ✨ Features

- 🎮 **Classic RPG Controls** - Move around using arrow keys or WASD
- 🗺️ **Tile-based Map System** - Explore a handcrafted Christmas Town
- ❄️ **Snow Particles** - Atmospheric falling snow effect
- 🎅 **Animated Character** - Play as a festive character with smooth animations
- 📷 **Camera System** - Smooth camera follows the player
- 🏠 **Interactive World** - Buildings, trees, paths, and ice rinks
- 🎨 **Retro Aesthetic** - Inspired by 90s RPG games

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd christmas-town
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

To preview the production build:
```bash
npm run preview
```

## 🎮 How to Play

- **Movement**: Use Arrow Keys or WASD to move your character
- **Explore**: Walk around Christmas Town and discover different areas
- **Obstacles**: Trees and buildings will block your path
- **Interactive Elements**: Walk on snow, stone paths, and ice rinks

## 🏗️ Project Structure

```
christmas-town/
├── src/
│   ├── main.js          # Entry point
│   ├── Game.js          # Main game engine
│   ├── Map.js           # Tile-based map system
│   ├── Player.js        # Player character and controls
│   └── config.js        # Game configuration
├── index.html           # HTML template
├── package.json         # Dependencies
└── README.md           # You are here!
```

## 🛠️ Technology Stack

### Frontend
- **PixiJS v7** - 2D WebGL renderer for high-performance graphics
- **GSAP v3** - Professional-grade animation library
- **Vite v5** - Next-generation frontend tooling

### Architecture
Based on [Google I/O Adventure's architecture](https://cloud.google.com/blog/topics/developers-practitioners/io-adventure-google-cloud-architecture):
- Tile-based rendering system
- Entity-component pattern for game objects
- Smooth camera interpolation
- Collision detection system

## 🎨 Game Design

### Map Layout
The game features a 25x18 tile map with:
- **Snow tiles** - Open walkable areas
- **Pine trees** - Natural obstacles forming a forest border
- **Buildings** - Festive red houses with glowing windows
- **Stone paths** - Main walkways through town
- **Ice rink** - A frozen skating area in the center

### Tile Types
```javascript
TILES: {
    SNOW: 0,      // Walkable snow
    TREE: 1,      // Pine tree (obstacle)
    PATH: 2,      // Stone path (walkable)
    BUILDING: 3,  // Building (obstacle)
    ICE: 4        // Ice rink (walkable)
}
```

## 🔧 Configuration

Edit `src/config.js` to customize:
- Game dimensions
- Tile size
- Player speed
- Colors and styling
- Map layout

## 📚 Learn More

### Google I/O Adventure
This project is inspired by Google I/O Adventure, a virtual conference experience that combines the best parts of in-person events with the accessibility of online platforms.

**Key Resources:**
- [I/O Adventure Architecture](https://cloud.google.com/blog/topics/developers-practitioners/io-adventure-google-cloud-architecture)
- [Building I/O Adventure Podcast](https://www.gcppodcast.com/post/episode-275-building-the-io-adventure-game-with-valentin-deleplace/)
- [Google I/O Adventure on Awwwards](https://www.awwwards.com/sites/google-i-o-adventure)

### Technology Documentation
- [PixiJS Documentation](https://pixijs.com/)
- [GSAP Documentation](https://greensock.com/docs/)
- [Vite Documentation](https://vitejs.dev/)

## 🎯 Future Enhancements

Potential features to add:
- 🌐 **Multiplayer** - WebSocket-based multiplayer using Firebase
- 💬 **Chat System** - Talk with other players
- 🎁 **Quest System** - Complete Christmas-themed quests
- 👤 **Avatar Customization** - Choose your character's appearance
- 🏆 **Achievements** - Unlock virtual rewards
- 🎵 **Background Music** - Festive holiday tunes
- 🎪 **Interactive NPCs** - Talk to townspeople
- 🗺️ **Multiple Zones** - Expand to different areas of Christmas Town

## 📝 License

MIT License - feel free to use this project for learning and experimentation!

## 🙏 Credits

- Inspired by [Google I/O Adventure](https://adventure.withgoogle.com/)
- Built by the Set Snail studio for Google
- Technology stack: React, PixiJS, GSAP, Spine

## 🎄 Happy Holidays!

Enjoy exploring Christmas Town! If you have suggestions or find bugs, feel free to open an issue or submit a pull request.

---

Made with ❤️ and ☕ for the holiday season
