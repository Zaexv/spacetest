import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// Global scene management
let currentScene = 'space'; // 'space' or 'party'
let scene, camera, renderer, controls;
let animationId;

// Space scene variables
let planets = [];
let spaceships = [];
let stars = [];
let rotationEnabled = true;

// Party scene variables
let characters = [];
let confetti = [];
let balloons = [];
let musicNotes = [];
let partyLights = [];

// Initialize the application
function init() {
    // Create renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById('canvas-container').appendChild(renderer.domElement);
    
    // Create camera
    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        10000
    );
    
    // Add orbit controls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    
    // Handle window resize
    window.addEventListener('resize', onWindowResize);
    
    // UI controls
    setupUI();
    
    // Initialize with space scene
    switchToScene('space');
    
    // Start animation loop
    animate();
}

// Setup UI
function setupUI() {
    document.getElementById('toggle-rotation')?.addEventListener('click', toggleRotation);
    document.getElementById('add-spaceship')?.addEventListener('click', () => {
        if (currentScene === 'space') {
            createSpaceship(true);
            updateShipCount();
        }
    });
    document.getElementById('highlight-ships')?.addEventListener('click', highlightSpaceships);
    document.getElementById('switch-to-party')?.addEventListener('click', () => switchToScene('party'));
    document.getElementById('switch-to-space')?.addEventListener('click', () => switchToScene('space'));
}

// Switch between scenes
function switchToScene(newScene) {
    // Clean up current scene
    if (scene) {
        while(scene.children.length > 0) {
            scene.remove(scene.children[0]);
        }
    }
    
    // Clear arrays
    planets = [];
    spaceships = [];
    stars = [];
    characters = [];
    confetti = [];
    balloons = [];
    musicNotes = [];
    partyLights = [];
    
    // Create new scene
    scene = new THREE.Scene();
    currentScene = newScene;
    
    if (newScene === 'space') {
        initSpaceScene();
    } else if (newScene === 'party') {
        initPartyScene();
    }
    
    // Update UI visibility
    updateUIVisibility();
}

// Update UI visibility based on current scene
function updateUIVisibility() {
    const spaceControls = document.getElementById('space-controls');
    const partyControls = document.getElementById('party-controls');
    const switchToParty = document.getElementById('switch-to-party');
    const switchToSpace = document.getElementById('switch-to-space');
    const sceneTitle = document.getElementById('scene-title');
    const sceneSubtitle = document.getElementById('scene-subtitle');
    const shipCount = document.getElementById('ship-count');
    
    if (currentScene === 'space') {
        if (spaceControls) spaceControls.style.display = 'flex';
        if (partyControls) partyControls.style.display = 'none';
        if (switchToParty) switchToParty.style.display = 'block';
        if (switchToSpace) switchToSpace.style.display = 'none';
        if (sceneTitle) {
            sceneTitle.textContent = 'SPACE ODYSSEY';
            sceneTitle.classList.remove('party-title');
        }
        if (sceneSubtitle) sceneSubtitle.textContent = 'Explore the infinite cosmos';
        if (shipCount) shipCount.style.display = 'block';
    } else {
        if (spaceControls) spaceControls.style.display = 'none';
        if (partyControls) partyControls.style.display = 'flex';
        if (switchToParty) switchToParty.style.display = 'none';
        if (switchToSpace) switchToSpace.style.display = 'block';
        if (sceneTitle) {
            sceneTitle.textContent = '🎉 PARTY TIME! 🎉';
            sceneTitle.classList.add('party-title');
        }
        if (sceneSubtitle) sceneSubtitle.textContent = 'VIbeelo characters celebrating!';
        if (shipCount) shipCount.style.display = 'none';
    }
}

// Initialize space scene
function initSpaceScene() {
    camera.position.set(0, 30, 150);
    controls.minDistance = 50;
    controls.maxDistance = 500;
    
    // Create starfield background
    createStarfield();
    
    // Create planets
    createPlanets();
    
    // Create initial spaceships
    for (let i = 0; i < 10; i++) {
        createSpaceship(i < 5);
    }
    console.log(`Created ${spaceships.length} spaceships`);
    
    // Add lighting
    const ambientLight = new THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);
    
    const sunLight = new THREE.DirectionalLight(0xffffff, 1);
    sunLight.position.set(100, 100, 50);
    scene.add(sunLight);
    
    const pointLight1 = new THREE.PointLight(0x0096ff, 0.5, 300);
    pointLight1.position.set(-100, 50, -100);
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0xff6b00, 0.5, 300);
    pointLight2.position.set(100, -50, 100);
    scene.add(pointLight2);
    
    updateShipCount();
}

