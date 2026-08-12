import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const NeuralNetworkBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.z = 12;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // Particle nodes count
    const particleCount = 90;
    const particlesGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const velocities: THREE.Vector3[] = [];

    const bounds = 14;

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * bounds;
      positions[i * 3 + 1] = (Math.random() - 0.5) * bounds;
      positions[i * 3 + 2] = (Math.random() - 0.5) * bounds;

      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.012,
          (Math.random() - 0.5) * 0.012,
          (Math.random() - 0.5) * 0.012
        )
      );
    }

    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle Material
    const pMaterial = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.18,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const pointCloud = new THREE.Points(particlesGeo, pMaterial);
    scene.add(pointCloud);

    // Dynamic Line Connections Geometry
    const maxLines = particleCount * particleCount;
    const linePositions = new Float32Array(maxLines * 6);
    const lineColors = new Float32Array(maxLines * 6);

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    linesGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const linesMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });

    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    scene.add(linesMesh);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', onMouseMove);

    // Animation Loop
    let animId: number;
    const maxDistance = 3.2;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const pos = particlesGeo.attributes.position.array as Float32Array;

      // Update particle positions
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3] += velocities[i].x;
        pos[i * 3 + 1] += velocities[i].y;
        pos[i * 3 + 2] += velocities[i].z;

        // Bounce off bounds
        if (Math.abs(pos[i * 3]) > bounds / 2) velocities[i].x *= -1;
        if (Math.abs(pos[i * 3 + 1]) > bounds / 2) velocities[i].y *= -1;
        if (Math.abs(pos[i * 3 + 2]) > bounds / 2) velocities[i].z *= -1;
      }

      particlesGeo.attributes.position.needsUpdate = true;

      // Recompute connecting lines
      let lineVertexIndex = 0;
      let colorIndex = 0;

      for (let i = 0; i < particleCount; i++) {
        const p1 = new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);

        for (let j = i + 1; j < particleCount; j++) {
          const p2 = new THREE.Vector3(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
          const dist = p1.distanceTo(p2);

          if (dist < maxDistance) {
            const alpha = 1 - dist / maxDistance;

            linePositions[lineVertexIndex++] = p1.x;
            linePositions[lineVertexIndex++] = p1.y;
            linePositions[lineVertexIndex++] = p1.z;

            linePositions[lineVertexIndex++] = p2.x;
            linePositions[lineVertexIndex++] = p2.y;
            linePositions[lineVertexIndex++] = p2.z;

            // Cyan / Teal Glow Color gradient
            lineColors[colorIndex++] = 0.2 * alpha;
            lineColors[colorIndex++] = 0.7 * alpha;
            lineColors[colorIndex++] = 1.0 * alpha;

            lineColors[colorIndex++] = 0.1 * alpha;
            lineColors[colorIndex++] = 0.8 * alpha;
            lineColors[colorIndex++] = 0.6 * alpha;
          }
        }
      }

      linesGeo.setDrawRange(0, lineVertexIndex / 3);
      linesGeo.attributes.position.needsUpdate = true;
      linesGeo.attributes.color.needsUpdate = true;

      // Parallax rotation based on mouse
      scene.rotation.y += (mouseX * 0.2 - scene.rotation.y) * 0.03;
      scene.rotation.x += (-mouseY * 0.2 - scene.rotation.x) * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
      <div ref={mountRef} className="w-full h-full" />
    </div>
  );
};
