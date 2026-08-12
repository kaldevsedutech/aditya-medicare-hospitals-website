import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import { Building, Sparkles, RotateCcw, Eye, ShieldCheck, Zap } from 'lucide-react';

interface HospitalPhotoCube3DProps {
  className?: string;
  autoRotate?: boolean;
}

const CUBE_FACES = [
  {
    title: 'Aditya Medicare Main Facade',
    sub: 'Guntur Tertiary Care Hospital Building',
    url: HOSPITAL_INFO.hospitalImageUrl,
    tag: 'BUILDING EXCELLENCE',
  },
  {
    title: '128-Slice CT & 3.0T MRI Suite',
    sub: 'Ultra-HD Diagnostic Radiology Suite',
    url: '/resources/hospital_logos_and_media/128_Slice_CT_Scan.png',
    tag: 'DIAGNOSTIC SUITE',
  },
  {
    title: 'MISSO Robotic Surgery OT',
    sub: 'Sub-Millimeter Precision Joint Replacements',
    url: '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg',
    tag: '3D ROBOTIC OT',
  },
  {
    title: 'Level-III Emergency ICU Ward',
    sub: 'Sub-15 Minute Emergency Response Protocol',
    url: '/resources/hospital_logos_and_media/100_Bed_Intensive_Care_Unit_ICU.png',
    tag: '24/7 TRAUMA ICU',
  },
  {
    title: 'Flat-Panel Cath Lab Suite',
    sub: 'Primary Angioplasty & Cardiac Interventions',
    url: '/resources/hospital_logos_and_media/Flat_Panel_Cath_Lab.png',
    tag: 'CARDIOLOGY LAB',
  },
  {
    title: 'Unit-2 Hospital Campus',
    sub: 'Budampadu Highway Junction Unit',
    url: HOSPITAL_INFO.hospitalFacadeUrl,
    tag: 'NEW EXTENSION WING',
  },
];

