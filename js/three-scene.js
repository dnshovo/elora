/* ==========================================================================
   ÉLORA | Three.js Procedural 3D Luxury Perfume Composition
   - Sculptural faceted burgundy crystal flacon with champagne gold cap
   - Delicate golden orbital sillage rings & drifting shimmer particles
   - Slow rotation, smooth floating motion, and subtle mouse parallax
   ========================================================================== */

(function initEloraThreeScene() {
  'use strict';

  function startScene() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof window.THREE === 'undefined') return;

    const THREE = window.THREE;
    const heroSection = document.getElementById('home');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      // Gracefully fall back if WebGL context cannot be created
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    const scene = new THREE.Scene();

    const width = heroSection ? heroSection.clientWidth : window.innerWidth;
    const height = heroSection ? heroSection.clientHeight : window.innerHeight;
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 9.2);
    renderer.setSize(width, height, false);

    /* ===================== STUDIO LIGHTING ===================== */
    const ambientLight = new THREE.AmbientLight(0xf3ebdd, 0.55);
    scene.add(ambientLight);

    // Warm Champagne Gold Key Light
    const keyLight = new THREE.DirectionalLight(0xedd3a1, 2.3);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    // Deep Burgundy Rim Light
    const rimLight = new THREE.DirectionalLight(0xa83254, 1.9);
    rimLight.position.set(-6, 2, -4);
    scene.add(rimLight);

    // Soft Warm Ivory Fill Light
    const fillLight = new THREE.PointLight(0xd5b477, 1.6, 18);
    fillLight.position.set(1.5, -2.5, 4.5);
    scene.add(fillLight);

    // Core Accent Glow Light
    const coreLight = new THREE.PointLight(0xf5d69b, 1.1, 10);
    coreLight.position.set(0, 0, 2);
    scene.add(coreLight);

    /* ===================== MATERIALS ===================== */
    const crystalBurgundyMat = new THREE.MeshPhysicalMaterial({
      color: 0x511d2d,
      emissive: 0x220710,
      emissiveIntensity: 0.35,
      metalness: 0.12,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      reflectivity: 1.0,
      transparent: true,
      opacity: 0.84
    });

    const elixirGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd5b477,
      emissive: 0x6b4b1c,
      emissiveIntensity: 0.45,
      metalness: 0.55,
      roughness: 0.22,
      transparent: true,
      opacity: 0.78
    });

    const brushedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd5b477,
      emissive: 0x2c1f09,
      emissiveIntensity: 0.2,
      metalness: 0.92,
      roughness: 0.24
    });

    const polishedGoldMat = new THREE.MeshStandardMaterial({
      color: 0xe8cf9c,
      metalness: 0.96,
      roughness: 0.14
    });

    /* ===================== PROCEDURAL PERFUME SCULPTURE ===================== */
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Heavy Crystal Base Pedestal
    const baseFootGeo = new THREE.CylinderGeometry(0.84, 0.9, 0.24, 8);
    const baseFoot = new THREE.Mesh(baseFootGeo, crystalBurgundyMat);
    baseFoot.position.y = -1.16;
    sculptureGroup.add(baseFoot);

    // 2. Faceted Octagonal Crystal Flacon Body
    const bottleBodyGeo = new THREE.CylinderGeometry(0.94, 0.84, 1.98, 8);
    const bottleBody = new THREE.Mesh(bottleBodyGeo, crystalBurgundyMat);
    bottleBody.position.y = -0.08;
    sculptureGroup.add(bottleBody);

    // 3. Inner Luminous Golden Elixir Core
    const elixirGeo = new THREE.CylinderGeometry(0.68, 0.6, 1.46, 8);
    const elixirCore = new THREE.Mesh(elixirGeo, elixirGoldMat);
    elixirCore.position.y = -0.18;
    sculptureGroup.add(elixirCore);

    // 4. Beveled Crystal Shoulder
    const shoulderGeo = new THREE.CylinderGeometry(0.42, 0.94, 0.36, 8);
    const shoulder = new THREE.Mesh(shoulderGeo, crystalBurgundyMat);
    shoulder.position.y = 1.09;
    sculptureGroup.add(shoulder);

    // 5. Gold Atomizer Collar & Decorative Ring
    const collarGeo = new THREE.CylinderGeometry(0.32, 0.36, 0.26, 24);
    const collar = new THREE.Mesh(collarGeo, polishedGoldMat);
    collar.position.y = 1.38;
    sculptureGroup.add(collar);

    const collarRingGeo = new THREE.TorusGeometry(0.36, 0.032, 16, 48);
    const collarRing = new THREE.Mesh(collarRingGeo, brushedGoldMat);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.y = 1.28;
    sculptureGroup.add(collarRing);

    // 6. Sculptural Weighted Champagne Gold Cap
    const capGeo = new THREE.CylinderGeometry(0.46, 0.43, 0.72, 12);
    const cap = new THREE.Mesh(capGeo, brushedGoldMat);
    cap.position.y = 1.85;
    sculptureGroup.add(cap);

    // Crown Bevel on Cap
    const capTopGeo = new THREE.CylinderGeometry(0.36, 0.46, 0.1, 12);
    const capTop = new THREE.Mesh(capTopGeo, polishedGoldMat);
    capTop.position.y = 2.26;
    sculptureGroup.add(capTop);

    // Minimalist Embossed Gold Plaque on Bottle Front
    const plaqueGeo = new THREE.BoxGeometry(0.72, 0.92, 0.05);
    const plaque = new THREE.Mesh(plaqueGeo, polishedGoldMat);
    plaque.position.set(0, -0.06, 0.84);
    sculptureGroup.add(plaque);

    // Subtle Gold Edge Frame around Plaque
    const innerPlaqueMat = new THREE.MeshStandardMaterial({
      color: 0x3b1422,
      metalness: 0.35,
      roughness: 0.45
    });
    const innerPlaqueGeo = new THREE.BoxGeometry(0.62, 0.82, 0.06);
    const innerPlaque = new THREE.Mesh(innerPlaqueGeo, innerPlaqueMat);
    innerPlaque.position.set(0, -0.06, 0.845);
    sculptureGroup.add(innerPlaque);

    /* ===================== GOLDEN ORBITAL SILLAGE RINGS ===================== */
    const orbitGroup = new THREE.Group();
    sculptureGroup.add(orbitGroup);

    const ringOneGeo = new THREE.TorusGeometry(1.75, 0.012, 16, 96);
    const ringOne = new THREE.Mesh(ringOneGeo, polishedGoldMat);
    ringOne.rotation.set(1.18, 0.35, 0.2);
    orbitGroup.add(ringOne);

    const ringTwoGeo = new THREE.TorusGeometry(2.15, 0.008, 16, 96);
    const ringTwo = new THREE.Mesh(ringTwoGeo, brushedGoldMat);
    ringTwo.rotation.set(1.85, -0.45, 0.15);
    orbitGroup.add(ringTwo);

    /* ===================== FLOATING CHAMPAGNE SHIMMER PARTICLES ===================== */
    const particleCount = 85;
    const positions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const goldColor = new THREE.Color(0xd5b477);
    const ivoryColor = new THREE.Color(0xf3ebdd);
    const roseGoldColor = new THREE.Color(0xc98a96);

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.2 + Math.random() * 4.4;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 6.0;

      positions[i * 3] = Math.cos(theta) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * radius - 1.2;

      const pick = Math.random();
      const c = pick < 0.6 ? goldColor : pick < 0.85 ? ivoryColor : roseGoldColor;
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    /* ===================== RESPONSIVE POSITIONING ===================== */
    let basePosX = 0.25;
    let baseScale = 0.92;

    function updateLayout() {
      const w = heroSection ? heroSection.clientWidth : window.innerWidth;
      const h = heroSection ? heroSection.clientHeight : window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);

      if (w > 1100) {
        // Float elegantly in the negative space between editorial copy & hero arch
        basePosX = 0.25;
        baseScale = 0.86;
      } else if (w > 960) {
        basePosX = 0.1;
        baseScale = 0.76;
      } else {
        basePosX = 0;
        baseScale = 0.65;
      }

      sculptureGroup.scale.setScalar(baseScale);
    }

    updateLayout();
    window.addEventListener('resize', updateLayout);

    /* ===================== SUBTLE MOUSE PARALLAX ===================== */
    const mouse = { targetX: 0, targetY: 0, currentX: 0, currentY: 0 };

    window.addEventListener('pointermove', (event) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -(event.clientY / window.innerHeight) * 2 + 1;
      mouse.targetX = nx;
      mouse.targetY = ny;
    }, { passive: true });

    /* ===================== VISIBILITY PAUSE OPTIMIZATION ===================== */
    let isHeroVisible = true;
    if ('IntersectionObserver' in window && heroSection) {
      const heroObserver = new IntersectionObserver((entries) => {
        isHeroVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      heroObserver.observe(heroSection);
    }

    /* ===================== ANIMATION LOOP ===================== */
    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      if (!isHeroVisible) return;

      const elapsed = clock.getElapsedTime();

      // Smooth interpolation for mouse responsiveness
      mouse.currentX += (mouse.targetX - mouse.currentX) * 0.04;
      mouse.currentY += (mouse.targetY - mouse.currentY) * 0.04;

      if (!prefersReducedMotion) {
        // Slow graceful rotation + mouse tilt
        sculptureGroup.rotation.y = elapsed * 0.28 + mouse.currentX * 0.35;
        sculptureGroup.rotation.x = Math.sin(elapsed * 0.45) * 0.05 - mouse.currentY * 0.16;
        sculptureGroup.rotation.z = Math.cos(elapsed * 0.35) * 0.04;

        // Smooth floating motion
        sculptureGroup.position.y = Math.sin(elapsed * 0.9) * 0.22 + mouse.currentY * 0.14;
        sculptureGroup.position.x = basePosX + mouse.currentX * 0.25;

        // Counter-rotating golden orbital sillage rings
        ringOne.rotation.z = elapsed * 0.22;
        ringTwo.rotation.z = -elapsed * 0.16;

        // Subtle drift of shimmer particles
        particles.rotation.y = elapsed * 0.045 + mouse.currentX * 0.08;
        particles.rotation.x = mouse.currentY * 0.05;

        // Subtle warm breathing glow on core light
        coreLight.intensity = 1.0 + Math.sin(elapsed * 1.4) * 0.25;
      } else {
        sculptureGroup.position.x = basePosX;
        sculptureGroup.rotation.y = 0.45;
      }

      renderer.render(scene, camera);
    }

    animate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startScene);
  } else {
    startScene();
  }
})();
