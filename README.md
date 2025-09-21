# 3D Animated Globe

A beautiful, interactive 3D Earth globe built with Three.js featuring realistic textures, atmospheric effects, and smooth animations.

## Features

- 🌍 **Realistic Earth Textures**: High-quality NASA Earth textures with fallback procedural generation
- ☁️ **Animated Cloud Layer**: Dynamic cloud system that rotates independently
- 🌌 **Atmospheric Glow**: Realistic atmospheric shader effect
- ⭐ **Starfield Background**: Immersive space environment with 10,000 stars
- 🎮 **Interactive Controls**: 
  - Drag to rotate the globe
  - Scroll to spin the globe
  - Auto-rotation when idle
- 📱 **Mobile Support**: Touch controls for mobile devices
- 🎨 **Fallback Textures**: Procedural continent generation if external textures fail to load

## How to Use

1. Open `index.html` in a web browser
2. **Drag** with your mouse to rotate the globe
3. **Scroll** to spin the globe
4. The globe will auto-rotate when you're not interacting with it

## Technical Details

- Built with **Three.js** for 3D rendering
- Uses **OrbitControls** for smooth camera movement
- Implements custom shaders for atmospheric effects
- Responsive design that works on desktop and mobile
- Optimized for performance with efficient geometry and materials

## File Structure

```
3d-globe-project/
├── index.html          # Main HTML file
├── script.js           # Three.js application code
└── README.md           # This file
```

## Dependencies

- Three.js (loaded via CDN)
- OrbitControls (loaded via CDN)

## Browser Compatibility

- Modern browsers with WebGL support
- Chrome, Firefox, Safari, Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is open source and available under the MIT License.
