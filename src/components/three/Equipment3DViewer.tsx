import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as THREE from 'three';
import { Layers, RotateCcw, Zap, CheckCircle2, ShieldCheck, ZoomIn, ZoomOut, Sparkles, Activity, Crosshair, Eye } from 'lucide-react';

export interface TechModel3D {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  modelType: 'robotic_arm' | 'mri' | 'ct_scanner' | 'heart' | 'brain' | 'lungs' | 'dna' | 'instruments';
  hotspots: { name: string; pos: [number, number, number]; desc: string }[];
  keySpecs: string[];
  patientBenefits: string[];
}

const TECH_MODELS: TechModel3D[] = [
  {
    id: 'misso-robotics',
    name: 'MISSO Robotic Surgery System',
    category: 'Robotic Surgery',
    tagline: 'Sub-Millimeter Anatomical Alignment for Joint Replacements',
    description: 'The MISSO Surgical Robot provides real-time 3D optical tracking during knee and hip replacement operations. It ensures sub-millimeter cut accuracy, minimal bone resection, and 24-hour post-op walkability.',
    modelType: 'robotic_arm',
    hotspots: [
      { name: 'Optical Tracking Sensor', pos: [0, 1.8, 0], desc: '1000Hz Infrared Motion Tracker' },
      { name: 'Articulated Robotic Arm', pos: [0.6, 0.8, 0.2], desc: '6-DOF Sub-millimeter Haptic Arm' },
      { name: 'Laser End-Effector', pos: [0, -0.2, 0.6], desc: 'Precision Cut Alignment Head' },
    ],
    keySpecs: [
      'Sub-millimeter osteotomy precision (< 0.5mm tolerance)',
      'Patient-specific 3D CT-free anatomical dynamic modeling',
      'Active optical motion sensor tracking at 1000 Hz',
      'Soft tissue tension balancing feedback',
    ],
    patientBenefits: [
      'Walk independently within 24 hours post-surgery',
      'Preserves maximum natural bone and ligament structure',
      'Significantly reduced post-operative pain and scarring',
    ],
  },
  {
    id: 'siemens-3t-mri',
    name: '3.0 Tesla Siemens MRI Machine',
    category: 'Diagnostic Radiology',
    tagline: 'Ultra-High Magnetic Field Diagnostic Imaging Suite',
    description: 'State-of-the-art 3.0T MRI providing twice the magnetic field strength of standard 1.5T scanners. Delivers ultra-sharp neuro, musculoskeletal, and cardiac imaging with Quiet-Suite acoustic noise reduction.',
    modelType: 'mri',
    hotspots: [
      { name: 'Superconducting Magnet', pos: [0, 1.2, 0], desc: '3.0 Tesla High-Field Core' },
      { name: 'Ultra-Wide 70cm Bore', pos: [0, 0, 0], desc: 'Claustrophobia-Free Design' },
      { name: 'Motorized Patient Bed', pos: [0, -0.8, 0.8], desc: 'Precision Positioning Couch' },
    ],
    keySpecs: [
      '3.0 Tesla High-Field Superconducting Magnet',
      'Ultra-HD 70cm wide bore for claustrophobia reduction',
      'Quiet-Suite 70% acoustic noise reduction',
    ],
    patientBenefits: [
      'Detects micro-lesions and early strokes within minutes',
      'Comfortable wide-bore design suitable for claustrophobic patients',
      'Zero ionizing radiation exposure',
    ],
  },
  {
    id: 'ct-scanner',
    name: '128-Slice Cardiac CT Scanner',
    category: 'Emergency Diagnostic',
    tagline: '0.28-Second Full Heart Cardiac Scan Capability',
    description: 'Ultra-fast multidetector CT scanner capable of imaging the entire human heart in a single heartbeat, providing instant emergency trauma and stroke diagnostic evaluations.',
    modelType: 'ct_scanner',
    hotspots: [
      { name: '128-Slice Gantry', pos: [0, 1.0, 0], desc: '0.28s High-Speed Rotation' },
      { name: 'ASiR Low-Dose X-Ray', pos: [0.8, 0, 0], desc: '60% Radiation Reduction' },
      { name: 'Trauma Couch Unit', pos: [0, -0.7, 0.5], desc: 'Instant Emergency Bed' },
    ],
    keySpecs: [
      '128 anatomical slices per gantry rotation',
      '0.28-second rotation speed for motion-free cardiac imaging',
      'ASiR low-dose radiation iterative reconstruction',
    ],
    patientBenefits: [
      'Instant emergency trauma and internal organ triage',
      'Clear imaging even in uncooperative or pediatric patients',
    ],
  },
  {
    id: '3d-heart',
    name: '3D Cardiac Heart & Vascular Model',
    category: 'Cardiac Sciences',
    tagline: 'Interactive 3D Anatomical Heart with Coronary Vessels',
    description: '3D anatomical visualization of cardiac chambers, valves, and coronary arteries used for pre-surgical angioplasty and stenting planning.',
    modelType: 'heart',
    hotspots: [
      { name: 'Coronary Arteries', pos: [0.3, 0.4, 0.4], desc: 'Primary Angioplasty Stent Site' },
      { name: 'Left Ventricle', pos: [-0.3, -0.2, 0.3], desc: 'Pumping Chamber Telemetry' },
      { name: 'Aortic Arch', pos: [0, 1.2, 0], desc: 'High-Pressure Oxygenated Flow' },
    ],
    keySpecs: [
      'Simulated 72 BPM rhythmic cardiac contraction',
      '4K Coronary Vessel Micro-mapping',
      'Flow simulation for stent placement',
    ],
    patientBenefits: [
      'Helps patients visualize their cardiac procedure',
      'Increases surgical stent placement accuracy',
    ],
  },
  {
    id: '3d-brain',
    name: '3D Brain & Neural Neural Pathways',
    category: 'Neurosciences',
    tagline: 'Real-Time Neural Mapping & Cerebral Cortical Model',
    description: '3D interactive model showing brain lobes, cerebellum, and neural pathways utilized in acute stroke thrombolysis and neuro-navigation surgery.',
    modelType: 'brain',
    hotspots: [
      { name: 'Cerebral Cortex', pos: [0, 0.8, 0.3], desc: 'Cognitive & Sensory Center' },
      { name: 'Cerebellum', pos: [0, -0.6, -0.5], desc: 'Motor Coordination Zone' },
      { name: 'Brainstem & Spine', pos: [0, -1.1, 0], desc: 'Autonomic Signal Axis' },
    ],
    keySpecs: [
      'Diffusion Tensor Imaging (DTI) Fiber Tractography',
      'Real-time stroke thrombolysis mapping',
      '3D Neuro-navigation guidance',
    ],
    patientBenefits: [
      'Precision brain tumor localization with millimeter safety margins',
    ],
  },
  {
    id: '3d-lungs',
    name: '3D Respiratory Lungs & Bronchial Tree',
    category: 'Pulmonology',
    tagline: 'Anatomical Airway & Alveolar Breathing Simulator',
    description: '3D lungs model illustrating bronchial branching and respiratory expansion for sleep apnea studies and interventional bronchoscopy.',
    modelType: 'lungs',
    hotspots: [
      { name: 'Trachea & Airways', pos: [0, 1.0, 0], desc: 'Bronchoscopy Entry Path' },
      { name: 'Right Lung Lobes', pos: [-0.6, 0.1, 0.1], desc: '3-Lobe Vascular Exchange' },
      { name: 'Left Lung Lobes', pos: [0.6, 0.1, 0.1], desc: '2-Lobe Cardiac Notch' },
    ],
    keySpecs: [
      'Simulated respiratory breathing cycle',
      'Fiberoptic bronchoscopy virtual preview',
    ],
    patientBenefits: [
      'Enhanced diagnostic accuracy for asthma & COPD patients',
    ],
  },
  {
    id: '3d-dna',
    name: '3D Genetic DNA Double Helix',
    category: 'Molecular Medicine',
    tagline: 'Interactive 3D Genomic Strand with Glowing Base Pairs',
    description: '3D double helix model symbolizing molecular diagnostics and personalized precision oncology treatments.',
    modelType: 'dna',
    hotspots: [
      { name: 'Nucleotide Base Pair', pos: [0, 0.5, 0.4], desc: 'Adenine-Thymine Hydrogen Bond' },
      { name: 'Sugar-Phosphate Backbone', pos: [0.5, -0.3, 0.2], desc: 'Structural Helix Framework' },
      { name: 'Major Groove', pos: [-0.4, 1.1, -0.2], desc: 'Targeting Site for Targeted Therapy' },
    ],
    keySpecs: [
      'Double helix 360° helical twist simulation',
      'Glowing hydrogen bond base pairs',
    ],
    patientBenefits: [
      'Enables targeted cancer gene therapies',
    ],
  },
  {
    id: '3d-instruments',
    name: '3D Modular Surgical Instruments',
    category: 'Surgical Suites',
    tagline: 'Robotic & Laparoscopic Endoscopic Micro-Tools',
    description: 'High-precision surgical instruments used in minimally invasive laparoscopy, RIRS laser urology, and robotic surgeries.',
    modelType: 'instruments',
    hotspots: [
      { name: 'Harmonic Energy Scalpel', pos: [0, 0.8, 0.2], desc: 'Bloodless Ultrasonic Cutting' },
      { name: 'Micro-Grasper Jaw', pos: [0.4, -0.2, 0.4], desc: 'Endoscopic Tissue Manipulator' },
      { name: 'Laser Fiber Optic', pos: [-0.4, -0.5, -0.1], desc: 'Holmium Stone Fragmentation' },
    ],
    keySpecs: [
      '4K Laparoscopic HD scope interface',
      'Ultrasonic vessel sealing technology',
    ],
    patientBenefits: [
      'Minimal post-op pain, zero large scars, fast 24h discharge',
    ],
  },
];

