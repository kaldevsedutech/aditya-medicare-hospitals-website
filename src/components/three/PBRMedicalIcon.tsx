import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface PBRMedicalIconProps {
  type: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const PBRMedicalIcon: React.FC<PBRMedicalIconProps> = ({ type, size = 'md', className = '' }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const sizePixelMap = {
    sm: { width: 32, height: 32 },
    md: { width: 56, height: 56 },
    lg: { width: 80, height: 80 },
    xl: { width: 110, height: 110 },
  };

  const dims = sizePixelMap[size] || sizePixelMap.md;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, dims.width / dims.height, 0.1, 100);
    camera.position.set(0, 0, 4.5);

    // 2. WebGL Renderer with Alpha
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(dims.width, dims.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Metallic Light Environment Setup
    const ambientLight = new THREE.AmbientLight(0x0f172a, 1.2);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x38bdf8, 4.5, 12);
    pointLight1.position.set(3, 3, 3);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0x2dd4bf, 3.5, 12);
    pointLight2.position.set(-3, -3, 2);
    scene.add(pointLight2);

    const topLight = new THREE.PointLight(0xffffff, 2, 10);
    topLight.position.set(0, 4, 2);
    scene.add(topLight);

    // 4. Create Low-Poly PBR Mesh Based on Department Type
    let geometry: THREE.BufferGeometry;
    let material: THREE.Material;

    const lowerType = type.toLowerCase();

    if (lowerType === 'orthopedics') {
      // Metallic Low-Poly Torus Knot (Joint Structure)
      geometry = new THREE.TorusKnotGeometry(0.85, 0.28, 32, 8);
      material = new THREE.MeshStandardMaterial({
        color: 0x0284c7,
        metalness: 0.88,
        roughness: 0.15,
        wireframe: false,
      });
    } else if (lowerType === 'cardiology') {
      // Low-Poly Stylized Heart / Octahedron Core
      geometry = new THREE.IcosahedronGeometry(1.1, 0); // Low-poly crystal heart
      material = new THREE.MeshStandardMaterial({
        color: 0xf43f5e,
        emissive: 0x881337,
        emissiveIntensity: 0.4,
        metalness: 0.92,
        roughness: 0.12,
        flatShading: true,
      });
    } else if (lowerType === 'neurology') {
      // Synaptic Sphere Cluster / Dodecahedron Network
      geometry = new THREE.DodecahedronGeometry(1.1, 0);
      material = new THREE.MeshStandardMaterial({
        color: 0x8b5cf6,
        emissive: 0x4c1d95,
        emissiveIntensity: 0.5,
        metalness: 0.85,
        roughness: 0.18,
        flatShading: true,
      });
    } else if (lowerType === 'gastroenterology') {
      // Low-Poly Torus Spiral Ring
      geometry = new THREE.TorusGeometry(0.9, 0.35, 12, 16);
      material = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        metalness: 0.85,
        roughness: 0.2,
        flatShading: true,
      });
    } else if (lowerType === 'pulmonology') {
      // Low-Poly Dual Capsule / Cylinder
      geometry = new THREE.ConeGeometry(0.9, 1.6, 6);
      material = new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        metalness: 0.9,
        roughness: 0.1,
        flatShading: true,
      });
    } else {
      // Emergency / General Low-Poly Star Polyhedron
      geometry = new THREE.OctahedronGeometry(1.15, 0);
      material = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        metalness: 0.95,
        roughness: 0.1,
        flatShading: true,
      });
    }

    const iconMesh = new THREE.Mesh(geometry, material);
    scene.add(iconMesh);

    // 5. Animation Loop - Continuous Low-Poly Rotation
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      iconMesh.rotation.y = elapsedTime * 0.9;
      iconMesh.rotation.x = Math.sin(elapsedTime * 0.5) * 0.25;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, [type, dims.width, dims.height]);

  return (
    <div
      ref={mountRef}
      className={`inline-block relative overflow-hidden transition-transform duration-300 hover:scale-115 ${className}`}
      style={{ width: `${dims.width}px`, height: `${dims.height}px` }}
      title={`3D PBR Metallic Icon (${type})`}
    />
  );
};
