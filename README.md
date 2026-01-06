# Space Odyssey & Party Time - 3D Experience

A stunning 3D visualization featuring two interactive scenes: a space odyssey with animated spaceships and planets, and a party scene with celebrating VIbeelo characters. Built with Three.js for an immersive "wow effect" experience.

## 🌟 Features

### Space Scene
- 🌌 **3D Space Background**: 5000+ stars creating a realistic starfield
- 🪐 **5 Animated Planets**: Different colored planets with atmosphere glow and rings
- 🚀 **Animated Spaceships**: Multiple spaceships flying around with engine trails
- ✨ **Dynamic Lighting**: Ambient, directional, and point lights for atmospheric effects

### Party Scene
- 🎉 **15 VIbeelo Characters**: Animated 3D characters celebrating and dancing
- 🎊 **Party Effects**: Confetti, balloons, and music notes
- 💡 **Dynamic Lighting**: Colorful party lights that pulse and change
- 🎵 **Animated Elements**: Everything moves and celebrates!

### Interactive Controls
- 🎮 **Orbit Controls**: Drag to rotate, scroll to zoom
- 🔄 **Scene Switching**: Switch between Space and Party scenes
- ⏸️ **Pause/Resume**: Control planet rotation
- ➕ **Add Elements**: Spawn more spaceships on demand

## 🚀 Getting Started

### Local Development

Simply open `index.html` in a modern web browser. No build process or installation required!

### Deploy to GitHub Pages

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Space Odyssey & Party Time"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on **Settings**
   - Scroll down to **Pages** section
   - Under **Source**, select **main** branch and **/ (root)** folder
   - Click **Save**

3. **Access your site**
   - Your site will be available at: `https://TU-USUARIO.github.io/TU-REPOSITORIO/`
   - GitHub Pages may take a few minutes to deploy

## 📋 Requirements

- A modern web browser with ES6 module support (Chrome, Firefox, Safari, Edge)
- Internet connection (for loading Three.js from CDN)

## 🎮 Controls

### Space Scene
- **Mouse Drag**: Rotate the camera around the scene
- **Mouse Wheel**: Zoom in/out
- **Pause Rotation Button**: Toggle planet rotation on/off
- **Add Spaceship Button**: Spawn a new spaceship into the scene
- **Highlight Ships Button**: Show spaceship positions
- **🎉 Go to Party Button**: Switch to party scene

### Party Scene
- **Mouse Drag**: Rotate the camera around the scene
- **Mouse Wheel**: Zoom in/out
- **🚀 Back to Space Button**: Return to space scene

## 🛠️ Technologies Used

- **Three.js**: 3D graphics library (loaded from CDN)
- **HTML5/CSS3**: Structure and styling
- **Vanilla JavaScript**: No frameworks or build tools required
- **ES6 Modules**: Modern JavaScript module system

## 🌐 Browser Compatibility

Works best on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## 📁 Project Structure

```
spacetest/
├── index.html      # Main HTML file
├── app.js          # Main JavaScript application
├── styles.css      # Styling
├── README.md       # This file
└── .gitignore     # Git ignore file
```

## 🎨 Customization

You can easily customize:
- Number of planets in `createPlanets()` function
- Number of spaceships (currently 10)
- Number of VIbeelo characters (currently 15)
- Star count in `createStarfield()` function
- Colors, sizes, and positions of all objects
- Animation speeds
- Party effects (confetti, balloons, music notes)

## 📝 Notes

- This project uses ES6 modules with import maps, which are supported by all modern browsers
- Three.js is loaded from CDN, so an internet connection is required
- No build process or compilation needed - works directly in the browser
- Perfect for GitHub Pages deployment!

Enjoy exploring the cosmos and celebrating! 🚀✨🎉