// Initialize party scene
function initPartyScene() {
    camera.position.set(0, 20, 80);
    controls.minDistance = 30;
    controls.maxDistance = 200;
    
    // Create party floor
    const floorGeometry = new THREE.PlaneGeometry(200, 200);
    const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x1a1a2e,
        roughness: 0.8,
        metalness: 0.2
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    scene.add(floor);
    
    // Create party background (disco ball effect)
    createPartyBackground();
    
    // Create VIbeelo characters
    for (let i = 0; i < 15; i++) {
        createVIbeeloCharacter();
    }
    
    // Create confetti
    createConfetti();
    
    // Create balloons
    for (let i = 0; i < 20; i++) {
        createBalloon();
    }
    
    // Create music notes
    for (let i = 0; i < 30; i++) {
        createMusicNote();
    }
    
    // Add party lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    // Add colorful party lights
    const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const light = new THREE.PointLight(colors[i], 1, 100);
        light.position.set(
            Math.cos(angle) * 50,
            30,
            Math.sin(angle) * 50
        );
        scene.add(light);
        partyLights.push(light);
    }
    
    // Add spotlight from above
    const spotlight = new THREE.SpotLight(0xffffff, 2, 100, Math.PI / 4, 0.5);
    spotlight.position.set(0, 50, 0);
    spotlight.target.position.set(0, 0, 0);
    scene.add(spotlight);
    scene.add(spotlight.target);
}

// Create party background
function createPartyBackground() {
    // Create colorful backdrop
    const backdropGeometry = new THREE.PlaneGeometry(300, 200);
    const backdropMaterial = new THREE.MeshStandardMaterial({
        color: 0x0a0a1a,
        emissive: 0x000033
    });
    const backdrop = new THREE.Mesh(backdropGeometry, backdropMaterial);
    backdrop.position.set(0, 50, -100);
    scene.add(backdrop);
}

// Create VIbeelo character
function createVIbeeloCharacter() {
    const group = new THREE.Group();
    
    // Head (sphere)
    const headGeometry = new THREE.SphereGeometry(3, 16, 16);
    const headMaterial = new THREE.MeshPhongMaterial({
        color: 0xffd700,
        shininess: 100
    });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 12;
    group.add(head);
    
    // Eyes
    const eyeGeometry = new THREE.SphereGeometry(0.5, 8, 8);
    const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const leftEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    leftEye.position.set(-1, 12.5, 2.5);
    group.add(leftEye);
    const rightEye = new THREE.Mesh(eyeGeometry, eyeMaterial);
    rightEye.position.set(1, 12.5, 2.5);
    group.add(rightEye);
    
    // Smile
    const smileGeometry = new THREE.TorusGeometry(1, 0.2, 8, 16, Math.PI);
    const smileMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const smile = new THREE.Mesh(smileGeometry, smileMaterial);
    smile.rotation.z = Math.PI;
    smile.position.set(0, 11, 2.5);
    group.add(smile);
    
    // Body (cylinder)
    const bodyGeometry = new THREE.CylinderGeometry(2.5, 2.5, 8, 16);
    const bodyMaterial = new THREE.MeshPhongMaterial({
        color: 0xff6b9d,
        shininess: 100
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 4;
    group.add(body);
    
    // Arms (raised in celebration)
    const armGeometry = new THREE.CylinderGeometry(0.6, 0.6, 5, 8);
    const armMaterial = new THREE.MeshPhongMaterial({
        color: 0xffd700,
        shininess: 100
    });
    
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-4, 7, 0);
    leftArm.rotation.z = -0.5;
    leftArm.rotation.x = 0.3;
    group.add(leftArm);
    
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(4, 7, 0);
    rightArm.rotation.z = 0.5;
    rightArm.rotation.x = 0.3;
    group.add(rightArm);
    
    // Legs
    const legGeometry = new THREE.CylinderGeometry(0.8, 0.8, 6, 8);
    const legMaterial = new THREE.MeshPhongMaterial({
        color: 0x4a90e2,
        shininess: 100
    });
    
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-1.5, -2, 0);
    group.add(leftLeg);
    
    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(1.5, -2, 0);
    group.add(rightLeg);
    
    // Random position on floor
    const angle = Math.random() * Math.PI * 2;
    const distance = 10 + Math.random() * 40;
    group.position.set(
        Math.cos(angle) * distance,
        0,
        Math.sin(angle) * distance
    );
    
    // Random rotation
    group.rotation.y = Math.random() * Math.PI * 2;
    
    // Store animation properties
    group.userData = {
        bounceSpeed: 0.02 + Math.random() * 0.03,
        bounceAmount: 0.5 + Math.random() * 0.5,
        armSwing: 0,
        baseY: group.position.y
    };
    
    scene.add(group);
    characters.push(group);
}

