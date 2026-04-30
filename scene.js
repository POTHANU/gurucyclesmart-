// 3D Cinematic Scene for Futuristic Bike Parts
const canvas = document.getElementById('hero-3d');
if (canvas) {
    const scene = new THREE.Scene();
    // Soft light fog matching the light background
    scene.fog = new THREE.FogExp2(0xf8f9fa, 0.03);

    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 20;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6); // Brighter ambient
    scene.add(ambientLight);

    const spotLight1 = new THREE.SpotLight(0x0072ff, 4); // Electric Blue
    spotLight1.position.set(-10, 10, 10);
    scene.add(spotLight1);

    const spotLight2 = new THREE.SpotLight(0x00c6ff, 4); // Neon Cyan
    spotLight2.position.set(10, -10, 10);
    scene.add(spotLight2);

    // Group for all parts
    const bikePartsGroup = new THREE.Group();
    scene.add(bikePartsGroup);

    // Premium Material (Glassy/Metallic, adjusted for light theme)
    const glassMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.8,
        roughness: 0.1,
        transmission: 0.8,
        thickness: 0.5,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
    });

    const neonMaterial = new THREE.MeshStandardMaterial({
        color: 0x0072ff,
        emissive: 0x0072ff,
        emissiveIntensity: 0.8,
        wireframe: true
    });

    // Create Abstract Cycle Parts
    const parts = [];

    // Outer Rim
    const rim = new THREE.Mesh(new THREE.TorusGeometry(5, 0.2, 16, 100), glassMaterial);
    parts.push({ mesh: rim, x: 5, y: 0, z: 0, rx: 0.01, ry: 0.02 });
    
    // Abstract Hub
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1.5, 32), neonMaterial);
    parts.push({ mesh: hub, x: 5, y: 0, z: 0, rx: -0.02, ry: 0.01 });

    // Floating Gears
    for(let i=0; i<3; i++) {
        const gear = new THREE.Mesh(new THREE.TorusGeometry(1.5 + i*0.5, 0.1, 16, 32), glassMaterial);
        parts.push({ mesh: gear, x: 5 + (Math.random()*4-2), y: Math.random()*4-2, z: Math.random()*4-2, rx: Math.random()*0.05, ry: Math.random()*0.05 });
    }

    // Add to group and scene
    parts.forEach(p => {
        p.mesh.position.set(p.x + (Math.random()*20 - 10), p.y + (Math.random()*20 - 10), p.z + 10); // Start exploded
        bikePartsGroup.add(p.mesh);
    });

    // Particle Field (Stars/Dust)
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 500;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 40;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.05,
        color: 0x0072ff, // Electric Blue particles
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending
    });
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Mouse Tracking
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX);
        mouseY = (event.clientY - windowHalfY);
    });

    // Assembly Animation (GSAP handles smooth positioning)
    gsap.to(parts.map(p => p.mesh.position), {
        x: (i) => parts[i].x,
        y: (i) => parts[i].y,
        z: (i) => parts[i].z,
        duration: 4,
        ease: "power4.out",
        delay: 1.5 // Wait for preloader
    });

    // Animation Loop
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const elapsedTime = clock.getElapsedTime();

        // Rotate individual parts
        parts.forEach(p => {
            p.mesh.rotation.x += p.rx;
            p.mesh.rotation.y += p.ry;
        });

        // Float entire group
        bikePartsGroup.position.y = Math.sin(elapsedTime * 0.5) * 0.5;

        // Particle rotation
        particlesMesh.rotation.y = -elapsedTime * 0.05;

        // Mouse Parallax Effect
        targetX = mouseX * 0.001;
        targetY = mouseY * 0.001;
        
        bikePartsGroup.rotation.x += 0.05 * (targetY - bikePartsGroup.rotation.x);
        bikePartsGroup.rotation.y += 0.05 * (targetX - bikePartsGroup.rotation.y);

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
