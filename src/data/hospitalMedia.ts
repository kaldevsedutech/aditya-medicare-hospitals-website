export interface HospitalMediaItem {
  id: string;
  title: string;
  category: 'Facility' | 'Equipment' | 'Surgical OT' | 'Diagnostics' | 'Critical Care';
  description: string;
  imageUrl: string;
  specs?: string[];
  departmentId?: string;
}

export interface HospitalLogoMedia {
  name: string;
  type: 'Accreditation' | 'Certification' | 'Brand';
  imageUrl: string;
  description: string;
}

export const HOSPITAL_FACILITY_MEDIA: HospitalMediaItem[] = [
  {
    id: 'media-misso-robot',
    title: 'MISSO 3D Surgical Robotic Arm System',
    category: 'Surgical OT',
    description: 'Sub-millimeter optical tracking and robotic joint alignment console for total knee and hip arthroplasty.',
    imageUrl: '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg',
    specs: [
      'Sub-0.5mm Bone Resection Accuracy',
      'Real-Time 3D Kinematic Motion Feedback',
      'Minimally Invasive Tissue Sparing Protocol',
      'Patient-Specific Implantation Alignment'
    ],
    departmentId: 'orthopedics'
  },
  {
    id: 'media-mri-3t',
    title: '128-Slice High-Resolution CT & 3T MRI Suite',
    category: 'Diagnostics',
    description: 'Ultra-fast 3D volumetric CT scan and ultra-high field magnetic resonance imaging for neuro, cardiac and body diagnostics.',
    imageUrl: '/resources/hospital_logos_and_media/128_Slice_CT_Scan.png',
    specs: [
      '128-Slice Cardiac Angiography CT',
      'Sub-Millimeter Brain & Spine Neuro Cartography',
      'Low Dose Radiation Scanning',
      'Rapid 3D Volumetric Reconstruction'
    ],
    departmentId: 'neurology'
  },
  {
    id: 'media-cath-lab',
    title: '24/7 Primary Angioplasty Cath Lab Console',
    category: 'Surgical OT',
    description: 'Flat-panel digital interventional catheterization laboratory for emergency primary PCI angioplasty and stenting.',
    imageUrl: '/resources/hospital_logos_and_media/Flat_Panel_Cath_Lab.png',
    specs: [
      'Low-Dose Ultra-HD Fluoroscopy C-Arm',
      'Integrated Intravascular Ultrasound (IVUS)',
      'Rotablation Coronary Calcium Debulking',
      '24/7 Door-to-Balloon Sub-30 Minute Readiness'
    ],
    departmentId: 'cardiology'
  },
  {
    id: 'media-icu-bay',
    title: '100-Bed Level-III Emergency ICU Complex',
    category: 'Critical Care',
    description: 'Centralized multi-parameter telemetry ICU with dedicated isolation bays and advanced invasive ventilation.',
    imageUrl: '/resources/hospital_logos_and_media/100_Bed_Intensive_Care_Unit_ICU.png',
    specs: [
      'Centralized 24/7 Telemetry Workstation',
      'Servo-i Invasive & Non-Invasive Ventilators',
      'Continuous Bedside Renal Dialysis (CRRT)',
      'Negative Pressure Infection Control Isolation'
    ],
    departmentId: 'critical_care'
  },
  {
    id: 'media-main-campus',
    title: 'Aditya Medicare Main Hospital Building Guntur',
    category: 'Facility',
    description: 'State-of-the-art multi-specialty tertiary care hospital campus equipped with emergency trauma bay.',
    imageUrl: '/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Building.jpg',
    specs: [
      'NABH & ISO 9001 Accredited Campus',
      '24/7 Emergency & ALS Ambulance Dispatch',
      'Multi-Level Inpatient & Deluxe Suite Wings',
      'Unit 1 Gunturvari Thota & Unit 2 Highway Campus'
    ]
  },
  {
    id: 'media-endoscopy',
    title: 'SpyGlass ERCP & Gastro Endoscopy OT',
    category: 'Diagnostics',
    description: 'Advanced gastroenterology endoscopy and ERCP suite for non-surgical gallstone extraction and GI care.',
    imageUrl: '/resources/hospital_logos_and_media/Endoscopy_Colonoscopy_Suite.png',
    specs: [
      'High-Definition Narrow Band Imaging (NBI)',
      'SpyGlass Direct Visualization Cholangioscopy',
      'Endoscopic Ultrasound (EUS) Fine Needle Aspiration',
      'Painless Short-Sedation Endoscopy Procedures'
    ],
    departmentId: 'gastroenterology'
  },
  {
    id: 'media-modular-ot',
    title: '8 Modular Operation Theatres',
    category: 'Surgical OT',
    description: 'HEPA filtered laminar airflow modular operation theatres for infection-free robotic and cardiac surgeries.',
    imageUrl: '/resources/hospital_logos_and_media/Modular_Operation_Theatre.png',
    specs: [
      'Class 100 HEPA Air Filtration',
      'Anti-Bacterial Stainless Steel Walls',
      'Advanced Anesthesia Consoles',
      '24/7 Surgical Readiness'
    ],
    departmentId: 'orthopedics'
  },
  {
    id: 'media-doctor-seminar',
    title: 'Clinical Excellence & Medical Faculty Seminar',
    category: 'Facility',
    description: 'Regular clinical grand rounds and multi-disciplinary tumor board reviews by senior consultants.',
    imageUrl: '/resources/hospital_logos_and_media/Expert_Doctor_Medical_Seminar.jpg',
    specs: [
      '36+ Senior Super-Specialty Consultants',
      'Multi-Disciplinary Clinical Board',
      'Evidence-Based Patient Treatment Protocols',
      'Continuous Medical Education Center'
    ]
  }
];

export const HOSPITAL_LOGOS_MEDIA: HospitalLogoMedia[] = [
  {
    name: 'Official Hospital Brand Logo',
    type: 'Brand',
    imageUrl: '/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Logo.png',
    description: 'Official seal of Aditya Medicare Hospitals, Guntur.'
  },
  {
    name: 'NABH Accreditation Seal',
    type: 'Accreditation',
    imageUrl: '/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Logo.png',
    description: 'Highest national standard for hospital quality, patient safety, and clinical audit excellence.'
  },
  {
    name: 'MISSO Robotic Excellence Center',
    type: 'Brand',
    imageUrl: '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg',
    description: 'Official center of excellence for robotic joint replacement in Andhra Pradesh.'
  }
];
