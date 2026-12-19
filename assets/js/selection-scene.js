import * as THREE from "three";

const container = document.getElementById("scene-container");
const canvas = document.getElementById("portfolio-canvas");

if (!container || !canvas) {
    throw new Error("Required portfolio scene elements are missing.");
}

// ============================================================
// PORTFOLIO CONTENT
// ============================================================

const sections = [
    // ========================================================
    // PORTFOLIO CUBE
    // ========================================================
    {
        title: "PORTFOLIO",
        description: "Explore my work and professional profile.",
        color: "#2563eb",
        position: [-4.5, 0, 0],

        faces: [
            {
                title: "WELCOME",
                content: `
                    <p>
                        Welcome to my personal portfolio.
                        I'm a Computer Science Technology student
                        interested in software development and
                        game development.
                    </p>
                    <p>
                        Explore my projects, technical skills,
                        education and professional interests
                        through the interactive cubes.
                    </p>
                `
            },
            {
                title: "DEVELOPMENT",
                content: `
                    <p>
                        I enjoy developing software that combines
                        practical functionality, problem-solving
                        and thoughtful design.
                    </p>
                    <p>
                        My experience includes backend application
                        development, database integration,
                        Android development and browser-based games.
                    </p>
                `
            },
            {
                title: "PROJECTS",
                content: `
                    <p>
                        My portfolio includes applications and
                        games developed through academic work
                        and personal exploration.
                    </p>
                    <p>
                        Visit the Projects cube to explore three
                        selected projects, their technologies,
                        screenshots and source code.
                    </p>
                `
            },
            {
                title: "TECHNOLOGY",
                content: `
                    <p><strong>Languages:</strong></p>
                    <ul>
                        <li>C#</li>
                        <li>JavaScript</li>
                        <li>Python</li>
                        <li>SQL</li>
                        <li>Kotlin</li>
                    </ul>
                    <p><strong>Technologies:</strong></p>
                    <ul>
                        <li>ASP.NET MVC</li>
                        <li>Entity Framework</li>
                        <li>SQL Server</li>
                        <li>Jetpack Compose</li>
                        <li>Firebase</li>
                    </ul>
                `
            },
            {
                title: "APPROACH",
                content: `
                    <p>
                        I enjoy understanding how systems work,
                        breaking problems into smaller components
                        and building solutions step by step.
                    </p>
                    <p>
                        I particularly enjoy backend functionality,
                        database-driven applications and
                        implementing game mechanics.
                    </p>
                `
            },
            {
                title: "GITHUB",
                content: `
                    <p>
                        Explore my repositories to see the source
                        code behind my projects.
                    </p>
                    <p>
                        <a href="https://github.com/AlirezaSJAC"
                           target="_blank"
                           rel="noopener noreferrer">
                            Visit my GitHub profile →
                        </a>
                    </p>
                `
            }
        ]
    },

    // ========================================================
    // PROJECTS CUBE
    // ========================================================
    {
        title: "PROJECTS",
        description: "Explore my software and game development projects.",
        color: "#0891b2",
        position: [-1.5, 0, 0],

        faces: [
            {
                title: "MCSECURITY",

                content: `
                    <div class="project-content">

                        <p class="project-technologies">
                            Python · Tkinter · Cryptography ·
                            PBKDF2-HMAC-SHA256 · Fernet
                        </p>

                        <p>
                            A Windows password manager featuring
                            both a graphical interface and a
                            command-line interface. Both use the
                            same encrypted local password vault.
                        </p>

                        <p><strong>Key features:</strong></p>

                        <ul>
                            <li>Encrypted local password storage</li>
                            <li>Master password authentication</li>
                            <li>Password generation and strength feedback</li>
                            <li>Credential searching, editing and deletion</li>
                            <li>Clipboard auto-clear after 20 seconds</li>
                            <li>Automatic locking after inactivity</li>
                            <li>Audit logging and automated tests</li>
                        </ul>

                        <img
                            src="/assets/images/projects/mcsecurity.png"
                            alt="McSecurity password manager interface"
                            class="project-screenshot"
                        >

                        <a
                            class="project-repository-link"
                            href="https://github.com/AlirezaSJAC/McSecurity"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            VIEW SOURCE CODE →
                        </a>

                    </div>
                `
            },

            {
                title: "EVENT PHOTO APP",

                content: `
                    <div class="project-content">

                        <p class="project-technologies">
                            Kotlin · Jetpack Compose · Firebase ·
                            Firestore · Cloudinary
                        </p>

                        <p>
                            An Android application that allows
                            users to create events and share
                            photographs with other participants.
                        </p>

                        <p><strong>Key features:</strong></p>

                        <ul>
                            <li>Event creation and joining</li>
                            <li>Unique event access codes</li>
                            <li>Photo uploading</li>
                            <li>Photo allowance management</li>
                            <li>Cloud-based image storage</li>
                        </ul>

                        <div class="project-image-container">
                            <img
                                src="/assets/images/projects/event-photo-app.png"
                                alt="Event Photo App screenshot"
                                class="project-screenshot"
                                onerror="this.replaceWith(Object.assign(document.createElement('div'), {className: 'project-image-placeholder', textContent: 'SCREENSHOT REQUIRED: Event Photo App'}))"
                            >
                        </div>

                        <p class="project-placeholder-note">
                            TODO: Replace the screenshot with an
                            actual application screenshot.
                        </p>

                        <a
                            class="project-repository-link"
                            href="https://github.com/AlirezaSJAC/CollageOrganizer"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            TODO: REPLACE REPOSITORY URL →
                        </a>

                    </div>
                `
            },

            {
                title: "WEBKUZA",

                content: `
                    <div class="project-content">

                        <p class="project-technologies">
                            JavaScript · HTML Canvas · CSS
                        </p>

                        <p>
                            A browser-based 2D fighting game
                            featuring eight-directional movement
                            and a custom combat system.
                        </p>

                        <p><strong>Key features:</strong></p>

                        <ul>
                            <li>Eight-directional character movement</li>
                            <li>Animation and movement systems</li>
                            <li>Hitbox-based combat</li>
                            <li>Enemy AI</li>
                            <li>Knockback and health systems</li>
                        </ul>

                        <div class="project-image-container">
                            <img
                                src="/assets/images/projects/webkuza.png"
                                alt="Webkuza gameplay screenshot"
                                class="project-screenshot"
                                onerror="this.replaceWith(Object.assign(document.createElement('div'), {className: 'project-image-placeholder', textContent: 'SCREENSHOT REQUIRED: Webkuza'}))"
                            >
                        </div>

                        <p class="project-placeholder-note">
                            TODO: Replace the screenshot with an
                            actual gameplay screenshot.
                        </p>

                        <a
                            class="project-repository-link"
                            href="https://github.com/AlirezaSJAC/Webkuza"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            TODO: REPLACE REPOSITORY URL →
                        </a>

                    </div>
                `
            },

            {
                title: "BACKEND DEVELOPMENT",
                content: `
                    <p>
                        My application development experience
                        includes database integration, CRUD
                        operations, Entity Framework and
                        server-side functionality.
                    </p>
                    <p>
                        My strongest experience is with
                        C# and ASP.NET MVC.
                    </p>
                `
            },

            {
                title: "GAME DEVELOPMENT",
                content: `
                    <p>
                        My game development work explores
                        character movement, combat systems,
                        animation handling, enemy behaviour
                        and collision detection.
                    </p>
                    <p>
                        Webkuza is an example of these systems
                        being combined into a playable browser game.
                    </p>
                `
            },

            {
                title: "PROJECT LINKS",
                content: `
                    <p>
                        Explore the source code behind my projects
                        through their GitHub repositories.
                    </p>

                    <ul>
                        <li>
                            <a href="https://github.com/YOUR_USERNAME/AssetTrackingSystem"
                               target="_blank"
                               rel="noopener noreferrer">
                                Asset Tracking System
                            </a>
                        </li>

                        <li>
                            <a href="https://github.com/YOUR_USERNAME/EventPhotoSharingApp"
                               target="_blank"
                               rel="noopener noreferrer">
                                Event Photo App
                            </a>
                        </li>

                        <li>
                            <a href="https://github.com/YOUR_USERNAME/Webkuza"
                               target="_blank"
                               rel="noopener noreferrer">
                                Webkuza
                            </a>
                        </li>
                    </ul>

                    <p class="placeholder-warning">
                        TODO: Replace the repository URLs with
                        your actual GitHub repository addresses.
                    </p>
                `
            }
        ]
    },

    // ========================================================
    // ABOUT CUBE
    // ========================================================
    {
        title: "ABOUT",
        description: "Learn about my background, education and skills.",
        color: "#4f46e5",
        position: [1.5, 0, 0],

        faces: [
            {
                title: "INTRODUCTION",
                content: `
                    <p>
                        I am a Computer Science Technology student
                        with an interest in software development.
                    </p>
                    <p>
                        I enjoy working on projects that combine
                        problem-solving, programming and practical
                        application development.
                    </p>
                `
            },
            {
                title: "EDUCATION",
                content: `
                    <p><strong>Computer Science Technology</strong></p>

                    <p class="placeholder-warning">
                        TODO: Replace [YOUR COLLEGE] with your
                        college's actual name.
                    </p>

                    <p>
                        [YOUR COLLEGE]
                    </p>

                    <p>
                        2023 – Expected graduation: 2027
                    </p>
                `
            },
            {
                title: "PROGRAMMING",
                content: `
                    <ul>
                        <li>C#</li>
                        <li>JavaScript</li>
                        <li>Python</li>
                        <li>SQL</li>
                        <li>Kotlin</li>
                    </ul>
                `
            },
            {
                title: "FRAMEWORKS",
                content: `
                    <ul>
                        <li>ASP.NET MVC</li>
                        <li>Entity Framework</li>
                        <li>React</li>
                        <li>Node.js</li>
                        <li>Jetpack Compose</li>
                        <li>Firebase</li>
                    </ul>
                `
            },
            {
                title: "TOOLS",
                content: `
                    <ul>
                        <li>Git and GitHub</li>
                        <li>Visual Studio</li>
                        <li>Visual Studio Code</li>
                        <li>Android Studio</li>
                        <li>SQL Server</li>
                    </ul>
                `
            },
            {
                title: "INTERESTS",
                content: `
                    <p>
                        I am interested in software architecture,
                        game development, application security
                        and learning how complex systems work.
                    </p>
                `
            }
        ]
    },
            },
            {
                title: "LANGUAGES",
                content: `
                    <ul>
                        <li>French – Fluent</li>
                        <li>English – Fluent</li>
                    </ul>

                    <p>
                        Outside of coursework, I enjoy exploring
                        game development, experimenting with
                        software technologies and developing
                        personal projects.
                    </p>
                `
            }
        ]
    },

    // ========================================================
    // CONTACT CUBE
    // ========================================================
    {
        title: "CONTACT",
        description: "Find my professional contact information.",
        color: "#0d9488",
        position: [4.5, 0, 0],

        faces: [
            {
                title: "GET IN TOUCH",
                content: `
                    <p>
                        I'm always interested in connecting with
                        people in the software development and
                        technology fields.
                    </p>
                `
            },
            {
                title: "EMAIL",
                content: `
                    <p>
                        <a href="mailto:alireza.satvati06@gmail.com">
                            alireza.satvati06@gmail.com
                        </a>
                    </p>
                `
            },
            {
                title: "GITHUB",
                content: `
                    <p>
                        <a href="https://github.com/AlirezaSJAC"
                           target="_blank"
                           rel="noopener noreferrer">
                            github.com/AlirezaSJAC
                        </a>
                    </p>
                `
            },
            {
                title: "LINKEDIN",
                content: `
                    <p>
                        <a
                            href="https://www.linkedin.com/in/alireza-satvati2006/"
                            target="_blank"
                            rel="noopener noreferrer">
                            Visit my LinkedIn profile →
                        </a>
                    </p>
                `
            },
            {
                title: "COLLABORATION",
                content: `
                    <p>
                        I am interested in opportunities to learn,
                        contribute and collaborate on software
                        development projects.
                    </p>
                `
            },
            {
                title: "THANK YOU",
                content: `
                    <p>
                        Thank you for taking the time to explore
                        my portfolio.
                    </p>
                `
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
// PROCEDURAL MOVING FOG
// ============================================================

// Fog colours are baked directly into the texture. This makes the
// blue and orange hues reliable instead of depending on material tint.
function createFogTexture(seed = 1, hexColor = 0x176bff) {
    const fogCanvas = document.createElement("canvas");
    fogCanvas.width = 2048;
    fogCanvas.height = 1024;

    const context = fogCanvas.getContext("2d");
    if (!context) {
        throw new Error("Could not create the fog texture canvas.");
    }

    const width = fogCanvas.width;
    const height = fogCanvas.height;

    // Read the hexadecimal RGB channels directly. THREE.Color stores
    // channel values in linear space, which would darken these values
    // if they were converted back to 0–255 without an sRGB conversion.
    const red = (hexColor >> 16) & 255;
    const green = (hexColor >> 8) & 255;
    const blue = hexColor & 255;

    function random(index) {
        const value =
            Math.sin(index * 127.1 + seed * 311.7) * 43758.5453;
        return value - Math.floor(value);
    }

    function drawCloudPuff(x, y, radiusX, radiusY, alpha) {
        context.save();
        context.translate(x, y);
        context.scale(radiusX, radiusY);

        const gradient = context.createRadialGradient(0, 0, 0, 0, 0, 1);
        gradient.addColorStop(
            0,
            `rgba(${red}, ${green}, ${blue}, ${alpha})`
        );
        gradient.addColorStop(
            0.35,
            `rgba(${red}, ${green}, ${blue}, ${alpha * 0.72})`
        );
        gradient.addColorStop(
            0.72,
            `rgba(${red}, ${green}, ${blue}, ${alpha * 0.22})`
        );
        gradient.addColorStop(
            1,
            `rgba(${red}, ${green}, ${blue}, 0)`
        );

        context.fillStyle = gradient;
        context.beginPath();
        context.arc(0, 0, 1, 0, Math.PI * 2);
        context.fill();
        context.restore();
    }

    // Broad overlapping formations create a cloud bank rather than
    // isolated circles. Edge copies make the horizontal texture loop.
    for (let cluster = 0; cluster < 15; cluster++) {
        const centerX = random(cluster * 10 + 1) * width;
        const centerY = 170 + random(cluster * 10 + 2) * 680;
        const puffCount = 8 + Math.floor(
            random(cluster * 10 + 3) * 7
        );

        for (let puff = 0; puff < puffCount; puff++) {
            const index = cluster * 100 + puff;
            const x = centerX +
                (random(index + 4) - 0.5) * 430;
            const y = centerY +
                (random(index + 5) - 0.5) * 260;
            const radiusX =
                110 + random(index + 6) * 210;
            const radiusY =
                55 + random(index + 7) * 125;
            const alpha =
                0.34 + random(index + 8) * 0.24;

            drawCloudPuff(x - width, y, radiusX, radiusY, alpha);
            drawCloudPuff(x, y, radiusX, radiusY, alpha);
            drawCloudPuff(x + width, y, radiusX, radiusY, alpha);
        }
    }

    const texture = new THREE.CanvasTexture(fogCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;
    return texture;
}

const fogLayers = [];

function createFogLayer({
    seed,
    color,
    y,
    z,
    width,
    height,
    opacity,
    speed,
    onlyInCube = false
}) {
    const texture = createFogTexture(seed, color);

    const material = new THREE.MeshBasicMaterial({
        map: texture,
        color: 0xffffff,
        transparent: true,
        opacity: onlyInCube ? 0 : opacity,
        depthWrite: false,
        depthTest: true,
        side: THREE.DoubleSide,
        blending: THREE.NormalBlending,
        fog: false
    });

    const fogMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(width, height),
        material
    );

    fogMesh.position.set(0, y, z);

    // Draw transparent fog after opaque objects. Depth testing still
    // allows the cube to occlude the cloud where they overlap.
    fogMesh.renderOrder = 2;
    scene.add(fogMesh);

    fogLayers.push({
        mesh: fogMesh,
        texture,
        speed,
        opacity,
        onlyInCube
    });
}

// ============================================================
// BLUE BACKGROUND FOG
// ============================================================

createFogLayer({
    seed: 1,
    color: 0x176bff,
    y: 1.0,
    z: -6.0,
    width: 42,
    height: 13,
    opacity: 0.78,
    speed: 0.035
});

createFogLayer({
    seed: 2,
    color: 0x238bff,
    y: -0.4,
    z: -5.4,
    width: 40,
    height: 11,
    opacity: 0.62,
    speed: 0.055
});

createFogLayer({
    seed: 3,
    color: 0x315dff,
    y: -1.4,
    z: -4.8,
    width: 38,
    height: 9,
    opacity: 0.48,
    speed: 0.078
});

// ============================================================
// CLOSE-UP REDDISH-ORANGE FOG
// ============================================================

// These planes are behind the cube's rear surface. The cube's depth
// buffer hides the cloud where the cube covers it, leaving a halo
// of orange mist visible around the cube's silhouette.
createFogLayer({
    seed: 10,
    color: 0xff3f19,
    y: 0,
    z: -2.15,
    width: 19,
    height: 13,
    opacity: 0.92,
    speed: 0.045,
    onlyInCube: true
});

createFogLayer({
    seed: 11,
    color: 0xff8a28,
    y: -0.55,
    z: -2.05,
    width: 17,
    height: 11,
    opacity: 0.68,
    speed: 0.068,
    onlyInCube: true
});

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

function createFaceTexture(title, color, faceNumber, content) {
    const textureCanvas = document.createElement("canvas");

    textureCanvas.width = 1024;
    textureCanvas.height = 1024;

    const context = textureCanvas.getContext("2d");

    const texture = new THREE.CanvasTexture(textureCanvas);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

    // Store clickable link regions for this particular face.
    texture.userData.linkAreas = [];

    const parser = new DOMParser();

    const documentContent = parser.parseFromString(
        `<div>${content}</div>`,
        "text/html"
    );

    const contentRoot = documentContent.body.firstElementChild;

    const left = 60;
    const right = 964;
    const maxWidth = right - left;

    const topLimit = 210;
    const bottomLimit = 960;

    const contentText = contentRoot.textContent
        .replace(/\s+/g, " ")
        .trim();

    // Adapt the text size to the amount of content.
    let contentScale = 1;

    if (contentText.length < 160) {
        contentScale = 1.35;
    } else if (contentText.length < 260) {
        contentScale = 1.20;
    } else if (contentText.length < 400) {
        contentScale = 1.10;
    }

    // --------------------------------------------------------
    // BACKGROUND IMAGE
    // --------------------------------------------------------

    // Find the first project screenshot in the face content.
    const imageElement = contentRoot.querySelector(
        "img.project-screenshot"
    );

    let backgroundImage = null;

    function drawBackground() {
        // Always start with a safe fallback background.
        context.fillStyle = "#071426";
        context.fillRect(0, 0, 1024, 1024);
        if (backgroundImage) {
            const imageWidth = backgroundImage.width;
            const imageHeight = backgroundImage.height;

            // Cover: crop the image to fill the entire square.
            const scale = Math.max(
                1024 / imageWidth,
                1024 / imageHeight
            );

            const scaledWidth = imageWidth * scale;
            const scaledHeight = imageHeight * scale;

            const imageX = (1024 - scaledWidth) / 2;
            const imageY = (1024 - scaledHeight) / 2;

            context.drawImage(
                backgroundImage,
                imageX,
                imageY,
                scaledWidth,
                scaledHeight
            );

            // Darken the screenshot so foreground text is readable.
            context.fillStyle = "rgba(3, 10, 24, 0.5)";
            context.fillRect(0, 0, 1024, 1024);

            // Subtle gradient for additional contrast.
            const gradient = context.createLinearGradient(
                0,
                0,
                1024,
                1024
            );

            gradient.addColorStop(
                0,
                "rgba(3, 10, 24, 0.18)"
            );

            gradient.addColorStop(
                1,
                "rgba(3, 10, 24, 0.48)"
            );

            context.fillStyle = gradient;
            context.fillRect(0, 0, 1024, 1024);
        }

        // Add a dark surface even when no screenshot exists.
        if (!backgroundImage) {
            const gradient = context.createLinearGradient(
                0,
                0,
                1024,
                1024
            );

            gradient.addColorStop(0, "#10213a");
            gradient.addColorStop(1, "#050914");

            context.fillStyle = gradient;
            context.fillRect(0, 0, 1024, 1024);
        }
    }

    // --------------------------------------------------------
    // TEXT DRAWING
    // --------------------------------------------------------

    function drawWrappedText(text, options = {}) {
        const {
            font = `${Math.round(24 * contentScale)}px Arial`,
            color = "#cbd5e1",
            indent = 0,
            lineHeight = Math.round(36 * contentScale),
            href = null
        } = options;

        context.font = font;
        context.fillStyle = color;
        context.textAlign = "left";

        const words = text.trim().split(/\s+/);

        let line = "";
        let y = currentY;

        for (const word of words) {
            const testLine = line
                ? `${line} ${word}`
                : word;

            const width = context.measureText(testLine).width;

            if (
                width > maxWidth - indent &&
                line !== ""
            ) {
                if (y + lineHeight > bottomLimit) {
                    break;
                }

                const x = left + indent;

                context.fillText(line, x, y);

                if (href) {
                    texture.userData.linkAreas.push({
                        x,
                        y: y - lineHeight + 5,
                        width: context.measureText(line).width,
                        height: lineHeight,
                        href
                    });
                }

                line = word;
                y += lineHeight;
            } else {
                line = testLine;
            }
        }

        if (line && y <= bottomLimit) {
            const x = left + indent;

            context.fillText(line, x, y);

            if (href) {
                texture.userData.linkAreas.push({
                    x,
                    y: y - lineHeight + 5,
                    width: context.measureText(line).width,
                    height: lineHeight,
                    href
                });
            }

            y += lineHeight;
        }

        currentY = y;
    }

    // --------------------------------------------------------
    // CONTENT RENDERING
    // --------------------------------------------------------

    let currentY = topLimit;

    function renderNode(node) {
        if (currentY > bottomLimit) {
            return;
        }

        if (node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent.trim();

            if (text) {
                drawWrappedText(text);
            }

            return;
        }

        if (node.nodeType !== Node.ELEMENT_NODE) {
            return;
        }

        const tag = node.tagName.toLowerCase();

        // Paragraphs.
        if (tag === "p") {
            const isTechnologies =
                node.classList.contains("project-technologies");

            const textColor = isTechnologies
                ? "#93c5fd"
                : "#e2e8f0";

            const fontSize = Math.round(
                24 * contentScale
            );

            // Preserve clickable anchors inside paragraphs.
            if (node.querySelector("a")) {
                for (const child of node.childNodes) {
                    if (child.nodeType === Node.TEXT_NODE) {
                        const text = child.textContent.trim();

                        if (text) {
                            drawWrappedText(text, {
                                font: `${fontSize}px Arial`,
                                color: textColor,
                                lineHeight: Math.round(
                                    36 * contentScale
                                )
                            });
                        }
                    } else if (
                        child.nodeType === Node.ELEMENT_NODE &&
                        child.tagName.toLowerCase() === "a"
                    ) {
                        let href = child.getAttribute("href");

                        try {
                            href = new URL(
                                href,
                                window.location.href
                            ).href;
                        } catch {
                            href = null;
                        }

                        if (href) {
                            drawWrappedText(
                                child.textContent,
                                {
                                    font: `bold ${fontSize}px Arial`,
                                    color: "#60a5fa",
                                    lineHeight: Math.round(
                                        36 * contentScale
                                    ),
                                    href
                                }
                            );
                        }
                    }
                }
            } else {
                drawWrappedText(node.textContent, {
                    color: textColor,
                    font: `${fontSize}px Arial`,
                    lineHeight: Math.round(
                        36 * contentScale
                    )
                });
            }

            currentY += 14;
            return;
        }

        // Lists.
        if (tag === "ul" || tag === "ol") {
            for (const item of node.children) {
                if (item.tagName.toLowerCase() !== "li") {
                    continue;
                }

                drawWrappedText(
                    `•  ${item.textContent.trim()}`,
                    {
                        font: `${Math.round(
                            22 * contentScale
                        )}px Arial`,
                        color: "#e2e8f0",
                        lineHeight: Math.round(
                            34 * contentScale
                        ),
                        indent: 10
                    }
                );

                currentY += 5;
            }

            currentY += 12;
            return;
        }

        // Images are used as backgrounds, not inline elements.
        if (tag === "img") {
            return;
        }

        // Clickable links outside paragraphs.
        if (tag === "a") {
            let href = node.getAttribute("href");

            try {
                href = new URL(
                    href,
                    window.location.href
                ).href;
            } catch {
                href = null;
            }

            if (href) {
                drawWrappedText(
                    node.textContent,
                    {
                        font: `bold ${Math.round(
                            24 * contentScale
                        )}px Arial`,
                        color: "#60a5fa",
                        lineHeight: Math.round(
                            36 * contentScale
                        ),
                        href
                    }
                );
            }

            currentY += 12;
            return;
        }

        // Headings.
        if (tag === "h2" || tag === "h3") {
            drawWrappedText(node.textContent, {
                font: `bold ${Math.round(
                    28 * contentScale
                )}px Arial`,
                color: "#ffffff",
                lineHeight: Math.round(
                    40 * contentScale
                )
            });

            currentY += 10;
            return;
        }

        // Other containers.
        for (const child of node.childNodes) {
            renderNode(child);
        }
    }

    // --------------------------------------------------------
    // DRAW THE COMPLETE FACE
    // --------------------------------------------------------

    function drawFace() {
        currentY = topLimit;

        texture.userData.linkAreas = [];

        drawBackground();

        // Face border.
        context.strokeStyle = color;
        context.lineWidth = 14;
        context.strokeRect(12, 12, 1000, 1000);

        // Face number.
        context.fillStyle = color;
        context.font = "bold 20px Arial";
        context.textAlign = "left";

        context.fillText(
            `SECTION ${faceNumber}`,
            55,
            75
        );

        // Face title.
        context.fillStyle = "#ffffff";
        context.font = "bold 38px Arial";

        context.fillText(
            title,
            55,
            135,
            900
        );

        // Separator.
        context.strokeStyle = color;
        context.lineWidth = 3;

        context.beginPath();
        context.moveTo(55, 165);
        context.lineTo(969, 165);
        context.stroke();

        // Content.
        for (const child of contentRoot.childNodes) {
            renderNode(child);
        }

        if (currentY > bottomLimit) {
            context.fillStyle = "#fbbf24";
            context.font = "bold 18px Arial";

            context.fillText(
                "CONTENT CONTINUES BEYOND THIS FACE",
                60,
                975
            );
        }

        texture.needsUpdate = true;
    }

    // Draw immediately using the fallback background.
    drawFace();

    // --------------------------------------------------------
    // LOAD OPTIONAL BACKGROUND IMAGE
    // --------------------------------------------------------

    if (imageElement) {
        const source = imageElement.getAttribute("src");

        if (source) {
            try {
                const imageURL = new URL(
                    source,
                    document.baseURI
                );

                // Only load images from this website.
                if (
                    imageURL.origin === window.location.origin
                ) {
                    const image = new Image();

                    image.onload = () => {
                        backgroundImage = image;

                        // Redraw everything over the new background.
                        drawFace();
                    };

                    image.onerror = () => {
                        console.warn(
                            `Background image unavailable for ${title}:`,
                            imageURL.href
                        );

                        // The fallback background is already visible.
                    };

                    image.src = imageURL.href;
                }
            } catch (error) {
                console.warn(
                    `Invalid background image for ${title}:`,
                    error
                );
            }
        }
    }

    return texture;
}

// ============================================================
// CUBE CREATION
// ============================================================

function createCube(section, index) {
    const materials = [];

    // Create one material for each of the six cube faces.
    section.faces.forEach((face, faceIndex) => {
        const texture = createFaceTexture(
            face.title,
            section.color,
            faceIndex + 1,
            face.content
        );

        const material = new THREE.MeshStandardMaterial({
            map: texture,
            roughness: 0.45,
            metalness: 0.3,
            side: THREE.FrontSide
        });

        materials.push(material);
    });

    // Every cube must have exactly six faces and six materials.
    if (materials.length !== 6 || materials.some(material => !material)) {
        throw new Error(
            `Invalid material array for ${section.title}: expected 6 valid materials, received ${materials.length}.`
        );
    }

    // Create the cube geometry.
    const geometry = new THREE.BoxGeometry(
        1.7,
        1.7,
        1.7
    );

    // Explicitly define which material belongs to each face.
    // Each face of BoxGeometry contains six indices.
    geometry.clearGroups();

    for (let faceIndex = 0; faceIndex < 6; faceIndex++) {
        geometry.addGroup(
            faceIndex * 6,
            6,
            faceIndex
        );
    }

    // Verify that every geometry group references a valid material.
    for (const group of geometry.groups) {
        if (!materials[group.materialIndex]) {
            throw new Error(
                `Invalid material index ${group.materialIndex} in ${section.title}.`
            );
        }
    }

    const cube = new THREE.Mesh(
        geometry,
        materials
    );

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

console.log("Portfolio cubes initialized:");

cubes.forEach(cube => {
    console.log({
        name: cube.userData.section.title,
        materials: cube.material.length,
        geometryGroups: cube.geometry.groups.length,
        materialIndices: cube.geometry.groups.map(
            group => group.materialIndex
        )
    });
});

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

// The initial camera destination must match the overview position.
// Otherwise, the animation loop pulls the camera towards (0, 0, 0).
const cameraTargetPosition = overviewCameraPosition.clone();
const cameraTargetLookAt = overviewCameraTarget.clone();

const currentLookAt = overviewCameraTarget.clone();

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

    // Update the cube category.
    detailCategory.textContent = section.title;

    // Update the current face counter.
    faceCounter.textContent =
        `FACE ${currentFaceIndex + 1} / ${section.faces.length}`;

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

    // Always start on the first face when entering a cube.
    currentFaceIndex = 0;

    // Reset the cube orientation.
    activeCube.rotation.set(0, 0, 0);

    // Rotate towards the first face.
    targetCubeRotation.copy(faceRotations[currentFaceIndex]);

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

function getFaceLinkAtPointer() {
    if (!isInsideCube || !activeCube) {
        return null;
    }

    const intersections = raycaster.intersectObject(
        activeCube,
        false
    );

    if (intersections.length === 0) {
        return null;
    }

    const intersection = intersections[0];

    // Find the material assigned to the clicked cube face.
    const materialIndex = intersection.face.materialIndex;

    const material = activeCube.material[materialIndex];

    if (!material || !material.map) {
        return null;
    }

    const linkAreas = material.map.userData.linkAreas || [];

    if (linkAreas.length === 0) {
        return null;
    }

    // Convert the intersection UV coordinates into canvas pixels.
    const canvasX = intersection.uv.x * 1024;
    const canvasY = (1 - intersection.uv.y) * 1024;

    // Check whether the clicked position falls inside a link.
    return linkAreas.find(area => {
        return (
            canvasX >= area.x &&
            canvasX <= area.x + area.width &&
            canvasY >= area.y &&
            canvasY <= area.y + area.height
        );
    }) || null;
}

function updatePointer(event) {
    const rect = renderer.domElement.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    if (isInsideCube) {
        const link = getFaceLinkAtPointer();

        renderer.domElement.style.cursor =
            link ? "pointer" : "default";

        return;
    }

    const validCubes = cubes.filter(cube => {
        return (
            cube.material &&
            Array.isArray(cube.material) &&
            cube.material.length === 6 &&
            cube.material.every(Boolean) &&
            cube.geometry.groups.every(group =>
                Boolean(cube.material[group.materialIndex])
            )
        );
    });

    const intersections = raycaster.intersectObjects(
        validCubes,
        false
    );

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

        // When inside a cube, check for a clicked face link.
        if (isInsideCube) {
            const link = getFaceLinkAtPointer();

            if (link) {
                window.open(
                    link.href,
                    "_blank",
                    "noopener,noreferrer"
                );
            }

            return;
        }

        // Normal cube selection in overview mode.
        if (hoveredCube) {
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
        cameraTargetPosition.copy(overviewCameraPosition);
        cameraTargetLookAt.copy(overviewCameraTarget);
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

    // --------------------------------------------------------
    // MOVE THE FOG FROM LEFT TO RIGHT
    // --------------------------------------------------------

    fogLayers.forEach(layer => {
        // This offset direction makes the cloud pattern drift right.
        const movement = (elapsed * layer.speed) % 1;
        layer.texture.offset.x = (1 - movement) % 1;

        const targetOpacity = layer.onlyInCube
            ? (isInsideCube ? layer.opacity : 0)
            : layer.opacity;

        // Fade the orange cloud in on entry and out on exit.
        layer.mesh.material.opacity +=
            (targetOpacity - layer.mesh.material.opacity) * 0.055;
    });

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
