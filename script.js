// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.getElementById('container').appendChild(renderer.domElement);

// Lighting setup for realistic Earth
const ambientLight = new THREE.AmbientLight(0x333333, 0.5);
scene.add(ambientLight);

// Sun light
const sunLight = new THREE.DirectionalLight(0xffffff, 1.5);
sunLight.position.set(5, 3, 5);
sunLight.castShadow = true;
sunLight.shadow.mapSize.width = 2048;
sunLight.shadow.mapSize.height = 2048;
scene.add(sunLight);

// Create globe
const globeRadius = 2.5;
const globeGeometry = new THREE.SphereGeometry(globeRadius, 128, 128);

// Texture loader
const textureLoader = new THREE.TextureLoader();

// Load Earth textures from NASA or other public domain sources
const earthDayMap = textureLoader.load(
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_atmos_2048.jpg',
    function(texture) {
        console.log('Earth texture loaded');
        document.getElementById('loading').style.display = 'none';
    },
    function(xhr) {
        console.log((xhr.loaded / xhr.total * 100) + '% loaded');
    },
    function(error) {
        console.log('Error loading texture, using fallback');
        // Fallback to procedural texture
        globeMaterial.map = createFallbackEarthTexture();
        document.getElementById('loading').style.display = 'none';
    }
);

// Load bump map for elevation
const earthBumpMap = textureLoader.load(
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_normal_2048.jpg',
    function(texture) {
        console.log('Bump map loaded');
    },
    function(xhr) {},
    function(error) {
        console.log('Error loading bump map, using fallback');
        globeMaterial.bumpMap = createFallbackBumpMap();
    }
);

// Load specular map (water reflects more light)
const earthSpecularMap = textureLoader.load(
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_specular_2048.jpg',
    function(texture) {
        console.log('Specular map loaded');
    },
    function(xhr) {},
    function(error) {
        console.log('Error loading specular map');
    }
);

// Load cloud texture
const earthCloudsMap = textureLoader.load(
    'https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/textures/planets/earth_clouds_1024.png',
    function(texture) {
        console.log('Cloud texture loaded');
    },
    function(xhr) {},
    function(error) {
        console.log('Error loading cloud texture, using fallback');
        cloudMaterial.map = createFallbackCloudTexture();
    }
);

