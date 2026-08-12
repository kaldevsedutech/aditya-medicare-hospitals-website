import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { HOSPITAL_INFO } from '../../data/hospitalData';
import { Building, Globe, Zap, Shield, Eye, MapPin, Activity, Sparkles } from 'lucide-react';
import { HospitalPhotoCube3D } from './HospitalPhotoCube3D';

export const Hero3DGlobe: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeMode, setActiveMode] = useState<'globe' | 'hospital' | 'robotics'>('globe');
  const [isRotating, setIsRotating] = useState<boolean>(true);

  useEffect(() => {
    if (activeMode !== 'globe') return;
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 7.2);

    // Scroll-driven camera orbit target angle
    let scrollYTarget = 0;
    const handleScroll = () => {
      scrollYTarget = window.scrollY || window.pageYOffset;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    // Tilt globe slightly to show India and Asia prominently
    globeGroup.rotation.x = 0.25;
    globeGroup.rotation.y = 4.2; 
    scene.add(globeGroup);

    // -------------------------------------------------------------
    // 1. PROCEDURAL REALISTIC EARTH MAP TEXTURE GENERATION
    // -------------------------------------------------------------
    const createEarthTexture = (): THREE.CanvasTexture => {
      const canvas = document.createElement('canvas');
      canvas.width = 2048;
      canvas.height = 1024;
      const ctx = canvas.getContext('2d')!;

      // Deep ocean gradient with shelf waters
      const oceanGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      oceanGrad.addColorStop(0, '#0a1d38');
      oceanGrad.addColorStop(0.5, '#0e2b52');
      oceanGrad.addColorStop(1, '#07162c');
      ctx.fillStyle = oceanGrad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const mapCoord = (lon: number, lat: number): [number, number] => {
        const x = ((lon + 180) / 360) * canvas.width;
        const y = ((90 - lat) / 180) * canvas.height;
        return [x, y];
      };

      const drawLand = (coords: Array<[number, number]>, fillColor = '#2a4d33', strokeColor = '#3a6645') => {
        if (coords.length === 0) return;
        ctx.beginPath();
        const [startX, startY] = mapCoord(coords[0][0], coords[0][1]);
        ctx.moveTo(startX, startY);
        for (let i = 1; i < coords.length; i++) {
          const [x, y] = mapCoord(coords[i][0], coords[i][1]);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = fillColor;
        ctx.fill();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 2;
        ctx.stroke();
      };

      // North America
      drawLand([
        [-168, 65], [-140, 70], [-125, 50], [-124, 30], [-105, 20], [-90, 16], [-80, 8],
        [-77, 8], [-75, 20], [-80, 25], [-70, 42], [-60, 46], [-64, 60], [-85, 68], [-120, 72]
      ], '#2e4f32', '#3e6a44');

      // South America
      drawLand([
        [-80, 8], [-77, -5], [-70, -18], [-72, -45], [-68, -55], [-53, -33], [-35, -5],
        [-50, 0], [-60, 10], [-75, 10]
      ], '#284d2f', '#3b6a42');

      // Africa
      drawLand([
        [-17, 32], [10, 37], [32, 31], [43, 12], [51, 11], [40, -10], [33, -27], [20, -34],
        [12, -18], [9, 4], [-15, 12]
      ], '#454a2e', '#5e663d');

      // Europe
      drawLand([
        [-10, 36], [0, 42], [15, 45], [30, 45], [40, 60], [30, 70], [10, 60], [-5, 50]
      ], '#315438', '#426f4a');

      // Eurasia / Asia
      drawLand([
        [40, 60], [60, 65], [100, 75], [140, 70], [170, 60], [140, 35], [120, 30],
        [105, 10], [100, 1], [98, 8], [90, 22], [88, 22], [80, 16], [73, 8], [68, 24],
        [60, 25], [50, 30], [35, 30], [30, 45]
      ], '#345237', '#456f49');

      // Indian Peninsula Detailed Highlight
      drawLand([
        [68, 24], [72, 20], [73, 15], [77, 8], [80, 13], [80.4, 16.3], [85, 20], [88, 22], [78, 28]
      ], '#246132', '#388f4b');

      // Australia
      drawLand([
        [113, -22], [130, -12], [142, -11], [153, -28], [138, -35], [115, -34]
      ], '#5c4a2e', '#7c643f');

      // Antarctica
      drawLand([
        [-180, -78], [180, -78], [180, -90], [-180, -90]
      ], '#dceeff', '#eaf5ff');

      // City Lights glowing dots
      const cityLights = [
        [80.4, 16.3], // Guntur
        [78.4, 17.3], // Hyderabad
        [72.8, 19.0], // Mumbai
        [77.2, 28.6], // Delhi
        [88.3, 22.5], // Kolkata
        [103.8, 1.3], // Singapore
        [-0.1, 51.5], // London
        [55.2, 25.2], // Dubai
        [-74.0, 40.7], // NYC
        [139.6, 35.6], // Tokyo
      ];

      cityLights.forEach(([lon, lat], i) => {
        const [cx, cy] = mapCoord(lon, lat);
        ctx.beginPath();
        ctx.arc(cx, cy, i === 0 ? 8 : 4, 0, Math.PI * 2);
        ctx.fillStyle = i === 0 ? '#38bdf8' : '#fef08a';
        ctx.fill();
      });

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      return texture;
    };

    // -------------------------------------------------------------
    // 2. EARTH SPHERE MESH
    // -------------------------------------------------------------
    const earthGeo = new THREE.SphereGeometry(2.2, 64, 64);
    const earthMat = new THREE.MeshStandardMaterial({
      map: createEarthTexture(),
      roughness: 0.6,
      metalness: 0.1,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    globeGroup.add(earthMesh);

    // -------------------------------------------------------------
    // 3. ATMOSPHERIC CLOUD LAYER
    // -------------------------------------------------------------
    const createCloudTexture = (): THREE.CanvasTexture => {
      const canvas = document.createElement('canvas');
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = 'rgba(0,0,0,0)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      for (let i = 0; i < 200; i++) {
        const rx = Math.random() * canvas.width;
        const ry = Math.random() * canvas.height;
        const rw = 20 + Math.random() * 80;
        const rh = 10 + Math.random() * 30;
        ctx.beginPath();
        ctx.ellipse(rx, ry, rw, rh, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      return new THREE.CanvasTexture(canvas);
    };

    const cloudGeo = new THREE.SphereGeometry(2.23, 64, 64);
    const cloudMat = new THREE.MeshStandardMaterial({
      map: createCloudTexture(),
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
    globeGroup.add(cloudMesh);

    // -------------------------------------------------------------
    // 4. ATMOSPHERE FRESHNEL GLOW SHELL
    // -------------------------------------------------------------
    const atmosphereGeo = new THREE.SphereGeometry(2.32, 64, 64);
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.6 - dot(vNormal, vec3(0, 0, 1.0)), 2.5);
          gl_FragColor = vec4(0.2, 0.7, 1.0, 1.0) * intensity;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    globeGroup.add(atmosphereMesh);

    // -------------------------------------------------------------
    // 5. HELPER TO CONVERT LAT/LON TO 3D SPHERE VECTOR
    // -------------------------------------------------------------
    const latLonToVector3 = (lat: number, lon: number, radius: number): THREE.Vector3 => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -(radius * Math.sin(phi) * Math.cos(theta));
      const z = radius * Math.sin(phi) * Math.sin(theta);
      const y = radius * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    // Locations
    const GUNTUR_POS = latLonToVector3(16.3, 80.4, 2.22);
    const LONDON_POS = latLonToVector3(51.5, -0.1, 2.22);
    const DUBAI_POS = latLonToVector3(25.2, 55.2, 2.22);
    const SINGAPORE_POS = latLonToVector3(1.3, 103.8, 2.22);

    // -------------------------------------------------------------
    // 6. GUNTUR HEADQUARTERS GLOWING BEACON
    // -------------------------------------------------------------
    const gunturMarkerGroup = new THREE.Group();

    // Pulse Ring
    const ringGeo = new THREE.RingGeometry(0.12, 0.22, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.copy(GUNTUR_POS);
    ringMesh.lookAt(GUNTUR_POS.clone().multiplyScalar(2));
    gunturMarkerGroup.add(ringMesh);

    // Center Core Sphere
    const beaconGeo = new THREE.SphereGeometry(0.08, 16, 16);
    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    beaconMesh.position.copy(GUNTUR_POS);
    gunturMarkerGroup.add(beaconMesh);

    globeGroup.add(gunturMarkerGroup);

    // -------------------------------------------------------------
    // 7. GLOBAL CONNECTIVITY FLIGHT ARCS (3D Curves)
    // -------------------------------------------------------------
    const createArcCurve = (p1: THREE.Vector3, p2: THREE.Vector3, colorHex: number) => {
      const distance = p1.distanceTo(p2);
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      const midLength = mid.length();
      mid.normalize();
      mid.multiplyScalar(midLength + distance * 0.35); // Arc height lift

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const points = curve.getPoints(50);
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.65,
      });
      const line = new THREE.Line(geometry, material);
      globeGroup.add(line);

      // Moving satellite packet on arc
      const satGeo = new THREE.SphereGeometry(0.04, 8, 8);
      const satMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      globeGroup.add(satMesh);

      return { curve, satMesh };
    };

    const arcData = [
      createArcCurve(GUNTUR_POS, DUBAI_POS, 0x38bdf8),
      createArcCurve(GUNTUR_POS, LONDON_POS, 0x2dd4bf),
      createArcCurve(GUNTUR_POS, SINGAPORE_POS, 0x34d399),
    ];

    // -------------------------------------------------------------
    // 8. LIGHTING
    // -------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.2);
    sunLight.position.set(5, 3, 5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    rimLight.position.set(-5, -3, -5);
    scene.add(rimLight);

    // -------------------------------------------------------------
    // 9. MOUSE DRAG & PARALLAX CONTROLS
    // -------------------------------------------------------------
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let mouseX = 0;
    let mouseY = 0;

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      mouseX = (clientX / width) * 2 - 1;
      mouseY = -(clientY / height) * 2 + 1;

      if (isDragging) {
        const deltaX = clientX - previousMousePosition.x;
        const deltaY = clientY - previousMousePosition.y;

        globeGroup.rotation.y += deltaX * 0.005;
        globeGroup.rotation.x += deltaY * 0.005;

        previousMousePosition = { x: clientX, y: clientY };
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    container.addEventListener('touchstart', onPointerDown, { passive: true });
    container.addEventListener('touchmove', onPointerMove, { passive: true });
    container.addEventListener('touchend', onPointerUp);

    // -------------------------------------------------------------
    // 10. ANIMATION LOOP
    // -------------------------------------------------------------
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Scroll-driven camera orbit rotation (slowly showcases different facets as user scrolls)
      const scrollOrbitOffset = scrollYTarget * 0.0015;
      if (!isDragging) {
        globeGroup.rotation.y = 4.2 + (isRotating ? elapsedTime * 0.08 : 0) + scrollOrbitOffset;
        globeGroup.rotation.x = 0.25 + Math.sin(scrollOrbitOffset * 0.5) * 0.12;
      }

      // Cloud rotation slightly faster
      cloudMesh.rotation.y += 0.0008;

      // Pulse ring beacon
      const pulse = 1 + Math.sin(elapsedTime * 4) * 0.25;
      ringMesh.scale.set(pulse, pulse, pulse);

      // Animate arc satellites
      arcData.forEach(({ curve, satMesh }, idx) => {
        const t = (elapsedTime * 0.25 + idx * 0.33) % 1;
        const pt = curve.getPoint(t);
        satMesh.position.copy(pt);
      });

      // Camera slight movement
      camera.position.x += (mouseX * 0.4 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('touchstart', onPointerDown);
      container.removeEventListener('touchmove', onPointerMove);
      container.removeEventListener('touchend', onPointerUp);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isRotating, activeMode]);

  return (
    <div className="relative w-full h-[480px] md:h-[600px] rounded-3xl overflow-hidden bg-[#040c1a] border border-sky-500/30 shadow-2xl shadow-sky-950/60 group">
      {/* Hospital Building Background Layer for Blended 3D Visual */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img
          src={HOSPITAL_INFO.hospitalImageUrl}
          alt="Aditya Medicare Hospital Facade"
          className="w-full h-full object-cover object-center filter brightness-[0.55] contrast-125 saturate-110 opacity-40 group-hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040c1a] via-[#040c1a]/60 to-[#040c1a]/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-500/15 via-transparent to-transparent" />
      </div>

      {/* Mode 1: Rotating Earth GIF in Glowing Cyan Glass Aura Frame */}
      {activeMode === 'globe' && (
        <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-4">
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-sky-400/80 shadow-[0_0_50px_rgba(0,240,255,0.4)] overflow-hidden bg-black/60 backdrop-blur-xl flex items-center justify-center">
            <img
              src="/resources/gifs/earth rotaitng gif.gif"
              alt="Global Healthcare Standards - Aditya Medicare Hospitals"
              className="w-full h-full object-cover scale-110 filter contrast-125 brightness-110"
            />
            <div className="absolute inset-0 rounded-full border border-sky-300/40 pointer-events-none" />
          </div>
          <img
            src="/resources/gifs/heart beat line gif.gif"
            alt="Realtime Cardiac Telemetry"
            className="w-64 h-12 object-contain mt-4 filter contrast-150 brightness-125"
          />
        </div>
      )}

      {/* Mode 2: Hospital Campus Building Facade 3D Photo Box */}
      {activeMode === 'hospital' && (
        <div className="relative z-10 w-full h-full p-2 flex items-center justify-center animate-fadeIn">
          <HospitalPhotoCube3D className="w-full h-full border-none shadow-none bg-transparent" />
        </div>
      )}

      {/* Mode 3: MISSO 3D Robotic OT & Medical Tech 3D Box */}
      {activeMode === 'robotics' && (
        <div className="relative z-10 w-full h-full p-2 flex items-center justify-center animate-fadeIn">
          <HospitalPhotoCube3D className="w-full h-full border-none shadow-none bg-transparent" />
        </div>
      )}

      {/* Floating Header HUD with View Mode Switcher */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#060e1a]/90 backdrop-blur-md border border-sky-500/30 text-xs font-mono text-sky-300 shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>ADITYA MEDICARE 3D VISUALIZER</span>
        </div>

        {/* View Mode Buttons */}
        <div className="pointer-events-auto flex items-center space-x-1.5 bg-[#060e1a]/90 backdrop-blur-md p-1 rounded-full border border-sky-500/30 text-xs font-semibold">
          <button
            onClick={() => setActiveMode('globe')}
            className={`px-3 py-1 rounded-full transition-all flex items-center space-x-1 cursor-pointer ${
              activeMode === 'globe'
                ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>3D Globe</span>
          </button>
          <button
            onClick={() => setActiveMode('hospital')}
            className={`px-3 py-1 rounded-full transition-all flex items-center space-x-1 cursor-pointer ${
              activeMode === 'hospital'
                ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Building className="w-3.5 h-3.5" />
            <span>Hospital</span>
          </button>
          <button
            onClick={() => setActiveMode('robotics')}
            className={`px-3 py-1 rounded-full transition-all flex items-center space-x-1 cursor-pointer ${
              activeMode === 'robotics'
                ? 'bg-gradient-to-r from-sky-500 to-teal-500 text-slate-950 font-bold shadow-md'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Robotic OT</span>
          </button>
        </div>
      </div>

      {/* Bottom Floating Hotspot Info Card */}
      <div className="absolute bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-xs z-20 p-4 rounded-2xl bg-[#060e1a]/95 backdrop-blur-xl border border-sky-500/30 text-white shadow-xl pointer-events-auto transition-all">
        <div className="flex items-center space-x-2 text-xs font-semibold text-sky-400 mb-1">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span>HQ & ROBOTIC SURGICAL CENTER</span>
        </div>
        <h4 className="text-sm font-bold text-slate-100">{HOSPITAL_INFO.name}, Guntur</h4>
        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
          Level-III Trauma Hub • MISSO 3D Robotic Joint Replacement • 3.0T Siemens MRI & 24/7 Cath Lab.
        </p>
        <div className="mt-3 flex items-center justify-between text-[11px] text-sky-300 font-mono border-t border-slate-800 pt-2">
          <span>LAT: 16.3067° N</span>
          <span>LON: 80.4365° E</span>
        </div>
      </div>

      {/* Floating Interactive Controls Hint */}
      {activeMode === 'globe' && (
        <div className="absolute bottom-4 right-4 z-20 hidden md:block text-right pointer-events-none">
          <span className="text-[11px] font-mono text-slate-300 bg-[#060e1a]/85 px-3 py-1 rounded-full border border-slate-700/60 shadow-md">
            🌍 Drag to rotate 3D Earth Globe
          </span>
        </div>
      )}
    </div>
  );
};
