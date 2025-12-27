class RubiksCube {
    constructor(containerId, config = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.config = {
            size: 1,
            gap: 0.05,
            ...config
        };

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(
            50,
            this.container.clientWidth / this.container.clientHeight,
            0.1,
            1000
        );

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setClearColor(0xf1f5f9, 1);
        this.container.appendChild(this.renderer.domElement);

        this.cubeGroup = new THREE.Group();
        this.scene.add(this.cubeGroup);

        this.camera.position.set(4, 4, 4);
        this.camera.lookAt(0, 0, 0);

        // Mouse controls
        this.isDragging = false;
        this.previousMousePosition = { x: 0, y: 0 };
        this.rotation = { x: -0.5, y: 0.5 };

        this.setupLights();
        this.setupControls();
        this.createCube();
        this.animate();

        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
    }

    setupLights() {
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
        this.scene.add(ambientLight);

        const directionalLight1 = new THREE.DirectionalLight(0xffffff, 0.5);
        directionalLight1.position.set(5, 5, 5);
        this.scene.add(directionalLight1);

        const directionalLight2 = new THREE.DirectionalLight(0xffffff, 0.3);
        directionalLight2.position.set(-5, -5, -5);
        this.scene.add(directionalLight2);
    }

    setupControls() {
        this.renderer.domElement.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            this.previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        this.renderer.domElement.addEventListener('mousemove', (e) => {
            if (this.isDragging) {
                const deltaX = e.clientX - this.previousMousePosition.x;
                const deltaY = e.clientY - this.previousMousePosition.y;

                this.rotation.y += deltaX * 0.01;
                this.rotation.x += deltaY * 0.01;

                this.previousMousePosition = { x: e.clientX, y: e.clientY };
            }
        });

        this.renderer.domElement.addEventListener('mouseup', () => {
            this.isDragging = false;
        });

        this.renderer.domElement.addEventListener('mouseleave', () => {
            this.isDragging = false;
        });

        // Touch controls
        this.renderer.domElement.addEventListener('touchstart', (e) => {
            this.isDragging = true;
            this.previousMousePosition = {
                x: e.touches[0].clientX,
                y: e.touches[0].clientY
            };
        });

        this.renderer.domElement.addEventListener('touchmove', (e) => {
            if (this.isDragging && e.touches.length > 0) {
                const deltaX = e.touches[0].clientX - this.previousMousePosition.x;
                const deltaY = e.touches[0].clientY - this.previousMousePosition.y;

                this.rotation.y += deltaX * 0.01;
                this.rotation.x += deltaY * 0.01;

                this.previousMousePosition = {
                    x: e.touches[0].clientX,
                    y: e.touches[0].clientY
                };
            }
        });

        this.renderer.domElement.addEventListener('touchend', () => {
            this.isDragging = false;
        });
    }

    createCubelet(x, y, z, colors) {
        const size = this.config.size;
        const geometry = new THREE.BoxGeometry(size, size, size);

        // Create materials for each face
        const materials = [
            new THREE.MeshStandardMaterial({ color: colors.right || 0x1a1a1a }), // Right (red)
            new THREE.MeshStandardMaterial({ color: colors.left || 0x1a1a1a }),  // Left (orange)
            new THREE.MeshStandardMaterial({ color: colors.top || 0x1a1a1a }),   // Top (white)
            new THREE.MeshStandardMaterial({ color: colors.bottom || 0x1a1a1a }), // Bottom (yellow)
            new THREE.MeshStandardMaterial({ color: colors.front || 0x1a1a1a }), // Front (green)
            new THREE.MeshStandardMaterial({ color: colors.back || 0x1a1a1a })   // Back (blue)
        ];

        const cubelet = new THREE.Mesh(geometry, materials);

        const offset = (size + this.config.gap);
        cubelet.position.set(x * offset, y * offset, z * offset);

        // Add edge lines
        const edges = new THREE.EdgesGeometry(geometry);
        const line = new THREE.LineSegments(
            edges,
            new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 2 })
        );
        cubelet.add(line);

        return cubelet;
    }

    createCube(pattern = 'solved') {
        // Clear existing cubes
        while(this.cubeGroup.children.length > 0) {
            this.cubeGroup.remove(this.cubeGroup.children[0]);
        }

        // Standard Rubik's cube colors
        const WHITE = 0xffffff;
        const YELLOW = 0xffff00;
        const RED = 0xff0000;
        const ORANGE = 0xff8800;
        const GREEN = 0x00ff00;
        const BLUE = 0x0000ff;
        const BLACK = 0x1a1a1a;

        // Create 3x3x3 cube
        for (let x = -1; x <= 1; x++) {
            for (let y = -1; y <= 1; y++) {
                for (let z = -1; z <= 1; z++) {
                    // Skip center piece
                    if (x === 0 && y === 0 && z === 0) continue;

                    const colors = {
                        right: x === 1 ? RED : BLACK,
                        left: x === -1 ? ORANGE : BLACK,
                        top: y === 1 ? WHITE : BLACK,
                        bottom: y === -1 ? YELLOW : BLACK,
                        front: z === 1 ? GREEN : BLACK,
                        back: z === -1 ? BLUE : BLACK
                    };

                    const cubelet = this.createCubelet(x, y, z, colors);
                    this.cubeGroup.add(cubelet);
                }
            }
        }
    }

    setPattern(pattern) {
        // This method can be extended to show specific patterns
        // For now, it will display the standard solved cube
        this.createCube(pattern);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        if (!this.isDragging) {
            // Auto-rotate slowly
            this.rotation.y += 0.002;
        }

        this.cubeGroup.rotation.x = this.rotation.x;
        this.cubeGroup.rotation.y = this.rotation.y;

        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        if (!this.container) return;

        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }

    updateColors(colorConfig) {
        // Method to update specific cubelet colors based on algorithm state
        // This can be used to highlight specific pieces
        this.createCube();

        // Apply custom color configuration if provided
        if (colorConfig && colorConfig.cubelets) {
            colorConfig.cubelets.forEach(config => {
                const cubelet = this.cubeGroup.children[config.index];
                if (cubelet && config.colors) {
                    cubelet.material.forEach((mat, idx) => {
                        const face = ['right', 'left', 'top', 'bottom', 'front', 'back'][idx];
                        if (config.colors[face]) {
                            mat.color.setHex(config.colors[face]);
                        }
                    });
                }
            });
        }
    }
}
