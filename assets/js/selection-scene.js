import * as THREE from "three";

const container = document.getElementById("scene-container");
const canvas = document.getElementById("portfolio-canvas");
const urlElement = document.getElementById("portfolio-section-urls");

if (!container || !canvas || !urlElement) {
    throw new Error("Required portfolio scene elements are missing.");
}

const sections = [
    {
        title: "PORTFOLIO",
        description: "Explore my work and professional profile.",
        url: urlElement.dataset.home,
        color: "#2563eb",
        position: [-4.5, 0, 0]
    },
    {
        title: "PROJECTS",
        description: "Explore my software and game development projects.",
        url: urlElement.dataset.projects,
        color: "#0891b2",
        position: [-1.5, 0, 0]
    },
    {
        title: "ABOUT",
        description: "Learn about my background, education and skills.",
        url: urlElement.dataset.about,
        color: "#4f46e5",
        position: [1.5, 0, 0]
    },
    {
        title: "CONTACT",
        description: "Find my professional contact information.",
        url: urlElement.dataset.contact,
        color: "#0d9488",
        position: [4.5, 0, 0]
    }
];

const scene = new THREE.Scene();

scene.background = new THREE.Color("#050914");
scene.fog = new THREE.Fog("#050914", 12, 28);

const camera = new THREE.PerspectiveCamera(
    55,
    container.clientWidth / container.clientHeight,
    0.1,
    100
);

camera.position.set(0, 3.5, 13);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.setSize(
    container.clientWidth,
    container.clientHeight
);

renderer.outputColorSpace = THREE.SRGBColorSpace;

scene.add(
    new THREE.AmbientLight(0xffffff, 1.2)
);

const mainLight = new THREE.PointLight(0x3b82f6, 80);
mainLight.position.set(0, 5, 5);
scene.add(mainLight);

const secondaryLight = new THREE.PointLight(0x0891b2, 45);
secondaryLight.position.set(-6, 2, -3);
scene.add(secondaryLight);

// Floor grid
const grid = new THREE.GridHelper(
    40,
    40,
    0x1d4ed8,
    0x14213d
);

grid.position.y = -2;
scene.add(grid);

// Create a canvas texture for a cube face.
function createFaceTexture(title, color, faceNumber) {
    const textureCanvas = document.createElement("canvas");

    textureCanvas.width = 512;
    textureCanvas.height = 512;

    const context = textureCanvas.getContext("2d");

    context.fillStyle = "#071426";
    context.fillRect(0, 0, 512, 512);

    context.strokeStyle = color;
    context.lineWidth = 12;
    context.strokeRect(12, 12, 488, 488);

    context.fillStyle = color;
    context.globalAlpha = 0.15;
    context.fillRect(24, 24, 464, 464);
    context.globalAlpha = 1;

    context.textAlign = "center";
    context.textBaseline = "middle";

    context.fillStyle = "#ffffff";
    context.font = "bold 42px Arial";
    context.fillText(title, 256, 235);

    context.fillStyle = color;
    context.font = "24px Arial";
    context.fillText("SECTION " + faceNumber, 256, 290);

    const texture = new THREE.CanvasTexture(textureCanvas);

    texture.colorSpace = THREE.SRGBColorSpace;

    return texture;
}

// Create one cube for each portfolio section.
function createCube(section, index) {
    const materials = [];

    for (let face = 0; face < 6; face++) {
        const texture = createFaceTexture(
            section.title,
            section.color,
            face + 1
        );

        materials.push(
            new THREE.MeshStandardMaterial({
                map: texture,
                roughness: 0.45,
                metalness: 0.3
            })
        );
    }

    const geometry = new THREE.BoxGeometry(1.7, 1.7, 1.7);

    const cube = new THREE.Mesh(geometry, materials);

    cube.position.set(...section.position);

    cube.rotation.set(
        0.3,
        index * 0.7,
        0.2
    );

    cube.userData = {
        section,
        index,
        baseScale: 1
    };

    scene.add(cube);

    return cube;
}

const cubes = sections.map(createCube);

// Background particles.
const particlePositions = [];

for (let i = 0; i < 180; i++) {
    particlePositions.push(
        (Math.random() - 0.5) * 30,
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 20
    );
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(particlePositions, 3)
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0x60a5fa,
    size: 0.035
});

const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
);

scene.add(particles);

// Selection interface.
const titleElement = document.getElementById("selection-title");

const descriptionElement =
    document.getElementById("selection-description");

const enterLink = document.getElementById("enter-link");

let selectedIndex = 0;
let hoveredCube = null;

function selectCube(index) {
    selectedIndex = (index + cubes.length) % cubes.length;

    const section = sections[selectedIndex];

    titleElement.textContent = section.title;
    descriptionElement.textContent = section.description;
    enterLink.href = section.url;
}

selectCube(0);

// Mouse raycasting.
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function updatePointer(event) {
    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const intersections = raycaster.intersectObjects(cubes);

    if (intersections.length > 0) {
        hoveredCube = intersections[0].object;

        selectCube(hoveredCube.userData.index);
    } else {
        hoveredCube = null;
    }
}

renderer.domElement.addEventListener(
    "pointermove",
    updatePointer
);

renderer.domElement.addEventListener(
    "pointerleave",
    () => {
        hoveredCube = null;
    }
);

renderer.domElement.addEventListener(
    "pointerdown",
    event => {
        updatePointer(event);

        if (hoveredCube) {
            window.location.href =
                hoveredCube.userData.section.url;
        }
    }
);

// Keyboard navigation.
window.addEventListener("keydown", event => {
    if (
        event.key === "ArrowRight" ||
        event.key === "ArrowDown"
    ) {
        selectCube(selectedIndex + 1);
    }

    if (
        event.key === "ArrowLeft" ||
        event.key === "ArrowUp"
    ) {
        selectCube(selectedIndex - 1);
    }

    if (event.key === "Enter") {
        window.location.href = sections[selectedIndex].url;
    }
});

// Responsive camera.
function resizeScene() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;

    if (width < 650) {
        camera.position.set(0, 4, 19);
    } else {
        camera.position.set(0, 3.5, 13);
    }

    camera.lookAt(0, 0, 0);

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);
}

window.addEventListener("resize", resizeScene);

// Animation.
const clock = new THREE.Clock();

const temporaryScale = new THREE.Vector3();

function animate() {
    const elapsed = clock.getElapsedTime();

    cubes.forEach((cube, index) => {
        cube.rotation.x += 0.002;
        cube.rotation.y += 0.004;

        cube.position.y =
            0.2 + Math.sin(elapsed * 1.5 + index) * 0.2;

        const targetScale =
            cube === hoveredCube ? 1.2 : 1;

        temporaryScale.setScalar(targetScale);

        cube.scale.lerp(temporaryScale, 0.08);
    });

    particles.rotation.y = elapsed * 0.015;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// Pause the animation when leaving the page.
window.addEventListener("pagehide", event => {
    renderer.setAnimationLoop(null);
    clock.stop();

    // Only dispose resources if the browser is not keeping
    // this page in its back-forward cache.
    if (!event.persisted) {
        cubes.forEach(cube => {
            cube.geometry.dispose();

            cube.material.forEach(material => {
                material.map?.dispose();
                material.dispose();
            });
        });

        particleGeometry.dispose();
        particleMaterial.dispose();
        renderer.dispose();
    }
});

// Resume the animation when returning through browser history.
window.addEventListener("pageshow", event => {
    if (event.persisted) {
        clock.start();
        renderer.setAnimationLoop(animate);
    }
});