// Create confetti
function createConfetti() {
    const confettiCount = 200;
    const confettiGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(confettiCount * 3);
    const colors = new Float32Array(confettiCount * 3);
    
    const colorPalette = [
        new THREE.Color(0xff0000),
        new THREE.Color(0x00ff00),
        new THREE.Color(0x0000ff),
        new THREE.Color(0xffff00),
        new THREE.Color(0xff00ff),
        new THREE.Color(0x00ffff)
    ];
    
    for (let i = 0; i < confettiCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 100;
        positions[i3 + 1] = Math.random() * 80 + 10;
        positions[i3 + 2] = (Math.random() - 0.5) * 100;
        
        const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
        colors[i3] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
    }
    
    confettiGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    confettiGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const confettiMaterial = new THREE.PointsMaterial({
        size: 1,
        vertexColors: true,
        transparent: true,
        opacity: 0.8
    });
    
    const confettiSystem = new THREE.Points(confettiGeometry, confettiMaterial);
    scene.add(confettiSystem);
    confetti.push(confettiSystem);
}

// Create balloon
function createBalloon() {
    const group = new THREE.Group();
    
    // Balloon (sphere)
    const balloonGeometry = new THREE.SphereGeometry(2, 16, 16);
    const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const balloonMaterial = new THREE.MeshPhongMaterial({
        color: color,
        shininess: 100,
        emissive: color,
        emissiveIntensity: 0.3
    });
    const balloon = new THREE.Mesh(balloonGeometry, balloonMaterial);
    balloon.position.y = 5;
    group.add(balloon);
    
    // String
    const stringGeometry = new THREE.CylinderGeometry(0.05, 0.05, 10, 4);
    const stringMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const string = new THREE.Mesh(stringGeometry, stringMaterial);
    string.position.y = 0;
    group.add(string);
    
    // Random position
    const angle = Math.random() * Math.PI * 2;
    const distance = 20 + Math.random() * 60;
    group.position.set(
        Math.cos(angle) * distance,
        Math.random() * 30 + 10,
        Math.sin(angle) * distance
    );
    
    group.userData = {
        floatSpeed: 0.01 + Math.random() * 0.02,
        floatAmount: 0.3 + Math.random() * 0.5
    };
    
    scene.add(group);
    balloons.push(group);
}

// Create music note
function createMusicNote() {
    const group = new THREE.Group();
    
    // Note head
    const headGeometry = new THREE.SphereGeometry(0.8, 8, 8);
    const headMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.set(0, 1, 0);
    group.add(head);
    
    // Note stem
    const stemGeometry = new THREE.BoxGeometry(0.2, 3, 0.2);
    const stemMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    const stem = new THREE.Mesh(stemGeometry, stemMaterial);
    stem.position.set(0, -0.5, 0);
    group.add(stem);
    
    // Random position
    group.position.set(
        (Math.random() - 0.5) * 100,
        Math.random() * 50 + 10,
        (Math.random() - 0.5) * 100
    );
    
    group.userData = {
        floatSpeed: 0.02 + Math.random() * 0.03,
        rotationSpeed: 0.01 + Math.random() * 0.02
    };
    
    scene.add(group);
    musicNotes.push(group);
}