export const Equipment3DViewer: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [selectedTechId, setSelectedTechId] = useState<string>('misso-robotics');
  const [isExploded, setIsExploded] = useState<boolean>(false);
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(6); // camera Z position
  const [activeHotspotIndex, setActiveHotspotIndex] = useState<number | null>(0);

  const selectedTech = TECH_MODELS.find((t) => t.id === selectedTechId) || TECH_MODELS[0];

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.8, zoomLevel);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Subtle 3D Grid Floor
    const gridHelper = new THREE.GridHelper(12, 24, 0x38bdf8, 0x1e293b);
    gridHelper.position.y = -1.8;
    scene.add(gridHelper);

    // Laser Scan Beam Line Mesh
    const scanPlaneGeo = new THREE.PlaneGeometry(7, 0.04);
    const scanPlaneMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const scanBeam = new THREE.Mesh(scanPlaneGeo, scanPlaneMat);
    scanBeam.rotation.x = Math.PI / 2;
    scene.add(scanBeam);

    // Materials
    const metallicMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.2,
      metalness: 0.8,
      emissive: 0x03122b,
    });

    const skyGlowMat = new THREE.MeshPhongMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      shininess: 100,
    });

    const emeraldGlowMat = new THREE.MeshPhongMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      shininess: 90,
    });

    const roseGlowMat = new THREE.MeshPhongMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      shininess: 100,
    });

    const partsGroup = new THREE.Group();
    rootGroup.add(partsGroup);

    // Build 3D Mesh based on selected technology modelType
    const type = selectedTech.modelType;

    if (type === 'robotic_arm') {
      // 1. MISSO Robotic Arm Assembly
      const baseGeo = new THREE.CylinderGeometry(1.2, 1.4, 0.5, 32);
      const baseMesh = new THREE.Mesh(baseGeo, metallicMat);
      baseMesh.position.y = -1.3;
      partsGroup.add(baseMesh);

      const columnGeo = new THREE.CylinderGeometry(0.5, 0.5, 1.8, 24);
      const columnMesh = new THREE.Mesh(columnGeo, metallicMat);
      columnMesh.position.y = -0.2;
      partsGroup.add(columnMesh);

      const jointRingGeo = new THREE.TorusGeometry(0.55, 0.06, 16, 32);
      const jointRing = new THREE.Mesh(jointRingGeo, skyGlowMat);
      jointRing.rotation.x = Math.PI / 2;
      jointRing.position.y = 0.5;
      partsGroup.add(jointRing);

      const arm1Geo = new THREE.BoxGeometry(0.3, 1.2, 0.3);
      const arm1Mesh = new THREE.Mesh(arm1Geo, metallicMat);
      arm1Mesh.position.set(0, 1.1, 0.3);
      arm1Mesh.rotation.x = -0.3;
      partsGroup.add(arm1Mesh);

      const toolGeo = new THREE.ConeGeometry(0.25, 0.9, 16);
      const toolMesh = new THREE.Mesh(toolGeo, emeraldGlowMat);
      toolMesh.position.set(0, 1.7, 0.6);
      toolMesh.rotation.x = Math.PI / 4;
      partsGroup.add(toolMesh);
    } else if (type === 'mri') {
      // 2. Siemens 3.0T MRI Tunnel
      const tunnelOuterGeo = new THREE.CylinderGeometry(1.8, 1.8, 2.8, 32, 1, true);
      const tunnelOuter = new THREE.Mesh(tunnelOuterGeo, metallicMat);
      tunnelOuter.rotation.z = Math.PI / 2;
      partsGroup.add(tunnelOuter);

      const tunnelInnerGeo = new THREE.CylinderGeometry(1.2, 1.2, 2.85, 32, 1, true);
      const tunnelInnerMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.1 });
      const tunnelInner = new THREE.Mesh(tunnelInnerGeo, tunnelInnerMat);
      tunnelInner.rotation.z = Math.PI / 2;
      partsGroup.add(tunnelInner);

      const ledRingGeo = new THREE.TorusGeometry(1.22, 0.05, 16, 40);
      const ledRing = new THREE.Mesh(ledRingGeo, skyGlowMat);
      ledRing.position.x = 1.4;
      partsGroup.add(ledRing);

      const bedGeo = new THREE.BoxGeometry(3.2, 0.15, 0.8);
      const bedMesh = new THREE.Mesh(bedGeo, metallicMat);
      bedMesh.position.set(0, -0.6, 0);
      partsGroup.add(bedMesh);
    } else if (type === 'ct_scanner') {
      // 3. CT Scanner Ring
      const ringGantryGeo = new THREE.TorusGeometry(1.6, 0.45, 16, 40);
      const ringGantry = new THREE.Mesh(ringGantryGeo, metallicMat);
      partsGroup.add(ringGantry);

      const ringInnerGlowGeo = new THREE.TorusGeometry(1.2, 0.04, 16, 40);
      const ringInnerGlow = new THREE.Mesh(ringInnerGlowGeo, skyGlowMat);
      partsGroup.add(ringInnerGlow);

      const couchGeo = new THREE.BoxGeometry(2.8, 0.12, 0.7);
      const couchMesh = new THREE.Mesh(couchGeo, metallicMat);
      couchMesh.position.set(0, -0.8, 0.4);
      partsGroup.add(couchMesh);
    } else if (type === 'heart') {
      // 4. 3D Heart Model
      const mainHeartGeo = new THREE.DodecahedronGeometry(1.1, 2);
      const heartMesh = new THREE.Mesh(mainHeartGeo, roseGlowMat);
      partsGroup.add(heartMesh);

      const vessel1Geo = new THREE.TorusGeometry(0.5, 0.1, 16, 32);
      const vessel1 = new THREE.Mesh(vessel1Geo, skyGlowMat);
      vessel1.position.set(0, 0.8, 0);
      vessel1.rotation.x = Math.PI / 3;
      partsGroup.add(vessel1);
    } else if (type === 'brain') {
      // 5. 3D Brain Model
      const leftHemisphereGeo = new THREE.IcosahedronGeometry(1.0, 3);
      const brainMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3, wireframe: false });
      const leftMesh = new THREE.Mesh(leftHemisphereGeo, brainMat);
      leftMesh.position.set(-0.35, 0.2, 0);
      leftMesh.scale.set(0.9, 1.1, 1.2);
      partsGroup.add(leftMesh);

      const rightMesh = new THREE.Mesh(leftHemisphereGeo, brainMat);
      rightMesh.position.set(0.35, 0.2, 0);
      rightMesh.scale.set(0.9, 1.1, 1.2);
      partsGroup.add(rightMesh);

      const stemGeo = new THREE.CylinderGeometry(0.2, 0.15, 1.2, 16);
      const stemMesh = new THREE.Mesh(stemGeo, metallicMat);
      stemMesh.position.set(0, -0.8, -0.3);
      partsGroup.add(stemMesh);
    } else if (type === 'lungs') {
      // 6. 3D Lungs
      const lungGeo = new THREE.CapsuleGeometry(0.65, 1.2, 16, 32);
      const lungMat = new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.4 });
      
      const leftLung = new THREE.Mesh(lungGeo, lungMat);
      leftLung.position.set(-0.7, 0, 0);
      leftLung.rotation.z = -0.15;
      partsGroup.add(leftLung);

      const rightLung = new THREE.Mesh(lungGeo, lungMat);
      rightLung.position.set(0.7, 0, 0);
      rightLung.rotation.z = 0.15;
      partsGroup.add(rightLung);

      const tracheaGeo = new THREE.CylinderGeometry(0.18, 0.18, 1.4, 16);
      const tracheaMesh = new THREE.Mesh(tracheaGeo, skyGlowMat);
      tracheaMesh.position.set(0, 1.0, 0);
      partsGroup.add(tracheaMesh);
    } else if (type === 'dna') {
      // 7. 3D DNA Double Helix
      const strandCount = 14;
      for (let i = 0; i < strandCount; i++) {
        const y = (i - strandCount / 2) * 0.25;
        const angle = i * 0.45;

        const p1X = Math.sin(angle) * 0.8;
        const p1Z = Math.cos(angle) * 0.8;
        const p2X = -p1X;
        const p2Z = -p1Z;

        // Base pair bar
        const r = Math.sqrt((p1X - p2X) ** 2 + (p1Z - p2Z) ** 2);
        const barGeo = new THREE.CylinderGeometry(0.04, 0.04, r, 8);
        const barMesh = new THREE.Mesh(barGeo, i % 2 === 0 ? skyGlowMat : emeraldGlowMat);
        barMesh.position.set(0, y, 0);
        barMesh.rotation.z = Math.PI / 2;
        barMesh.rotation.y = -angle;
        partsGroup.add(barMesh);

        // Nodes
        const nodeGeo = new THREE.SphereGeometry(0.1, 16, 16);
        const n1 = new THREE.Mesh(nodeGeo, skyGlowMat);
        n1.position.set(p1X, y, p1Z);
        partsGroup.add(n1);

        const n2 = new THREE.Mesh(nodeGeo, emeraldGlowMat);
        n2.position.set(p2X, y, p2Z);
        partsGroup.add(n2);
      }
    } else {
      // 8. Surgical Instruments
      const handleGeo = new THREE.CylinderGeometry(0.12, 0.12, 2.2, 16);
      const inst1 = new THREE.Mesh(handleGeo, metallicMat);
      inst1.position.set(-0.6, 0, 0);
      inst1.rotation.z = 0.3;
      partsGroup.add(inst1);

      const inst2 = new THREE.Mesh(handleGeo, metallicMat);
      inst2.position.set(0.6, 0, 0);
      inst2.rotation.z = -0.3;
      partsGroup.add(inst2);

      const tipGeo = new THREE.ConeGeometry(0.15, 0.6, 16);
      const tipMesh = new THREE.Mesh(tipGeo, skyGlowMat);
      tipMesh.position.set(0, 1.2, 0);
      partsGroup.add(tipMesh);
    }

    // Add Interactive Hotspot Mesh Nodes
    const hotspotMeshes: THREE.Mesh[] = [];
    selectedTech.hotspots.forEach((hs, idx) => {
      const hsGeo = new THREE.SphereGeometry(0.12, 16, 16);
      const hsMat = new THREE.MeshPhongMaterial({
        color: idx === activeHotspotIndex ? 0x10b981 : 0x38bdf8,
        emissive: idx === activeHotspotIndex ? 0x059669 : 0x0284c7,
        shininess: 100,
      });
      const hsMesh = new THREE.Mesh(hsGeo, hsMat);
      hsMesh.position.set(...hs.pos);
      partsGroup.add(hsMesh);
      hotspotMeshes.push(hsMesh);
    });

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambientLight);

    const spotLight1 = new THREE.SpotLight(0x38bdf8, 3.0);
    spotLight1.position.set(6, 9, 6);
    scene.add(spotLight1);

    const spotLight2 = new THREE.SpotLight(0x10b981, 2.2);
    spotLight2.position.set(-6, 5, -3);
    scene.add(spotLight2);

    // Mouse Drag & Touch Controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - previousMousePosition.x;
      const deltaY = clientY - previousMousePosition.y;

      rootGroup.rotation.y += deltaX * 0.008;
      rootGroup.rotation.x += deltaY * 0.008;

      previousMousePosition = { x: clientX, y: clientY };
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

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Slow Idle Equipment Rotation
      if (isAutoRotate && !isDragging) {
        rootGroup.rotation.y += 0.006;
      }

      // Heart pulsing if heart model
      if (type === 'heart') {
        const pulse = 1 + Math.sin(elapsedTime * 6) * 0.05;
        partsGroup.scale.set(pulse, pulse, pulse);
      }

      // Scanner laser vertical beam movement
      scanBeam.position.y = Math.sin(elapsedTime * 2) * 1.3;

      // Exploded View Effect
      const targetOffset = isExploded ? 0.65 : 0;
      partsGroup.children.forEach((child, index) => {
        child.position.z += (index * 0.1 * targetOffset - child.position.z) * 0.05;
      });

      // Update camera smooth zoom
      camera.position.z += (zoomLevel - camera.position.z) * 0.1;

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
  }, [selectedTechId, isExploded, isAutoRotate, zoomLevel, activeHotspotIndex]);

  return (
    <div className="w-full bg-gradient-to-br from-[#061224] via-[#08182f] to-[#040e1d] rounded-3xl p-6 md:p-8 border border-sky-500/30 shadow-2xl relative overflow-hidden space-y-6">
      {/* Top Header & Model Selectors */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div>
          <div className="inline-flex items-center space-x-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>MAIN 3D MEDICAL SHOWCASE & ANATOMY SUITE</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-black text-white mt-1">
            3D High-Precision Technology & Anatomy Visualizer
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Select a 3D medical system or organ model below to inspect features, hotspots, and specs in 360° space.
          </p>
        </div>

        {/* 3D Model Quick Switchers */}
        <div className="flex flex-wrap items-center gap-1.5 max-w-xl">
          {TECH_MODELS.map((tech) => {
            const isSelected = selectedTechId === tech.id;
            return (
              <button
                key={tech.id}
                onClick={() => {
                  setSelectedTechId(tech.id);
                  setActiveHotspotIndex(0);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer border flex items-center space-x-1 ${
                  isSelected
                    ? 'bg-gradient-to-r from-sky-400 to-teal-400 text-slate-950 border-sky-300 shadow-lg shadow-sky-500/30 scale-105'
                    : 'bg-[#040c19] text-slate-300 hover:text-white border-slate-800'
                }`}
              >
                <span>{tech.name.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* High-Definition Medical Equipment & Anatomy Visualizer Viewport */}
        <div className="lg:col-span-7 relative h-[400px] sm:h-[460px] rounded-3xl bg-gradient-to-b from-[#030914] via-[#061427] to-[#020712] border-2 border-sky-400/50 overflow-hidden shadow-[0_0_50px_rgba(0,240,255,0.25)] group flex flex-col justify-between p-4">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <img
              src={
                selectedTech.id === 'misso-robotics'
                  ? '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg'
                  : selectedTech.id === 'siemens-3t-mri' || selectedTech.id === 'ct-scanner'
                  ? '/resources/hospital_logos_and_media/128_Slice_CT_Scan.png'
                  : selectedTech.id === '3d-heart'
                  ? '/resources/hospital_logos_and_media/Flat_Panel_Cath_Lab.png'
                  : selectedTech.id === '3d-lungs'
                  ? '/resources/hospital_logos_and_media/Endoscopy_Colonoscopy_Suite.png'
                  : selectedTech.id === '3d-instruments'
                  ? '/resources/hospital_logos_and_media/Modular_Operation_Theatre.png'
                  : '/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Building.jpg'
              }
              alt={selectedTech.name}
              className="w-full h-full object-cover filter contrast-125 brightness-110 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030914] via-transparent to-[#030914]/80" />
          </div>

          {/* Top Canvas Bar Overlay */}
          <div className="relative z-20 flex items-center justify-between pointer-events-none">
            <span className="text-[11px] font-mono text-sky-300 bg-slate-950/85 px-3 py-1 rounded-full border border-sky-500/40 backdrop-blur-md flex items-center space-x-1.5 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>HIGH-PRECISION 3D HD IMAGING</span>
            </span>

            <div className="flex items-center space-x-2 pointer-events-auto">
              <span className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400 text-sky-300 text-xs font-bold backdrop-blur-md">
                NABH ACCREDITED
              </span>
            </div>
          </div>

          {/* Bottom Live ECG Cardiac Telemetry & Controls Overlay */}
          <div className="relative z-20 flex items-end justify-between pointer-events-none">
            <div className="pointer-events-auto space-y-1">
              <img
                src="/resources/gifs/heart beat line gif.gif"
                alt="ECG Telemetry Line"
                className="w-48 h-8 object-contain filter contrast-150 brightness-125"
              />
              <span className="text-[10px] font-mono text-emerald-400 bg-slate-950/90 px-3 py-1 rounded-full border border-emerald-500/40 backdrop-blur-md block">
                ❤️ ECG TELEMETRY: ACTIVE (78 BPM)
              </span>
            </div>

            <span className="text-[10px] font-mono text-slate-300 bg-slate-950/85 px-3 py-1 rounded-full border border-slate-800 backdrop-blur-md hidden sm:inline-block">
              🔍 Click any hotspot below to inspect specifications
            </span>
          </div>

          {/* Hotspot Floating Cards Overlay */}
          <div className="absolute top-16 left-4 right-4 flex flex-wrap gap-2 pointer-events-auto z-10">
            {selectedTech.hotspots.map((hs, idx) => {
              const isActive = activeHotspotIndex === idx;
              return (
                <button
                  key={idx}
                  onClick={() => setActiveHotspotIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all cursor-pointer backdrop-blur-md flex items-center space-x-1.5 border ${
                    isActive
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-lg'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <Crosshair className="w-3 h-3 text-emerald-400" />
                  <span>{hs.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Technology Info Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTech.id}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-5 space-y-5 text-slate-200"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-bold">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>{selectedTech.category}</span>
            </div>

            <h4 className="text-2xl sm:text-3xl font-extrabold text-white">{selectedTech.name}</h4>
            <p className="text-sky-300 text-xs sm:text-sm font-semibold leading-relaxed">{selectedTech.tagline}</p>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{selectedTech.description}</p>

            {/* Active Hotspot Spotlight Card */}
            {activeHotspotIndex !== null && selectedTech.hotspots[activeHotspotIndex] && (
              <div className="p-4 rounded-2xl bg-[#030914] border border-emerald-500/40 space-y-1 shadow-lg">
                <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400">
                  <Crosshair className="w-3.5 h-3.5 animate-spin" />
                  <span>3D Hotspot Feature: {selectedTech.hotspots[activeHotspotIndex].name}</span>
                </div>
                <p className="text-xs text-slate-300">{selectedTech.hotspots[activeHotspotIndex].desc}</p>
              </div>
            )}

            {/* Technical Specifications Checklist */}
            <div className="space-y-2 pt-1">
              <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Clinical Specifications:
              </h5>
              <ul className="space-y-1.5">
                {selectedTech.keySpecs.map((spec, index) => (
                  <li key={index} className="flex items-start text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mr-2 shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">NABH Accredited Standard:</span>
              <span className="text-emerald-400 font-mono font-bold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Sub-Millimeter Certified</span>
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