// Fallback texture creation functions
function createFallbackEarthTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    
    // Create gradient for ocean
    const oceanGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    oceanGradient.addColorStop(0, '#1a4d7a');
    oceanGradient.addColorStop(0.5, '#0f3057');
    oceanGradient.addColorStop(1, '#1a4d7a');
    ctx.fillStyle = oceanGradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add realistic continent shapes
    ctx.fillStyle = '#2d5016';
    
    // Draw more accurate continent shapes
    // Africa
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.52, canvas.height * 0.3);
    ctx.quadraticCurveTo(canvas.width * 0.58, canvas.height * 0.35, canvas.width * 0.57, canvas.height * 0.45);
    ctx.quadraticCurveTo(canvas.width * 0.56, canvas.height * 0.65, canvas.width * 0.53, canvas.height * 0.7);
    ctx.quadraticCurveTo(canvas.width * 0.48, canvas.height * 0.65, canvas.width * 0.47, canvas.height * 0.5);
    ctx.quadraticCurveTo(canvas.width * 0.48, canvas.height * 0.35, canvas.width * 0.52, canvas.height * 0.3);
    ctx.fill();
    
    // Europe
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.48, canvas.height * 0.25);
    ctx.quadraticCurveTo(canvas.width * 0.52, canvas.height * 0.22, canvas.width * 0.55, canvas.height * 0.28);
    ctx.quadraticCurveTo(canvas.width * 0.53, canvas.height * 0.32, canvas.width * 0.5, canvas.height * 0.3);
    ctx.quadraticCurveTo(canvas.width * 0.47, canvas.height * 0.28, canvas.width * 0.48, canvas.height * 0.25);
    ctx.fill();
    
    // Asia
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.55, canvas.height * 0.25);
    ctx.quadraticCurveTo(canvas.width * 0.7, canvas.height * 0.2, canvas.width * 0.8, canvas.height * 0.3);
    ctx.quadraticCurveTo(canvas.width * 0.75, canvas.height * 0.4, canvas.width * 0.65, canvas.height * 0.35);
    ctx.quadraticCurveTo(canvas.width * 0.58, canvas.height * 0.32, canvas.width * 0.55, canvas.height * 0.25);
    ctx.fill();
    
    // North America
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.15, canvas.height * 0.25);
    ctx.quadraticCurveTo(canvas.width * 0.25, canvas.height * 0.2, canvas.width * 0.28, canvas.height * 0.35);
    ctx.quadraticCurveTo(canvas.width * 0.25, canvas.height * 0.45, canvas.width * 0.2, canvas.height * 0.4);
    ctx.quadraticCurveTo(canvas.width * 0.12, canvas.height * 0.35, canvas.width * 0.15, canvas.height * 0.25);
    ctx.fill();
    
    // South America
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.28, canvas.height * 0.5);
    ctx.quadraticCurveTo(canvas.width * 0.3, canvas.height * 0.55, canvas.width * 0.28, canvas.height * 0.7);
    ctx.quadraticCurveTo(canvas.width * 0.25, canvas.height * 0.75, canvas.width * 0.23, canvas.height * 0.72);
    ctx.quadraticCurveTo(canvas.width * 0.22, canvas.height * 0.6, canvas.width * 0.25, canvas.height * 0.52);
    ctx.quadraticCurveTo(canvas.width * 0.27, canvas.height * 0.5, canvas.width * 0.28, canvas.height * 0.5);
    ctx.fill();
    
    // Australia
    ctx.beginPath();
    ctx.moveTo(canvas.width * 0.75, canvas.height * 0.65);
    ctx.quadraticCurveTo(canvas.width * 0.82, canvas.height * 0.63, canvas.width * 0.83, canvas.height * 0.7);
    ctx.quadraticCurveTo(canvas.width * 0.8, canvas.height * 0.73, canvas.width * 0.76, canvas.height * 0.72);
    ctx.quadraticCurveTo(canvas.width * 0.73, canvas.height * 0.68, canvas.width * 0.75, canvas.height * 0.65);
    ctx.fill();
    
    // Antarctica (bottom)
    ctx.fillStyle = '#e8e8e8';
    ctx.fillRect(0, canvas.height * 0.9, canvas.width, canvas.height * 0.1);
    
    // Add texture details
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;
    
    for (let i = 0; i < data.length; i += 4) {
        const noise = Math.random() * 10 - 5;
        data[i] = Math.max(0, Math.min(255, data[i] + noise));
        data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
        data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
    }
    
    ctx.putImageData(imageData, 0, 0);
    
    return new THREE.CanvasTexture(canvas);
}

function createFallbackBumpMap() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    // Ocean (dark - no elevation)
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Land elevation
    ctx.fillStyle = '#444444';
    
    // Similar continent shapes but smaller for bump map
    // Draw continents matching the main texture...
    // (Simplified for brevity - would include all continents)
    
    return new THREE.CanvasTexture(canvas);
}

function createFallbackCloudTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Create more realistic cloud patterns
    for (let i = 0; i < 150; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const radiusX = Math.random() * 50 + 20;
        const radiusY = Math.random() * 30 + 10;
        const rotation = Math.random() * Math.PI;
        const opacity = Math.random() * 0.4 + 0.1;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, radiusX);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
        gradient.addColorStop(0.5, `rgba(255, 255, 255, ${opacity * 0.5})`);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(-radiusX, -radiusY, radiusX * 2, radiusY * 2);
        ctx.restore();
    }
    
    return new THREE.CanvasTexture(canvas);
}

// Globe material
const globeMaterial = new THREE.MeshPhongMaterial({
    map: earthDayMap,
    bumpMap: earthBumpMap,
    bumpScale: 0.05,
    specularMap: earthSpecularMap,
    specular: new THREE.Color('grey'),
    shininess: 20
});

const globe = new THREE.Mesh(globeGeometry, globeMaterial);
globe.castShadow = true;
globe.receiveShadow = true;
scene.add(globe);