// Update party scene
function updatePartyScene() {
    // Animate characters
    characters.forEach(char => {
        // Bouncing animation
        char.position.y = char.userData.baseY + Math.sin(Date.now() * char.userData.bounceSpeed) * char.userData.bounceAmount;
        
        // Arm swinging
        char.userData.armSwing += 0.05;
        const leftArm = char.children.find(child => child.position.x < 0 && child.type === 'Mesh' && child.geometry.type === 'CylinderGeometry');
        const rightArm = char.children.find(child => child.position.x > 0 && child.type === 'Mesh' && child.geometry.type === 'CylinderGeometry');
        if (leftArm) leftArm.rotation.x = 0.3 + Math.sin(char.userData.armSwing) * 0.3;
        if (rightArm) rightArm.rotation.x = 0.3 + Math.sin(char.userData.armSwing) * 0.3;
        
        // Slight rotation
        char.rotation.y += 0.001;
    });
    
    // Animate confetti
    confetti.forEach(confettiSystem => {
        const positions = confettiSystem.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] -= 0.1; // Fall down
            if (positions[i + 1] < 0) {
                positions[i + 1] = 80;
                positions[i] = (Math.random() - 0.5) * 100;
                positions[i + 2] = (Math.random() - 0.5) * 100;
            }
        }
        confettiSystem.geometry.attributes.position.needsUpdate = true;
    });
    
    // Animate balloons
    balloons.forEach(balloon => {
        balloon.position.y += Math.sin(Date.now() * balloon.userData.floatSpeed) * balloon.userData.floatAmount;
        balloon.rotation.y += 0.01;
    });
    
    // Animate music notes
    musicNotes.forEach(note => {
        note.position.y += Math.sin(Date.now() * note.userData.floatSpeed) * 0.5;
        note.rotation.y += note.userData.rotationSpeed;
        note.rotation.z += note.userData.rotationSpeed * 0.5;
    });
    
    // Animate party lights
    partyLights.forEach((light, index) => {
        const time = Date.now() * 0.001;
        light.intensity = 0.5 + Math.sin(time + index) * 0.5;
    });
}

// Space scene functions (keeping existing code)
function createStarfield() {
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 5000;
    const positions = new Float32Array(starCount * 3);
    
    for (let i = 0; i < starCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 2000;
    }
    
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 2,
        transparent: true,
        opacity: 0.8
    });
    
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);
    stars.push(starField);
}

function createPlanets() {
    const planet1 = createPlanet(15, 0x4a90e2, 0, 0, 0);
    planets.push(planet1);
    const planet2 = createPlanet(12, 0xff6b47, 80, 0, -50);
    planets.push(planet2);
    const planet3 = createPlanet(20, 0xffd700, -100, 0, 50);
    planets.push(planet3);
    const planet4 = createPlanet(10, 0x87ceeb, 50, 0, 100);
    planets.push(planet4);
    const planet5 = createPlanet(8, 0xff4500, -60, 0, -100);
    planets.push(planet5);
}

