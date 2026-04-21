const ThreeEffects = {
    scene: null,
    camera: null,
    renderer: null,
    particles: [],
    connections: [],
    mouseX: 0,
    mouseY: 0,
    targetX: 0,
    targetY: 0,
    time: 0,

    init() {
        this.createScene();
        this.createParticlesGrid();
        this.createConnections();
        this.animate();
        this.addEventListeners();
    },

    createScene() {
        const container = document.querySelector('.animated-bg');
        
        this.scene = new THREE.Scene();
        
        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 50;

        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        container.appendChild(this.renderer.domElement);
        this.renderer.domElement.style.position = 'absolute';
        this.renderer.domElement.style.top = '0';
        this.renderer.domElement.style.left = '0';
        this.renderer.domElement.style.zIndex = '0';
        this.renderer.domElement.style.pointerEvents = 'none';
        this.renderer.domElement.style.opacity = '1';
    },

    createParticlesGrid() {
        const geometry = new THREE.IcosahedronGeometry(0.4, 0);
        const material = new THREE.MeshBasicMaterial({ 
            color: 0x1A8CFF, 
            transparent: true, 
            opacity: 0.7 
        });

        const gridSize = 25;
        const spacing = 12;

        for (let x = 0; x < gridSize; x++) {
            for (let y = 0; y < gridSize; y++) {
                for (let z = 0; z < 3; z++) {
                    const particle = new THREE.Mesh(geometry, material.clone());
                    
                    const spreadX = (x - gridSize/2) * spacing;
                    const spreadY = (y - gridSize/2) * spacing;
                    const spreadZ = (z - 1) * 20;
                    
                    particle.position.set(
                        spreadX + (Math.random() - 0.5) * 4,
                        spreadY + (Math.random() - 0.5) * 4,
                        spreadZ
                    );

                    const scale = 0.3 + Math.random() * 0.7;
                    particle.scale.set(scale, scale, scale);

                    particle.userData = {
                        originalX: particle.position.x,
                        originalY: particle.position.y,
                        originalZ: particle.position.z,
                        phase: Math.random() * Math.PI * 2,
                        floatSpeed: 0.3 + Math.random() * 0.4,
                        rotSpeed: (Math.random() - 0.5) * 0.02
                    };

                    this.particles.push(particle);
                    this.scene.add(particle);
                }
            }
        }
    },

    createConnections() {
        const material = new THREE.LineBasicMaterial({ 
            color: 0x1A8CFF, 
            transparent: true, 
            opacity: 0.08 
        });

        this.connectionMaterial = material;
    },

    addEventListeners() {
        document.addEventListener('mousemove', (e) => {
            this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        window.addEventListener('resize', () => {
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    },

    animate() {
        requestAnimationFrame(() => this.animate());

        this.time += 0.008;

        this.targetX += (this.mouseX * 8 - this.targetX) * 0.03;
        this.targetY += (this.mouseY * 8 - this.targetY) * 0.03;

        this.camera.position.x = this.targetX;
        this.camera.position.y = this.targetY;
        this.camera.lookAt(this.scene.position);

        this.particles.forEach((particle, index) => {
            const { originalX, originalY, originalZ, phase, floatSpeed, rotSpeed } = particle.userData;
            
            particle.position.x = originalX + Math.sin(this.time * floatSpeed + phase) * 1.5;
            particle.position.y = originalY + Math.cos(this.time * floatSpeed + phase * 0.7) * 1.5;
            particle.position.z = originalZ + Math.sin(this.time * 0.5 + phase) * 2;

            particle.rotation.x += rotSpeed;
            particle.rotation.y += rotSpeed * 0.7;

            const dist = Math.sqrt(
                Math.pow(particle.position.x - this.camera.position.x * 2, 2) + 
                Math.pow(particle.position.y - this.camera.position.y * 2, 2)
            );
            
            const intensity = Math.max(0.1, 1 - dist / 80);
            particle.material.opacity = 0.2 + intensity * 0.6;
            
            const scale = 0.3 + intensity * 0.5;
            particle.scale.set(scale, scale, scale);
        });

        this.renderer.render(this.scene, this.camera);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => ThreeEffects.init();
    document.head.appendChild(script);
});