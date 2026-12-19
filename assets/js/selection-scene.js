
import * as THREE from "three";

const container = document.getElementById("scene-container");
const canvas = document.getElementById("portfolio-canvas");
const urlElement = document.getElementById("portfolio-section-urls");

if (!container || !canvas || !urlElement) {
    throw new Error("Required portfolio scene elements are missing.");
}

// ============================================================
// PORTFOLIO CONTENT
// ============================================================

const sections = [
    {
        title: "PORTFOLIO",
        description: "Explore my work and professional profile.",
        url: urlElement.dataset.home,
        color: "#2563eb",
        position: [-4.5, 0, 0],

        faces: [
            {
                title: "WELCOME",
                description: "Welcome to my personal portfolio. This is where you can explore my background, projects and technical interests."
            },
            {
                title: "DEVELOPMENT",
                description: "I enjoy developing software that combines practical functionality, problem-solving and thoughtful design."
            },
            {
                title: "PROJECTS",
                description: "Explore applications and games that demonstrate my programming experience and development skills."
            },
            {
                title: "TECHNOLOGY",
                description: "My work includes C#, ASP.NET MVC, JavaScript, SQL, Kotlin and other technologies."
            },
            {
                title: "APPROACH",
                description: "I enjoy understanding how systems work, breaking problems into smaller components and building solutions step by step."
            },
            {
                title: "GITHUB",
                description: "Visit my GitHub profile to explore my repositories and source code."
            }
        ]
    },

    {
        title: "PROJECTS",
        description: "Explore my software and game development projects.",
        url: urlElement.dataset.projects,
        color: "#0891b2",
        position: [-1.5, 0, 0],

        faces: [
            {
                title: "ASSET TRACKING",
                description: "An ASP.NET MVC application for managing equipment inventory, reservations, checkouts and returns."
            },
            {
                title: "EVENT PHOTO APP",
                description: "An Android application built with Kotlin and Jetpack Compose that allows participants to share photographs within events."
            },
            {
                title: "WEBKUZA",
                description: "A browser-based 2D fighting game featuring eight-directional movement, animation systems and hitbox-based combat."
            },
            {
                title: "BACKEND",
                description: "My application development experience includes database integration, CRUD operations, Entity Framework and server-side functionality."
            },
            {
                title: "GAME SYSTEMS",
                description: "My game development work explores character movement, combat systems, animation handling, enemy behaviour and collision detection."
            },
            {
                title: "SOURCE CODE",
                description: "Explore the source code and technical details of my projects through their GitHub repositories."
            }
        ]
    },

    {
        title: "ABOUT",
        description: "Learn about my background, education and skills.",
        url: urlElement.dataset.about,
        color: "#4f46e5",
        position: [1.5, 0, 0],

        faces: [
            {
                title: "INTRODUCTION",
                description: "I am a Computer Science Technology student with an interest in software development and game development."
            },
            {
                title: "EDUCATION",
                description: "Computer Science Technology student. Expected graduation: 2027."
            },
            {
                title: "PROGRAMMING",
                description: "My programming experience includes C#, JavaScript, Python and SQL."
            },
            {
                title: "FRAMEWORKS",
                description: "I have worked with ASP.NET MVC, Entity Framework, React, Node.js, Jetpack Compose and Firebase."
            },
            {
                title: "TOOLS",
                description: "Tools I have used include Git, GitHub, Visual Studio, Visual Studio Code, Android Studio and SQL Server."
            },
            {
                title: "LANGUAGES",
                description: "I am fluent in both French and English."
            }
        ]
    },

    {
        title: "CONTACT",
        description: "Find my professional contact information.",
        url: urlElement.dataset.contact,
        color: "#0d9488",
        position: [4.5, 0, 0],

        faces: [
            {
                title: "GET IN TOUCH",
                description: "I am interested in connecting with people in software development and technology."
            },
            {
                title: "EMAIL",
                description: "alireza.satvati06@gmail.com"
            },
            {
                title: "GITHUB",
                description: "Explore my repositories and development projects on GitHub: github.com/AlirezaSJAC"
            },
            {
                title: "LINKEDIN",
                description: "Connect with me professionally through my LinkedIn profile."
            },
            {
                title: "COLLABORATION",
                description: "I am interested in opportunities to learn, contribute and collaborate on software projects."
            },
            {
                title: "THANK YOU",
                description: "Thank you for taking the time to explore my portfolio."
            }
        ]
    }
];