function createPlanet(radius, color, x, y, z) {
    const geometry = new THREE.SphereGeometry(radius, 32, 32);
    const material = new THREE.MeshPhongMaterial({
        color: color,
        shininess: 30,
        specular: 0x222222
    });
    
    const planet = new THREE.Mesh(geometry, material);
    planet.position.set(x, y, z);
    
    const atmosphereGeometry = new THREE.SphereGeometry(radius * 1.1, 32, 32);
    const atmosphereMaterial = new THREE.MeshPhongMaterial({
        color: color,
        transparent: true,
        opacity: 0.2,
        side: THREE.BackSide
    });
    const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
    planet.add(atmosphere);
    
    if (Math.random() > 0.5) {
        const ringGeometry = new THREE.RingGeometry(radius * 1.5, radius * 2, 64);
        const ringMaterial = new THREE.MeshBasicMaterial({
            color: 0x888888,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.6
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.rotation.x = Math.PI / 2;
        planet.add(ring);
    }
    
    scene.add(planet);
    return planet;
}

function createSpaceship(closerToCamera = false) {
    const group = new THREE.Group();
    
    const bodyGeometry = new THREE.ConeGeometry(5, 20, 8);
    const bodyMaterial = new THREE.MeshPhongMaterial({
        color: 0x00ccff,
        shininess: 100,
        emissive: 0x0066aa,
        specular: 0xffffff
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.rotation.z = Math.PI;
    group.add(body);
    
    const wingGeometry = new THREE.BoxGeometry(15, 3, 5);
    const wingMaterial = new THREE.MeshPhongMaterial({
        color: 0x0088ff,
        shininess: 100,
        emissive: 0x003366,
        specular: 0xffffff
    });
    
    const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
    leftWing.position.set(-7, 0, 0);
    group.add(leftWing);
    
    const rightWing = new THREE.Mesh(wingGeometry, wingMaterial);
    rightWing.position.set(7, 0, 0);
    group.add(rightWing);
    
    const engineGeometry = new THREE.CylinderGeometry(1.5, 3, 6, 8);
    const engineMaterial = new THREE.MeshBasicMaterial({
        color: 0xff8800,
        emissive: 0xff6600
    });
    const engine = new THREE.Mesh(engineGeometry, engineMaterial);
    engine.position.set(0, 10, 0);
    group.add(engine);
    
    const shipLight = new THREE.PointLight(0x00aaff, 1, 50);
    shipLight.position.set(0, 0, 0);
    group.add(shipLight);
    
    const trailGeometry = new THREE.BufferGeometry();
    const trailCount = 40;
    const trailPositions = new Float32Array(trailCount * 3);
    const trailMaterial = new THREE.PointsMaterial({
        color: 0xff8800,
        size: 4,
        transparent: true,
        opacity: 1.0
    });
    
    for (let i = 0; i < trailCount * 3; i += 3) {
        trailPositions[i] = (Math.random() - 0.5) * 2;
        trailPositions[i + 1] = 8 + (i / 3) * 0.5;
        trailPositions[i + 2] = (Math.random() - 0.5) * 2;
    }
    
    trailGeometry.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
    const trail = new THREE.Points(trailGeometry, trailMaterial);
    group.add(trail);
    
    const angle = Math.random() * Math.PI * 2;
    const distance = closerToCamera 
        ? 30 + Math.random() * 40
        : 60 + Math.random() * 50;
    group.position.set(
        Math.cos(angle) * distance,
        (Math.random() - 0.5) * 60,
        Math.sin(angle) * distance + (closerToCamera ? 80 : 20)
    );
    
    group.rotation.y = angle + Math.PI;
    
    group.userData = {
        speed: 0.5 + Math.random() * 0.5,
        rotationSpeed: (Math.random() - 0.5) * 0.02,
        trail: trail,
        trailPositions: trailPositions
    };
    
    scene.add(group);
    spaceships.push(group);
    
    if (typeof updateShipCount === 'function') {
        updateShipCount();
    }
}

function updateShipCount() {
    const countElement = document.getElementById('ship-count');
    if (countElement) {
        countElement.textContent = `Spaceships: ${spaceships.length}`;
    }
}

let highlightHelpers = [];
function highlightSpaceships() {
    highlightHelpers.forEach(helper => scene.remove(helper));
    highlightHelpers = [];
    
    spaceships.forEach((ship, index) => {
        const helperGeometry = new THREE.SphereGeometry(8, 16, 16);
        const helperMaterial = new THREE.MeshBasicMaterial({
            color: 0x00ffff,
            transparent: true,
            opacity: 0.3,
            wireframe: true
        });
        const helper = new THREE.Mesh(helperGeometry, helperMaterial);
        helper.position.copy(ship.position);
        scene.add(helper);
        highlightHelpers.push(helper);
        
        setTimeout(() => {
            scene.remove(helper);
            const index = highlightHelpers.indexOf(helper);
            if (index > -1) highlightHelpers.splice(index, 1);
        }, 3000);
    });
}

function updateSpaceships() {
    spaceships.forEach((ship, index) => {
        const direction = new THREE.Vector3(0, 0, -1);
        direction.applyQuaternion(ship.quaternion);
        ship.position.add(direction.multiplyScalar(ship.userData.speed));
        
        ship.rotation.y += ship.userData.rotationSpeed;
        ship.rotation.x += (Math.random() - 0.5) * 0.01;
        
        const trail = ship.userData.trail;
        const positions = trail.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] += ship.userData.speed * 0.1;
            if (positions[i + 1] > 10) {
                positions[i + 1] = 4;
            }
        }
        trail.geometry.attributes.position.needsUpdate = true;
        
        const distance = ship.position.length();
        if (distance > 200) {
            const angle = Math.random() * Math.PI * 2;
            const newDistance = 40 + Math.random() * 50;
            ship.position.set(
                Math.cos(angle) * newDistance,
                (Math.random() - 0.5) * 60,
                Math.sin(angle) * newDistance + 40
            );
            ship.rotation.y = angle + Math.PI;
        }
        
        const center = new THREE.Vector3(0, 0, 0);
        ship.lookAt(center);
    });
}

function updatePlanets() {
    if (!rotationEnabled) return;
    
    planets.forEach((planet, index) => {
        planet.rotation.y += 0.005;
        planet.rotation.x += 0.002;
    });
}

function animate() {
    animationId = requestAnimationFrame(animate);
    
    controls.update();
    
    if (currentScene === 'space') {
        updatePlanets();
        updateSpaceships();
        stars.forEach(star => {
            star.rotation.y += 0.0001;
        });
    } else if (currentScene === 'party') {
        updatePartyScene();
    }
    
    renderer.render(scene, camera);
}

function toggleRotation() {
    rotationEnabled = !rotationEnabled;
    const button = document.getElementById('toggle-rotation');
    if (button) {
        button.textContent = rotationEnabled ? 'Pause Rotation' : 'Resume Rotation';
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// Initialize when page loads
init();
