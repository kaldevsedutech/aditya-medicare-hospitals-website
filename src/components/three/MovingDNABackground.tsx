import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import * as THREE from 'three';

export const MovingDNABackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Three.js Scene Setup for Background Moving DNA Strands
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Group for Multiple Moving DNA Double Helices
    const mainDnaGroup = new THREE.Group();
    scene.add(mainDnaGroup);

    const sphereGeo = new THREE.SphereGeometry(0.18, 12, 12);
    const strandMaterial1 = new THREE.MeshPhongMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.45,
    });
    const strandMaterial2 = new THREE.MeshPhongMaterial({
      color: 0x2dd4bf,
      emissive: 0x0f766e,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.45,
    });
    const rungMaterial = new THREE.MeshPhongMaterial({
      color: 0x38bdf8,
      emissive: 0x0369a1,
      emissiveIntensity: 0.3,
      transparent: true,
      opacity: 0.3,
    });

    // Helper to build a DNA Helix Group
    const createHelix = (xOffset: number, yOffset: number, scale: number, rotationZ: number) => {
      const helix = new THREE.Group();
      helix.position.set(xOffset, yOffset, 0);
      helix.rotation.z = rotationZ;
      helix.scale.set(scale, scale, scale);

      const numPairs = 30;
      const radius = 1.6;
      const height = 18;
      const turns = 2.5;

      for (let i = 0; i < numPairs; i++) {
        const progress = i / numPairs;
        const angle = progress * Math.PI * 2 * turns;
        const y = (progress - 0.5) * height;

        const x1 = Math.cos(angle) * radius;
        const z1 = Math.sin(angle) * radius;
        const sphere1 = new THREE.Mesh(sphereGeo, strandMaterial1);
        sphere1.position.set(x1, y, z1);
        helix.add(sphere1);

        const x2 = Math.cos(angle + Math.PI) * radius;
        const z2 = Math.sin(angle + Math.PI) * radius;
        const sphere2 = new THREE.Mesh(sphereGeo, strandMaterial2);
        sphere2.position.set(x2, y, z2);
        helix.add(sphere2);

        // Bridge Rung
        const dist = new THREE.Vector3(x1, y, z1).distanceTo(new THREE.Vector3(x2, y, z2));
        const rungGeo = new THREE.CylinderGeometry(0.04, 0.04, dist, 6);
        const rung = new THREE.Mesh(rungGeo, rungMaterial);
        rung.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);

        const dir = new THREE.Vector3(x2 - x1, 0, z2 - z1).normalize();
        rung.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        helix.add(rung);
      }

      return helix;
    };

    // Right-Side Floating DNA Strand
    const helixRight = createHelix(11, 0, 0.9, -Math.PI / 6);
    mainDnaGroup.add(helixRight);

    // Left-Side Floating DNA Strand
    const helixLeft = createHelix(-11, -2, 0.8, Math.PI / 5);
    mainDnaGroup.add(helixLeft);

    // Ambient Lights
    const ambientLight = new THREE.AmbientLight(0x0284c7, 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0x38bdf8, 2.5, 30);
    pointLight.position.set(0, 5, 10);
    scene.add(pointLight);

    // Animation Loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      helixRight.rotation.y += 0.008;
      helixLeft.rotation.y -= 0.006;
      mainDnaGroup.position.y = Math.sin(Date.now() * 0.0008) * 0.5;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* Three.js 3D Moving DNA Canvas Layer */}
      <div ref={mountRef} className="w-full h-full opacity-60" />

      {/* Floating Animated 3D DNA GIF Visualizers */}
      <div className="absolute top-1/4 left-5 w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden opacity-20 border border-sky-400/40 mix-blend-screen pointer-events-none filter contrast-125">
        <img
          src="/resources/gifs/DNA-Genetics.gif"
          alt="Moving DNA Helix Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute bottom-1/3 right-6 w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden opacity-20 border border-teal-400/40 mix-blend-screen pointer-events-none filter contrast-125">
        <img
          src="/resources/gifs/DNA-Genetics.gif"
          alt="Moving DNA Helix Background"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};
