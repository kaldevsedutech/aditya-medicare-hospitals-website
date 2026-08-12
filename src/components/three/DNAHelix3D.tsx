import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const DNAHelix3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 14);

    // 2. WebGL Renderer with Alpha Transparency
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 3. DNA Group
    const dnaGroup = new THREE.Group();
    scene.add(dnaGroup);

    // Materials with Emissive Glow Shaders
    const strandMaterial1 = new THREE.MeshPhongMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
      shininess: 90,
      transparent: true,
      opacity: 0.85,
    });

    const strandMaterial2 = new THREE.MeshPhongMaterial({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.6,
      shininess: 90,
      transparent: true,
      opacity: 0.85,
    });

    const rungsMaterial = new THREE.MeshPhongMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.6,
    });

    // DNA Geometry Generation Parameters
    const numPairs = 36;
    const helixRadius = 1.8;
    const helixHeight = 16;
    const turns = 3;
    const sphereGeo = new THREE.SphereGeometry(0.22, 16, 16);

    for (let i = 0; i < numPairs; i++) {
      const progress = i / numPairs;
      const angle = progress * Math.PI * 2 * turns;
      const y = (progress - 0.5) * helixHeight;

      // Strand 1 Node
      const x1 = Math.cos(angle) * helixRadius;
      const z1 = Math.sin(angle) * helixRadius;
      const sphere1 = new THREE.Mesh(sphereGeo, strandMaterial1);
      sphere1.position.set(x1, y, z1);
      dnaGroup.add(sphere1);

      // Strand 2 Node (Offset by 180 deg / PI rad)
      const x2 = Math.cos(angle + Math.PI) * helixRadius;
      const z2 = Math.sin(angle + Math.PI) * helixRadius;
      const sphere2 = new THREE.Mesh(sphereGeo, strandMaterial2);
      sphere2.position.set(x2, y, z2);
      dnaGroup.add(sphere2);

      // Rung / Base Pair Bridge
      const rungDistance = new THREE.Vector3(x1, y, z1).distanceTo(new THREE.Vector3(x2, y, z2));
      const rungGeo = new THREE.CylinderGeometry(0.06, 0.06, rungDistance, 8);
      const rung = new THREE.Mesh(rungGeo, rungsMaterial);

      // Position rung at midpoint
      rung.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);

      // Orient rung to connect the two spheres
      const direction = new THREE.Vector3(x2 - x1, 0, z2 - z1).normalize();
      const axis = new THREE.Vector3(0, 1, 0); // Default cylinder orientation is Y-axis
      rung.quaternion.setFromUnitVectors(axis, direction);

      dnaGroup.add(rung);
    }

    // 4. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.5);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x38bdf8, 3, 20);
    blueLight.position.set(5, 5, 5);
    scene.add(blueLight);

    const tealLight = new THREE.PointLight(0x2dd4bf, 3, 20);
    tealLight.position.set(-5, -5, 5);
    scene.add(tealLight);

    // Initial DNA tilt
    dnaGroup.rotation.z = Math.PI / 6;
    dnaGroup.rotation.x = Math.PI / 12;

    // 5. Animation Loop (Hypnotic rotation & sinusoidal float)
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Hypnotic Rotation
      dnaGroup.rotation.y = elapsedTime * 0.35;

      // Subtle Floating Oscillation
      dnaGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.4;
      dnaGroup.position.x = Math.cos(elapsedTime * 0.5) * 0.2;

      renderer.render(scene, camera);
    };

    animate();

    // 6. Responsive Resize
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none z-0 opacity-45 mix-blend-screen"
      title="3D Hypnotic DNA Helix"
    />
  );
};