// ============================================================
// SCENE SETUP
// ============================================================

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

// ============================================================
// LIGHTING
// ============================================================

scene.add(
    new THREE.AmbientLight(0xffffff, 1.2)
);

const mainLight = new THREE.PointLight(0x3b82f6, 80);
mainLight.position.set(0, 5, 5);
scene.add(mainLight);

const secondaryLight = new THREE.PointLight(0x0891b2, 45);
secondaryLight.position.set(-6, 2, -3);
scene.add(secondaryLight);

// ============================================================
// FLOOR GRID
// ============================================================

const grid = new THREE.GridHelper(
    40,
    40,
    0x1d4ed8,
    0x14213d
);

grid.position.y = -2;
scene.add(grid);

// ============================================================
// CUBE FACE TEXTURES
// ============================================================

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
    context.font = "bold 34px Arial";
    context.fillText(title, 256, 235);

    context.fillStyle = color;
    context.font = "24px Arial";
    context.fillText("SECTION " + faceNumber, 256, 290);

    const texture = new THREE.CanvasTexture(textureCanvas);

    texture.colorSpace = THREE.SRGBColorSpace;

    return texture;
}

// ============================================================
// CUBE CREATION
// ============================================================

function createCube(section, index) {
    const materials = [];

    section.faces.forEach((face, faceIndex) => {
        const texture = createFaceTexture(
            face.title,
            section.color,
            faceIndex + 1
        );

        materials.push(
            new THREE.MeshStandardMaterial({
                map: texture,
                roughness: 0.45,
                metalness: 0.3
            })
        );
    });

    const geometry = new THREE.BoxGeometry(
        1.7,
        1.7,
        1.7
    );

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
        originalPosition: new THREE.Vector3(...section.position),
        originalRotation: cube.rotation.clone()
    };

    scene.add(cube);

    return cube;
}

const cubes = sections.map(createCube);

// ============================================================
// BACKGROUND PARTICLES
// ============================================================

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

// ============================================================
// INTERFACE ELEMENTS
// ============================================================

const titleElement = document.getElementById("selection-title");

const descriptionElement =
    document.getElementById("selection-description");

const enterButton =
    document.getElementById("enter-link");

const selectionPanel =
    document.getElementById("selection-panel");

const detailPanel =
    document.getElementById("cube-detail-panel");

const detailCategory =
    document.getElementById("detail-category");

const detailTitle =
    document.getElementById("detail-title");

const detailDescription =
    document.getElementById("detail-description");

const faceCounter =
    document.getElementById("face-counter");

const previousButton =
    document.getElementById("previous-face");

const nextButton =
    document.getElementById("next-face");

const exitButton =
    document.getElementById("exit-cube");

const instructions =
    document.getElementById("scene-instructions");

// ============================================================
// NAVIGATION STATE
// ============================================================

let selectedIndex = 0;
let hoveredCube = null;

let isInsideCube = false;
let currentFaceIndex = 4;

let activeCube = null;

// Camera destinations.
const overviewCameraPosition = new THREE.Vector3(0, 3.5, 13);
const overviewCameraTarget = new THREE.Vector3(0, 0, 0);

const closeCameraPosition = new THREE.Vector3(0, 0, 6.3);
const closeCameraTarget = new THREE.Vector3(0, 0, 0);

