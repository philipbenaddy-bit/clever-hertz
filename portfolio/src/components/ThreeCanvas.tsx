// portfolio/src/components/ThreeCanvas.tsx
import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Ripple {
  center: THREE.Vector3;
  time: number;
}

export const ThreeCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;

    // --- SCENE & CAMERA ---
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 1.8, 6.5);
    camera.lookAt(0, 0.4, 0);

    // --- RENDERER ---
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // --- INTERACTION DATA ---
    const mouseVec = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    const ripples: Ripple[] = [];

    // --- 1. WARPING GRID PLANE (THE FLOOR) ---
    const gridWidth = 24;
    const gridHeight = 24;
    const gridSegmentsX = 40;
    const gridSegmentsY = 40;
    const planeGeo = new THREE.PlaneGeometry(gridWidth, gridHeight, gridSegmentsX, gridSegmentsY);

    const gridMaterial = new THREE.MeshBasicMaterial({
      color: 0x00f0ff, // Cyan
      wireframe: true,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
    });

    const gridMesh = new THREE.Mesh(planeGeo, gridMaterial);
    // Angle back slightly and lower for perspective
    gridMesh.rotation.x = -Math.PI / 2.3;
    gridMesh.position.set(0, -1.8, -1.5);
    scene.add(gridMesh);

    // Store original plane coordinates and spring arrays
    const positionAttribute = planeGeo.attributes.position;
    const vertexCount = positionAttribute.count;
    const originalPositions = new Float32Array(vertexCount * 3);
    const velocities = new Float32Array(vertexCount);

    for (let i = 0; i < vertexCount; i++) {
      originalPositions[i * 3] = positionAttribute.getX(i);
      originalPositions[i * 3 + 1] = positionAttribute.getY(i);
      originalPositions[i * 3 + 2] = positionAttribute.getZ(i);
    }

    // --- 2. HOLOGRAPHIC CENTRAL CORE ---
    const coreGeo = new THREE.IcosahedronGeometry(1.2, 3);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    const coreMesh = new THREE.Mesh(coreGeo, coreMaterial);
    coreMesh.position.set(0, 0.4, -0.5);
    scene.add(coreMesh);

    // Store core original positions for morphing
    const corePosAttr = coreGeo.attributes.position;
    const coreVertCount = corePosAttr.count;
    const coreOriginalPositions = new Float32Array(coreVertCount * 3);

    for (let i = 0; i < coreVertCount; i++) {
      coreOriginalPositions[i * 3] = corePosAttr.getX(i);
      coreOriginalPositions[i * 3 + 1] = corePosAttr.getY(i);
      coreOriginalPositions[i * 3 + 2] = corePosAttr.getZ(i);
    }

    // --- 3. SWIRLING VORTEX OF INNER PARTICLES ---
    const innerParticleCount = 180;
    const innerGeo = new THREE.BufferGeometry();
    const innerPositions = new Float32Array(innerParticleCount * 3);
    const innerSpeeds = new Float32Array(innerParticleCount);
    const innerRadii = new Float32Array(innerParticleCount);
    const innerOffsets = new Float32Array(innerParticleCount);

    for (let i = 0; i < innerParticleCount; i++) {
      innerRadii[i] = 0.2 + Math.random() * 0.85;
      innerSpeeds[i] = 0.6 + Math.random() * 1.0;
      innerOffsets[i] = Math.random() * Math.PI * 2;
    }
    innerGeo.setAttribute('position', new THREE.BufferAttribute(innerPositions, 3));

    const innerMaterial = new THREE.PointsMaterial({
      size: 0.025,
      color: new THREE.Color(0x9d4edf), // Purple
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const innerPoints = new THREE.Points(innerGeo, innerMaterial);
    innerPoints.position.copy(coreMesh.position);
    scene.add(innerPoints);

    // --- 4. GYROSCOPIC CONCENTRIC RINGS ---
    const createGyroscopicRing = (radius: number, color: number, opacity: number) => {
      const ringGeo = new THREE.RingGeometry(radius - 0.015, radius + 0.015, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color: color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: opacity,
        blending: THREE.AdditiveBlending,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(coreMesh.position);
      return ringMesh;
    };

    const ring1 = createGyroscopicRing(1.6, 0x00f0ff, 0.4); // Cyan Outer
    const ring2 = createGyroscopicRing(1.9, 0x9d4edf, 0.3); // Purple Mid
    const ring3 = createGyroscopicRing(1.3, 0xffffff, 0.2); // White Inner
    scene.add(ring1);
    scene.add(ring2);
    scene.add(ring3);

    // Set initial tilts
    ring1.rotation.set(Math.PI / 4, 0, 0);
    ring2.rotation.set(0, Math.PI / 3, 0);
    ring3.rotation.set(Math.PI / 6, Math.PI / 6, 0);

    // --- THEME ADAPTATION SYSTEM ---
    const checkTheme = () => {
      const isLight = document.body.classList.contains('light-mode');
      
      // Update grid material
      gridMaterial.color.setHex(isLight ? 0x006d77 : 0x00f0ff); // Deep teal vs neon cyan
      gridMaterial.opacity = isLight ? 0.32 : 0.18; // Increase opacity in light mode for contrast
      gridMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      
      // Update core material
      coreMaterial.color.setHex(isLight ? 0x006d77 : 0x00f0ff);
      coreMaterial.opacity = isLight ? 0.48 : 0.35;
      coreMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      
      // Update inner particles material
      innerMaterial.color.setHex(isLight ? 0x7b2cbf : 0x9d4edf); // Rich purple vs neon purple
      innerMaterial.opacity = isLight ? 0.85 : 0.75;
      innerMaterial.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      
      // Update gyroscopic rings
      (ring1.material as THREE.MeshBasicMaterial).color.setHex(isLight ? 0x006d77 : 0x00f0ff);
      (ring1.material as THREE.MeshBasicMaterial).blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      (ring1.material as THREE.MeshBasicMaterial).opacity = isLight ? 0.55 : 0.4;
      
      (ring2.material as THREE.MeshBasicMaterial).color.setHex(isLight ? 0x7b2cbf : 0x9d4edf);
      (ring2.material as THREE.MeshBasicMaterial).blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      (ring2.material as THREE.MeshBasicMaterial).opacity = isLight ? 0.45 : 0.3;
      
      (ring3.material as THREE.MeshBasicMaterial).color.setHex(isLight ? 0x4a4a4a : 0xffffff); // Dark slate vs white
      (ring3.material as THREE.MeshBasicMaterial).blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
      (ring3.material as THREE.MeshBasicMaterial).opacity = isLight ? 0.4 : 0.2;
    };

    // Run once initially
    checkTheme();

    // Observe body class changes to trigger updates
    const themeObserver = new MutationObserver(checkTheme);
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    // --- EVENT LISTENERS ---
    const handleMouseMove = (event: MouseEvent) => {
      // Convert to normalized coordinates
      const rect = container.getBoundingClientRect();
      mouseVec.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVec.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleCanvasClick = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clickX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const clickY = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      const clickVec = new THREE.Vector2(clickX, clickY);
      raycaster.setFromCamera(clickVec, camera);
      const intersects = raycaster.intersectObject(gridMesh);

      if (intersects.length > 0) {
        ripples.push({
          center: intersects[0].point.clone(),
          time: performance.now() * 0.001,
        });
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleCanvasClick);

    // Handle Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // --- ANIMATION LOOP ---
    let animationFrameId: number;

    const animate = () => {
      const time = performance.now() * 0.001;

      // 1. Raycast for grid mouse interaction
      raycaster.setFromCamera(mouseVec, camera);
      const intersects = raycaster.intersectObject(gridMesh);
      let localIntersection: THREE.Vector3 | null = null;
      if (intersects.length > 0) {
        localIntersection = intersects[0].point.clone();
        gridMesh.worldToLocal(localIntersection);
      }

      // Cleanup expired ripples (older than 1.5 seconds)
      for (let r = ripples.length - 1; r >= 0; r--) {
        if (time - ripples[r].time > 1.5) {
          ripples.splice(r, 1);
        }
      }

      // 2. Animate Grid Plane (Warping + Spring physics)
      if (positionAttribute) {
        for (let i = 0; i < vertexCount; i++) {
          const ox = originalPositions[i * 3];
          const oy = originalPositions[i * 3 + 1];
          const oz = originalPositions[i * 3 + 2];

          let targetZ = oz;

          // Ambient idle waves
          const waveFreq = 0.4;
          const waveAmp = 0.12;
          targetZ += Math.sin(ox * waveFreq + time * 1.4) * Math.cos(oy * waveFreq + time * 1.1) * waveAmp;

          // Mouse Gravity Well Displacement
          if (localIntersection) {
            const dx = ox - localIntersection.x;
            const dy = oy - localIntersection.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            const radiusLimit = 4.5;
            if (dist < radiusLimit) {
              const force = 1.0 - dist / radiusLimit;
              // Push vertex down (local Z is perpendicular direction)
              targetZ -= Math.sin(force * Math.PI * 0.5) * 0.9;
            }
          }

          // Active Click Ripples
          for (let r = 0; r < ripples.length; r++) {
            const localCenter = ripples[r].center.clone();
            gridMesh.worldToLocal(localCenter);

            const dx = ox - localCenter.x;
            const dy = oy - localCenter.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            const age = time - ripples[r].time;
            const speed = 7.5;
            const waveFront = age * speed;
            const waveWidth = 1.4;

            const distFromWave = Math.abs(dist - waveFront);
            if (distFromWave < waveWidth) {
              const decay = Math.max(0, 1.0 - age / 1.5);
              const intensity = (1.0 - distFromWave / waveWidth) * decay;
              // Create ripple wave peak
              targetZ += Math.sin((dist - waveFront) * 4) * 0.35 * intensity;
            }
          }

          // Hooke's spring integration: acc = -k*x - d*v
          const currentZ = positionAttribute.getZ(i);
          const diff = targetZ - currentZ;
          const vel = velocities[i] * 0.88 + diff * 0.08;
          velocities[i] = vel;

          positionAttribute.setZ(i, currentZ + vel);
        }
        positionAttribute.needsUpdate = true;
      }

      // 3. Morph the Holographic Core Wireframe
      if (corePosAttr) {
        for (let i = 0; i < coreVertCount; i++) {
          const ox = coreOriginalPositions[i * 3];
          const oy = coreOriginalPositions[i * 3 + 1];
          const oz = coreOriginalPositions[i * 3 + 2];

          const len = Math.sqrt(ox * ox + oy * oy + oz * oz);
          const dx = ox / len;
          const dy = oy / len;
          const dz = oz / len;

          const morph =
            Math.sin(ox * 2.2 + time * 2) * Math.cos(oy * 2.4 + time * 1.6) * 0.12 +
            Math.sin(oz * 2.8 + time * 2.2) * 0.08;

          corePosAttr.setXYZ(i, ox + dx * morph, oy + dy * morph, oz + dz * morph);
        }
        corePosAttr.needsUpdate = true;
      }

      // Spin the core
      coreMesh.rotation.y += 0.002;
      coreMesh.rotation.x += 0.001;

      // 4. Animate Swirling Inner Particles
      const innerPosAttr = innerGeo.attributes.position;
      if (innerPosAttr) {
        for (let i = 0; i < innerParticleCount; i++) {
          const r = innerRadii[i];
          const speed = innerSpeeds[i] * time + innerOffsets[i];

          const px = Math.cos(speed) * r;
          const py = Math.sin(speed * 0.8) * r * 0.55;
          const pz = Math.sin(speed) * r;

          innerPosAttr.setXYZ(i, px, py, pz);
        }
        innerPosAttr.needsUpdate = true;
      }

      // Swirl rotation matching the core
      innerPoints.rotation.y += 0.002;

      // 5. Spin Gyroscopic Rings
      ring1.rotation.z += 0.004;
      ring1.rotation.y += 0.002;

      ring2.rotation.y += 0.003;
      ring2.rotation.z += 0.003;

      ring3.rotation.x += 0.002;
      ring3.rotation.z += 0.005;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // --- CLEANUP ---
    return () => {
      themeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('click', handleCanvasClick);
      cancelAnimationFrame(animationFrameId);

      if (rendererRef.current && container.contains(rendererRef.current.domElement)) {
        container.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }

      planeGeo.dispose();
      gridMaterial.dispose();

      coreGeo.dispose();
      coreMaterial.dispose();

      innerGeo.dispose();
      innerMaterial.dispose();

      ring1.geometry.dispose();
      (ring1.material as THREE.Material).dispose();

      ring2.geometry.dispose();
      (ring2.material as THREE.Material).dispose();

      ring3.geometry.dispose();
      (ring3.material as THREE.Material).dispose();
    };
  }, []);

  return <div ref={containerRef} style={{ width: '100%', height: '100%' }} />;
};