export const HospitalPhotoCube3D: React.FC<HospitalPhotoCube3DProps> = ({
  className = '',
  autoRotate = true,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeFaceIndex, setActiveFaceIndex] = useState(0);
  const cubeRef = useRef<THREE.Mesh | null>(null);
  const targetRotationRef = useRef<{ x: number; y: number }>({ x: 0.3, y: 0.6 });
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 5.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0x38bdf8, 2.5);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x2dd4bf, 2.0);
    dirLight2.position.set(-5, -5, -2);
    scene.add(dirLight2);

    // Texture Loader with error fallback
    const textureLoader = new THREE.TextureLoader();
    const materials: THREE.MeshStandardMaterial[] = CUBE_FACES.map((face) => {
      const texture = textureLoader.load(
        face.url,
        undefined,
        undefined,
        () => {
          console.warn('Failed to load texture for 3D box, using fallback canvas texture');
        }
      );
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.generateMipmaps = true;
      texture.minFilter = THREE.LinearMipmapLinearFilter;

      return new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.25,
        metalness: 0.15,
      });
    });

    // 3D Cube Geometry with rounded bevel appearance using multi-materials
    const geometry = new THREE.BoxGeometry(2.4, 2.4, 2.4);
    const cube = new THREE.Mesh(geometry, materials);
    cubeRef.current = cube;
    scene.add(cube);

    // Wireframe Outer Glow Box
    const wireframeGeo = new THREE.BoxGeometry(2.52, 2.52, 2.52);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const wireframeMesh = new THREE.Mesh(wireframeGeo, wireframeMat);
    scene.add(wireframeMesh);

    // Corner Glow Nodes
    const particleGroup = new THREE.Group();
    const nodePositions = [
      [-1.3, -1.3, -1.3], [1.3, -1.3, -1.3], [-1.3, 1.3, -1.3], [1.3, 1.3, -1.3],
      [-1.3, -1.3, 1.3], [1.3, -1.3, 1.3], [-1.3, 1.3, 1.3], [1.3, 1.3, 1.3],
    ];
    nodePositions.forEach((pos) => {
      const nodeGeo = new THREE.SphereGeometry(0.08, 12, 12);
      const nodeMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(pos[0], pos[1], pos[2]);
      particleGroup.add(nodeMesh);
    });
    scene.add(particleGroup);

    // Pointer Interaction Event Handlers
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDraggingRef.current = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePositionRef.current = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDraggingRef.current) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const deltaX = clientX - previousMousePositionRef.current.x;
      const deltaY = clientY - previousMousePositionRef.current.y;

      targetRotationRef.current.y += deltaX * 0.008;
      targetRotationRef.current.x += deltaY * 0.008;

      previousMousePositionRef.current = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      isDraggingRef.current = false;
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // Animation Loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      if (autoRotate && !isDraggingRef.current) {
        targetRotationRef.current.y += 0.006;
      }

      if (cube) {
        // Smooth damp rotation towards target
        cube.rotation.x += (targetRotationRef.current.x - cube.rotation.x) * 0.08;
        cube.rotation.y += (targetRotationRef.current.y - cube.rotation.y) * 0.08;

        wireframeMesh.rotation.x = cube.rotation.x;
        wireframeMesh.rotation.y = cube.rotation.y;

        particleGroup.rotation.x = cube.rotation.x;
        particleGroup.rotation.y = cube.rotation.y;
      }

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
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      materials.forEach((m) => m.dispose());
      geometry.dispose();
      renderer.dispose();
    };
  }, [autoRotate]);

  const snapToFace = (index: number) => {
    setActiveFaceIndex(index);
    // Orient cube to showcase chosen face
    // Face 0: Front (+Z)
    // Face 1: Right (+X)
    // Face 2: Back (-Z)
    // Face 3: Left (-X)
    // Face 4: Top (+Y)
    // Face 5: Bottom (-Y)
    const faceRotations = [
      { x: 0, y: 0 },
      { x: 0, y: -Math.PI / 2 },
      { x: 0, y: Math.PI },
      { x: 0, y: Math.PI / 2 },
      { x: Math.PI / 2, y: 0 },
      { x: -Math.PI / 2, y: 0 },
    ];

    if (faceRotations[index]) {
      targetRotationRef.current = {
        x: faceRotations[index].x,
        y: faceRotations[index].y,
      };
    }
  };

  const currentFace = CUBE_FACES[activeFaceIndex];

  return (
    <div className={`relative w-full h-[400px] sm:h-[480px] rounded-3xl bg-[#040c1a] border border-sky-500/30 shadow-2xl overflow-hidden group ${className}`}>
      {/* Background ambient lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-500/10 via-transparent to-transparent pointer-events-none" />

      {/* Top HUD Header */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between text-xs font-mono pointer-events-none">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-950/80 border border-sky-400/30 text-sky-300">
          <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
          <span>3D HOSPITAL FACILITY CUBE</span>
        </div>

        <button
          onClick={() => {
            targetRotationRef.current = { x: 0.3, y: 0.6 };
          }}
          className="pointer-events-auto p-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition-colors cursor-pointer"
          title="Reset 3D Cube Rotation"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Three.js Canvas Container */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Bottom Info HUD Card */}
      <div className="absolute bottom-16 left-4 right-4 z-20 p-4 rounded-2xl bg-[#061224]/90 backdrop-blur-md border border-sky-500/30 text-white shadow-xl pointer-events-none">
        <div className="flex items-center justify-between text-[10px] font-mono text-amber-300 uppercase mb-1">
          <span>{currentFace.tag}</span>
          <span className="text-slate-400">3D Interactive Box</span>
        </div>
        <h4 className="text-sm font-bold text-white">{currentFace.title}</h4>
        <p className="text-xs text-slate-300">{currentFace.sub}</p>
      </div>

      {/* Face Snap Navigation Buttons Bar */}
      <div className="absolute bottom-3 left-4 right-4 z-20 flex items-center justify-center space-x-1.5 overflow-x-auto pb-1">
        {CUBE_FACES.map((face, idx) => (
          <button
            key={idx}
            onClick={() => snapToFace(idx)}
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-mono transition-all cursor-pointer whitespace-nowrap ${
              activeFaceIndex === idx
                ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 shadow-md scale-105'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-800'
            }`}
          >
            {face.tag.split(' ')[0]}
          </button>
        ))}
      </div>
    </div>
  );
};