const cameraTargetPosition = new THREE.Vector3();
const cameraTargetLookAt = new THREE.Vector3();

const currentLookAt = new THREE.Vector3(0, 0, 0);

// Cube face rotations.
//
// BoxGeometry material order:
// 0 = +X
// 1 = -X
// 2 = +Y
// 3 = -Y
// 4 = +Z
// 5 = -Z

const faceRotations = [
    new THREE.Euler(0, -Math.PI / 2, 0),
    new THREE.Euler(0, Math.PI / 2, 0),
    new THREE.Euler(Math.PI / 2, 0, 0),
    new THREE.Euler(-Math.PI / 2, 0, 0),
    new THREE.Euler(0, 0, 0),
    new THREE.Euler(0, Math.PI, 0)
];

const targetCubeRotation = new THREE.Euler();

// ============================================================
// OVERVIEW SELECTION
// ============================================================

function selectCube(index) {
    if (isInsideCube) {
        return;
    }

    selectedIndex =
        (index + cubes.length) % cubes.length;

    const section = sections[selectedIndex];

    titleElement.textContent = section.title;
    descriptionElement.textContent = section.description;
}

selectCube(0);

// ============================================================
// DETAIL PANEL
// ============================================================

function updateFaceInterface() {
    const section = activeCube.userData.section;
    const face = section.faces[currentFaceIndex];

    detailCategory.textContent = section.title;
    detailTitle.textContent = face.title;
    detailDescription.textContent = face.description;

    faceCounter.textContent =
        `FACE ${currentFaceIndex + 1} / 6`;

    previousButton.disabled = false;
    nextButton.disabled = false;
}

// ============================================================
// ENTER A CUBE
// ============================================================

function enterCube(index) {
    if (isInsideCube) {
        return;
    }

    selectedIndex = index;
    activeCube = cubes[selectedIndex];

    isInsideCube = true;

    hoveredCube = null;

    currentFaceIndex = 4;

    // Reset the cube orientation before presenting its first face.
    activeCube.rotation.set(0, 0, 0);

    // Move the selected cube to the center.
    activeCube.position.set(0, 0, 0);

    // Reveal the detail interface.
    selectionPanel.hidden = true;
    detailPanel.hidden = false;

    instructions.innerHTML = `
        <p>LEFT / RIGHT — CHANGE FACE</p>
        <p>ESC — RETURN TO SELECTION</p>
    `;

    cameraTargetPosition.copy(closeCameraPosition);
    cameraTargetLookAt.copy(closeCameraTarget);

    updateFaceInterface();
}

// ============================================================
// CHANGE CUBE FACE
// ============================================================

function changeFace(direction) {
    if (!isInsideCube || !activeCube) {
        return;
    }

    currentFaceIndex =
        (currentFaceIndex + direction + 6) % 6;

    targetCubeRotation.copy(
        faceRotations[currentFaceIndex]
    );

    updateFaceInterface();
}

// ============================================================
// EXIT CUBE
// ============================================================

function exitCube() {
    if (!isInsideCube || !activeCube) {
        return;
    }

    isInsideCube = false;

    activeCube = null;

    selectionPanel.hidden = false;
    detailPanel.hidden = true;

    instructions.innerHTML = `
        <p>ARROW KEYS — SELECT CUBE</p>
        <p>ENTER — OPEN CUBE</p>
        <p>MOUSE — INTERACT</p>
    `;

    cameraTargetPosition.copy(overviewCameraPosition);
    cameraTargetLookAt.copy(overviewCameraTarget);

    cubes.forEach(cube => {
        cube.position.copy(cube.userData.originalPosition);
        cube.rotation.copy(cube.userData.originalRotation);
        cube.scale.setScalar(1);
    });
}

// ============================================================
// BUTTON EVENTS
// ============================================================

enterButton.addEventListener("click", () => {
    enterCube(selectedIndex);
});

previousButton.addEventListener("click", () => {
    changeFace(-1);
});