// Cloud layer
const cloudGeometry = new THREE.SphereGeometry(globeRadius + 0.03, 64, 64);
const cloudMaterial = new THREE.MeshPhongMaterial({
    map: earthCloudsMap,
    transparent: true,
    opacity: 0.8,
    depthWrite: false,
    side: THREE.DoubleSide
});
const clouds = new THREE.Mesh(cloudGeometry, cloudMaterial);
scene.add(clouds);

// Atmosphere with shader for realistic glow
const atmosphereGeometry = new THREE.SphereGeometry(globeRadius + 0.15, 64, 64);
const atmosphereMaterial = new THREE.ShaderMaterial({
    vertexShader: `
        varying vec3 vNormal;
        void main() {
            vNormal = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        varying vec3 vNormal;
        void main() {
            float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.0);
            gl_FragColor = vec4(0.3, 0.6, 1.0, 1.0) * intensity;
        }
    `,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true
});
const atmosphere = new THREE.Mesh(atmosphereGeometry, atmosphereMaterial);
scene.add(atmosphere);

// Stars background
const starsGeometry = new THREE.BufferGeometry();
const starsMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.7,
    transparent: true
});

const starsVertices = [];
for (let i = 0; i < 10000; i++) {
    const x = (Math.random() - 0.5) * 2000;
    const y = (Math.random() - 0.5) * 2000;
    const z = (Math.random() - 0.5) * 2000;
    starsVertices.push(x, y, z);
}

starsGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starsVertices, 3));
const stars = new THREE.Points(starsGeometry, starsMaterial);
scene.add(stars);

// Camera position
camera.position.z = 7;

// Controls - Modified for scroll rotation
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.rotateSpeed = 0.8;
controls.enableZoom = false; // Disable zoom
controls.enablePan = false; // Disable pan
controls.minDistance = 7;
controls.maxDistance = 7;
controls.mouseButtons = {
    LEFT: THREE.MOUSE.ROTATE,
    MIDDLE: null,
    RIGHT: null
};

// Auto-rotation
let autoRotate = true;
let scrollRotationSpeed = 0;
let targetScrollRotation = 0;

// Custom scroll handling for rotation
let lastScrollTime = Date.now();
window.addEventListener('wheel', (event) => {
    event.preventDefault();
    
    // Calculate rotation based on scroll - increased sensitivity
    const scrollDelta = event.deltaY * 0.003;
    targetScrollRotation += scrollDelta;
    
    // Stop auto-rotation when scrolling
    autoRotate = false;
    lastScrollTime = Date.now();
    
    // Resume auto-rotation after 2 seconds of no scrolling
    clearTimeout(rotationTimeout);
    rotationTimeout = setTimeout(() => {
        autoRotate = true;
        targetScrollRotation = 0;
    }, 2000);
}, { passive: false });

// Mouse interaction
let isDragging = false;
renderer.domElement.addEventListener('mousedown', () => {
    isDragging = true;
    autoRotate = false;
});

renderer.domElement.addEventListener('mouseup', () => {
    isDragging = false;
    clearTimeout(rotationTimeout);
    rotationTimeout = setTimeout(() => {
        autoRotate = true;
    }, 3000);
});

// Resume auto-rotation after 3 seconds of no interaction
let rotationTimeout;

// Touch support for mobile
renderer.domElement.addEventListener('touchstart', () => {
    autoRotate = false;
});

renderer.domElement.addEventListener('touchend', () => {
    clearTimeout(rotationTimeout);
    rotationTimeout = setTimeout(() => {
        autoRotate = true;
    }, 3000);
});

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    
    // Smooth scroll rotation
    scrollRotationSpeed = THREE.MathUtils.lerp(scrollRotationSpeed, targetScrollRotation, 0.15);
    
    // Apply rotation
    if (Math.abs(scrollRotationSpeed) > 0.0001) {
        globe.rotation.y += scrollRotationSpeed;
        clouds.rotation.y += scrollRotationSpeed * 1.2;
        targetScrollRotation *= 0.92; // Damping
    } else if (autoRotate) {
        globe.rotation.y += 0.001;
        clouds.rotation.y += 0.0013;
    }
    
    // Rotate stars slowly for depth
    stars.rotation.y += 0.0001;
    
    // Update controls
    controls.update();
    
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start animation
animate();
