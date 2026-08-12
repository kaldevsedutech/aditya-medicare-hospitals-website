import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const FloatingMedicalParticles: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 15;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    const particlesGroup = new THREE.Group();
    scene.add(particlesGroup);

    // Create 3D Medical Cross Geometry
    const createCrossGeometry = () => {
      const group = new THREE.Group();
      const mat = new THREE.MeshPhongMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        transparent: true,
        opacity: 0.35,
        shininess: 80,
      });

      const bar1 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.18, 0.18), mat);
      const bar2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.6, 0.18), mat);
      group.add(bar1);
      group.add(bar2);
      return group;
    };

    // Create 3D Pill Geometry
    const createPillGeometry = () => {
      const mat1 = new THREE.MeshPhongMaterial({
        color: 0x34d399,
        emissive: 0x059669,
        transparent: true,
        opacity: 0.35,
      });
      const mat2 = new THREE.MeshPhongMaterial({
        color: 0x22d3ee,
        emissive: 0x0891b2,
        transparent: true,
        opacity: 0.35,
      });

      const pillGroup = new THREE.Group();
      const cap1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat1);
      const cap2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat2);
      cap2.rotation.x = Math.PI;

      pillGroup.add(cap1);
      pillGroup.add(cap2);
      return pillGroup;
    };

    // Spawn 40 floating medical elements across 3D space
    const particleObjects: {
      mesh: THREE.Object3D;
      speedX: number;
      speedY: number;
      speedRot: number;
    }[] = [];

    for (let i = 0; i < 45; i++) {
      const randType = Math.random();
      let mesh: THREE.Object3D;

      if (randType < 0.4) {
        mesh = createCrossGeometry();
      } else if (randType < 0.7) {
        mesh = createPillGeometry();
      } else {
        const sphereGeo = new THREE.SphereGeometry(0.1 + Math.random() * 0.15, 12, 12);
        const sphereMat = new THREE.MeshPhongMaterial({
          color: Math.random() > 0.5 ? 0x38bdf8 : 0x818cf8,
          emissive: 0x0284c7,
          transparent: true,
          opacity: 0.25,
        });
        mesh = new THREE.Mesh(sphereGeo, sphereMat);
      }

      mesh.position.set(
        (Math.random() - 0.5) * 35,
        (Math.random() - 0.5) * 25,
        (Math.random() - 0.5) * 20
      );

      particlesGroup.add(mesh);

      particleObjects.push({
        mesh,
        speedX: (Math.random() - 0.5) * 0.008,
        speedY: 0.003 + Math.random() * 0.006,
        speedRot: (Math.random() - 0.5) * 0.015,
      });
    }

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    dirLight.position.set(10, 10, 10);
    scene.add(dirLight);

    // Mouse Parallax Interaction
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Animation Loop
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);

      // Smooth camera subtle float with mouse parallax
      camera.position.x += (targetMouseX * 1.5 - camera.position.x) * 0.02;
      camera.position.y += (-targetMouseY * 1.5 - camera.position.y) * 0.02;

      particleObjects.forEach((p) => {
        p.mesh.position.y += p.speedY;
        p.mesh.position.x += p.speedX;
        p.mesh.rotation.x += p.speedRot;
        p.mesh.rotation.y += p.speedRot;

        // Wrap around bounds
        if (p.mesh.position.y > 15) p.mesh.position.y = -15;
        if (p.mesh.position.x > 20) p.mesh.position.x = -20;
        if (p.mesh.position.x < -20) p.mesh.position.x = 20;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(reqId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-50"
      aria-hidden="true"
    />
  );
};