nextButton.addEventListener("click", () => {
    changeFace(1);
});

exitButton.addEventListener("click", exitCube);

// ============================================================
// MOUSE RAYCASTING
// ============================================================

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

function updatePointer(event) {
    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    if (isInsideCube) {
        return;
    }

    const intersections = raycaster.intersectObjects(cubes);

    if (intersections.length > 0) {
        hoveredCube = intersections[0].object;

        selectCube(hoveredCube.userData.index);

        renderer.domElement.style.cursor = "pointer";
    } else {
        hoveredCube = null;

        renderer.domElement.style.cursor = "default";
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
        renderer.domElement.style.cursor = "default";
    }
);

renderer.domElement.addEventListener(
    "pointerdown",
    event => {
        updatePointer(event);

        if (!isInsideCube && hoveredCube) {
            enterCube(hoveredCube.userData.index);
        }
    }
);

// ============================================================
// KEYBOARD NAVIGATION
// ============================================================

window.addEventListener("keydown", event => {
    if (isInsideCube) {
        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            event.preventDefault();
            changeFace(1);
        }

        if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            event.preventDefault();
            changeFace(-1);
        }

        if (event.key === "Escape") {
            exitCube();
        }

        return;
    }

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
        enterCube(selectedIndex);
    }
});

// ============================================================
// RESPONSIVE CAMERA
// ============================================================

function resizeScene() {
    const width = container.clientWidth;
    const height = container.clientHeight;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height);

    renderer.setPixelRatio(
        Math.min(window.devicePixelRatio, 2)
    );

    if (!isInsideCube) {
        camera.position.copy(overviewCameraPosition);
        currentLookAt.copy(overviewCameraTarget);
    }
}

window.addEventListener("resize", resizeScene);

// ============================================================
// ANIMATION
// ============================================================

const clock = new THREE.Clock();

const temporaryScale = new THREE.Vector3();

const temporaryPosition = new THREE.Vector3();

const temporaryQuaternion = new THREE.Quaternion();

function animate() {
    const elapsed = clock.getElapsedTime();

    // Smoothly move the camera towards its destination.
    camera.position.lerp(cameraTargetPosition, 0.045);

    currentLookAt.lerp(cameraTargetLookAt, 0.045);

    camera.lookAt(currentLookAt);

    cubes.forEach((cube, index) => {

        if (isInsideCube) {

            if (cube === activeCube) {

                // Smoothly rotate the selected cube to its face.
                temporaryQuaternion.setFromEuler(
                    targetCubeRotation
                );

                cube.quaternion.slerp(
                    temporaryQuaternion,
                    0.09
                );

                cube.position.lerp(
                    new THREE.Vector3(0, 0, 0),
                    0.08
                );

                temporaryScale.setScalar(2.2);

                cube.scale.lerp(
                    temporaryScale,
                    0.08
                );

            } else {

                // Fade and shrink the other cubes.
                cube.scale.lerp(
                    new THREE.Vector3(0, 0, 0),
                    0.08
                );
            }

        } else {

            // Original floating cube animation.
            cube.rotation.x += 0.002;
            cube.rotation.y += 0.004;

            cube.position.y =
                0.2 + Math.sin(elapsed * 1.5 + index) * 0.2;

            const targetScale =
                cube === hoveredCube ? 1.2 : 1;

            temporaryScale.setScalar(targetScale);

            cube.scale.lerp(
                temporaryScale,
                0.08
            );
        }
    });

    // Keep the background particles moving.
    particles.rotation.y = elapsed * 0.015;

    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// ============================================================
// CLEANUP AND BROWSER HISTORY RESTORATION
// ============================================================

window.addEventListener("pagehide", event => {
    renderer.setAnimationLoop(null);
    clock.stop();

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

window.addEventListener("pageshow", event => {
    if (event.persisted) {
        clock.start();
        renderer.setAnimationLoop(animate);
    }
});
