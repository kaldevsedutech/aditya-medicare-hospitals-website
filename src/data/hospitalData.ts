import { Doctor, Department, MedicalTechnology, HealthBlog, PatientJourneyStep, Testimonial } from '../types';

export const HOSPITAL_INFO = {
  name: 'Aditya Medicare Hospitals',
  tagline: 'Advanced Multi-Speciality Tertiary Healthcare with Compassion & Excellence',
  shortName: 'Aditya Medicare',
  city: 'Guntur, Andhra Pradesh',
  address: '3rd Line, Gunturvari Thota, Kothapeta, Kovelamudivari St, Suryaraopeta, Guntur, AP - 522 001 / 522 002',
  highwayAddress: '19-15-95/1, National Highway - 16, Near Budampadu Highway Junction, Guntur, AP - 522 003',
  landmarks: 'Beside National Highway 16, Near Budampadu Junction / Suryaraopeta Main Campus',
  mapsUrl: 'https://maps.google.com/?q=Aditya+Medicare+Hospitals+Guntur',
  emergencyPhone: '0863-294-4444',
  emergencyPhone2: '0863-294-4445',
  receptionPhone: '0863-294-4445',
  spocWhatsapp1: '+91 9100049445',
  spocWhatsapp2: '+91 7331110873',
  whatsappPhone: '+91 9100049445',
  whatsappLink: 'https://wa.me/919100049445?text=Hello%20Aditya%20Medicare%20Hospitals%2C%20I%20would%20like%20to%20book%20an%20OPD%20appointment',
  email: 'info@adityamedicarehospitals.com',
  website: 'https://www.adityamedicarehospitals.com',
  establishedYear: '2018',
  logoUrl: '/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Logo.png',
  hospitalImageUrl: '/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Building.jpg',
  hospitalFacadeUrl: '/resources/hospital_logos_and_media/Aditya_Medicare_Hospital_Building.jpg',
  opdHours: 'Monday – Saturday: 9:00 AM – 8:00 PM',
  emergencyHours: '24 Hours / 7 Days a Week',
  stats: {
    beds: '100+',
    icuBeds: '100',
    doctorsCount: '36+',
    patientsServed: '150,000+',
    surgeriesDone: '25,000+',
    emergencyResponseTime: '< 15 Mins',
    modularOTs: '8',
    satisfactionRate: '99.4%',
  },
  accreditations: [
    { title: 'NABH Accredited', desc: 'National Accreditation Board for Hospitals & Healthcare Providers' },
    { title: 'ISO 9001:2015 Certified', desc: 'International Benchmark for Clinical Quality & Patient Safety' },
    { title: 'MISSO Robotic Center', desc: 'Sub-Millimeter Optical Guided Robotic Joint Replacement Facility' },
    { title: '24/7 Primary Angioplasty', desc: 'Flat-Panel Digital Cath Lab with Sub-30 Min Door-to-Balloon Time' },
  ],
};

export const DOCTORS: Doctor[] = [
  {
    "id": "doc-1",
    "name": "Dr. Krishna Sravanth Pakanati",
    "qualification": "MBBS, DNB Orthopedics, MCh Ortho, FJR, FSS",
    "designation": "Chief Consultant Orthopedic & Joint Replacement Surgeon",
    "departmentId": "orthopedics",
    "departmentName": "Orthopedics & MISSO Robotics",
    "experience": "14+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Krishna_Sravanth_Pakanati.jpg",
    "expertise": [
      "MISSO Robotic Knee",
      "Joint Replacement",
      "Arthroscopy",
      "Spine & Trauma Care"
    ],
    "bio": "Senior orthopedic surgeon specializing in MISSO Robotic joint replacement, arthroscopy, and complex trauma care.",
    "rating": 4.9,
    "patientsTreated": "5300+"
  },
  {
    "id": "doc-2",
    "name": "Dr. Ramakoteswara Rao K",
    "qualification": "D Ortho, Fellowship in Arthroplasty and Arthroscopy",
    "designation": "Senior Consultant Orthopaedic Surgeon",
    "departmentId": "orthopedics",
    "departmentName": "Orthopedics & MISSO Robotics",
    "experience": "14+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Ramakoteswara_Rao_K.jpg",
    "expertise": [
      "Knee & Hip Replacement",
      "Arthroscopy",
      "Joint Pain Care",
      "Fracture Surgery"
    ],
    "bio": "Expert in primary & revision hip and knee replacements and sports injury arthroscopic management.",
    "rating": 4.9,
    "patientsTreated": "5600+"
  },
  {
    "id": "doc-3",
    "name": "Dr. Sai Krishna Katakam",
    "qualification": "MBBS, MS, MCh (SGPGIMS Lucknow)",
    "designation": "Consultant Surgical Gastroenterologist & GI Onco-surgeon",
    "departmentId": "gastroenterology",
    "departmentName": "Gastroenterology & GI Surgery",
    "experience": "14+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Sai_Krishna_Katakam.jpeg",
    "expertise": [
      "Laparoscopic GI Surgery",
      "HPB & Liver Care",
      "GI Onco-surgery",
      "Endoscopy"
    ],
    "bio": "Specialist in laparoscopic GI surgery, HPB liver procedures, and GI surgical oncology.",
    "rating": 4.9,
    "patientsTreated": "5900+"
  },
  {
    "id": "doc-4",
    "name": "Dr. Raghu Sarath Punukollu",
    "qualification": "MBBS, DNB, MCh Urology",
    "designation": "Consultant Urologist, Reconstructive Surgeon & Andrologist",
    "departmentId": "urology",
    "departmentName": "Urology & Reconstructive Surgery",
    "experience": "14+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Raghu_Sarath_Punukollu.jpg",
    "expertise": [
      "Laser Stone Removal (RIRS)",
      "Prostate Surgery",
      "Andrology",
      "Endourology"
    ],
    "bio": "Expert in laser kidney stone removal (RIRS), prostate surgery, endourology, and male fertility.",
    "rating": 4.9,
    "patientsTreated": "6200+"
  },
  {
    "id": "doc-5",
    "name": "Dr. Guttikonda Bhanu Vijay",
    "qualification": "MBBS, MD General Medicine, DM Cardiology",
    "designation": "Consultant Interventional Cardiologist",
    "departmentId": "cardiology",
    "departmentName": "Cardiac Sciences & Cath Lab",
    "experience": "14+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Guttikonda_Bhanu_Vijay.jpeg",
    "expertise": [
      "Angioplasty & Stenting",
      "Cath Lab Interventions",
      "Heart Failure Care",
      "Pacemaker"
    ],
    "bio": "Senior cardiologist specializing in 24/7 emergency primary angioplasty, Cath Lab procedures, and heart failure.",
    "rating": 4.9,
    "patientsTreated": "6500+"
  },
  {
    "id": "doc-6",
    "name": "Dr. Viswa Jyothi Yakkala",
    "qualification": "MBBS, MD, DM Neurology",
    "designation": "Consultant Neurologist & Stroke Specialist",
    "departmentId": "neurology",
    "departmentName": "Neurosciences & Stroke Care",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Viswa_Jyothi_Yakkala.jpeg",
    "expertise": [
      "Acute Stroke Care",
      "Epilepsy Management",
      "Migraine & Headache",
      "Neuro ICU Care"
    ],
    "bio": "Specialist in acute stroke thrombolysis, epilepsy, headache management, and neuro intensive care.",
    "rating": 4.9,
    "patientsTreated": "6800+"
  },
  {
    "id": "doc-7",
    "name": "Dr. Sajila",
    "qualification": "MBBS, MS (OBG), DNB",
    "designation": "Consultant Obstetrician & Gynecologist",
    "departmentId": "mother_&_child",
    "departmentName": "Mother & Child",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Pathan_Sajila_Rehmath.jpeg",
    "expertise": [
      "High-Risk Pregnancy",
      "Laparoscopic Gynecology",
      "Painless Delivery",
      "Infertility Care"
    ],
    "bio": "Specialist in high-risk pregnancy, laparoscopic gynecology surgery, painless delivery, and womens health.",
    "rating": 4.9,
    "patientsTreated": "7100+"
  },
  {
    "id": "doc-8",
    "name": "Dr. Farha",
    "qualification": "MBBS, DCH, DNB Pediatrics",
    "designation": "Consultant Pediatrician & Neonatologist",
    "departmentId": "pediatrics",
    "departmentName": "Pediatrics & Level-III NICU",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Farha_Naaz_Khatoon.jpeg",
    "expertise": [
      "Level-III NICU Care",
      "Child Vaccination",
      "Pediatric Emergency",
      "Growth & Nutrition"
    ],
    "bio": "Expert in newborn NICU care, child vaccination, pediatric emergency management, and growth care.",
    "rating": 4.9,
    "patientsTreated": "7400+"
  },
  {
    "id": "doc-9",
    "name": "Dr. Dinesh",
    "qualification": "MBBS, MD Pulmonology",
    "designation": "Consultant Pulmonologist & Sleep Specialist",
    "departmentId": "pulmonology",
    "departmentName": "Pulmonology & Sleep Medicine",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Kothamasu_Dinesh.jpeg",
    "expertise": [
      "Asthma & COPD",
      "Video Bronchoscopy",
      "Sleep Apnea Care",
      "Respiratory ICU"
    ],
    "bio": "Expert in asthma, COPD, sleep apnea diagnosis, video bronchoscopy, and respiratory ICU care.",
    "rating": 4.9,
    "patientsTreated": "7700+"
  },
  {
    "id": "doc-10",
    "name": "Dr. Sunil Kumar Thadigiri",
    "qualification": "MBBS, MD Anesthesia, IDCCM",
    "designation": "Chief Intensivist & Critical Care Specialist",
    "departmentId": "critical_care",
    "departmentName": "Critical Care & 100-Bed ICU",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Sunil_Kumar_Thadigiri.jpeg",
    "expertise": [
      "100-Bed ICU Care",
      "Ventilator Support",
      "Poly-Trauma Management",
      "Sepsis Care"
    ],
    "bio": "Head of 100-bed ICU managing multi-organ failure, poly-trauma, sepsis, and mechanical ventilation.",
    "rating": 4.9,
    "patientsTreated": "8000+"
  },
  {
    "id": "doc-11",
    "name": "Dr. Sravani Jakkireddy",
    "qualification": "MBBS, MS (OBG), DNB",
    "designation": "Consultant Gynecologic Surgeon & Fertility Specialist",
    "departmentId": "mother_&_child",
    "departmentName": "Mother & Child",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Jakkireddy_Sravani.jpeg",
    "expertise": [
      "Fertility Care",
      "Laparoscopic Surgery",
      "High-Risk Delivery",
      "Prenatal Care"
    ],
    "bio": "Expert in minimally invasive gynecologic procedures, fertility workup, and maternity wellness.",
    "rating": 4.9,
    "patientsTreated": "8300+"
  },
  {
    "id": "doc-12",
    "name": "Dr. Meena",
    "qualification": "MBBS, MD General Medicine",
    "designation": "Consultant Physician & Diabetologist",
    "departmentId": "general_medicine",
    "departmentName": "Internal Medicine & Diabetology",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Meena_Mannava.jpeg",
    "expertise": [
      "Diabetes Care",
      "Hypertension",
      "Infectious Diseases",
      "Preventive Checkups"
    ],
    "bio": "Specialist in diabetes mellitus management, hypertension, infectious diseases, and adult health.",
    "rating": 4.9,
    "patientsTreated": "8600+"
  },
  {
    "id": "doc-13",
    "name": "Dr. Abhiram Katragadda",
    "qualification": "MBBS, MS Ortho, FIJR",
    "designation": "Consultant Joint Replacement & Trauma Surgeon",
    "departmentId": "orthopedics",
    "departmentName": "Orthopedics & MISSO Robotics",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Abhiram_Katragadda.png",
    "expertise": [
      "Fracture Reconstruction",
      "Joint Replacement",
      "Sports Injuries",
      "Arthroscopy"
    ],
    "bio": "Specialist in complex fracture reconstruction, sports medicine, and joint replacement.",
    "rating": 4.9,
    "patientsTreated": "8900+"
  },
  {
    "id": "doc-14",
    "name": "Dr. Akif Baig",
    "qualification": "MBBS, MD, DM Cardiology",
    "designation": "Consultant Cardiologist",
    "departmentId": "cardiology",
    "departmentName": "Cardiac Sciences & Cath Lab",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Akif_Ahamad_Baig.jpg",
    "expertise": [
      "Echocardiography",
      "Coronary Angiogram",
      "Hypertension",
      "Preventive Heart Care"
    ],
    "bio": "Consultant for adult cardiology, echocardiography, coronary angiogram, and hypertension care.",
    "rating": 4.9,
    "patientsTreated": "9200+"
  },
  {
    "id": "doc-15",
    "name": "Dr. BCHV Akhilesh",
    "qualification": "MBBS, MS General Surgery, FMAS",
    "designation": "Consultant Laparoscopic & General Surgeon",
    "departmentId": "general_surgery",
    "departmentName": "General & Laparoscopic Surgery",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_BCHV_Akhilesh.png",
    "expertise": [
      "Laparoscopic Hernia",
      "Appendectomy",
      "Gallbladder Surgery",
      "Laser Proctology"
    ],
    "bio": "Specialist in laparoscopic hernia repair, appendectomy, gallbladder surgery, and laser proctology.",
    "rating": 4.9,
    "patientsTreated": "9500+"
  },
  {
    "id": "doc-16",
    "name": "Dr. Bhumana Sai Srinivas",
    "qualification": "MBBS, MD, DM Neurology",
    "designation": "Consultant Neurologist",
    "departmentId": "neurology",
    "departmentName": "Neurosciences & Stroke Care",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Bhumana_Sai_Srinivas.jpg",
    "expertise": [
      "Neuropathy Care",
      "Parkinsons Care",
      "Stroke Recovery",
      "EEG & EMG"
    ],
    "bio": "Specialist in peripheral neuropathy, neuromuscular disorders, stroke, and Parkinsons disease.",
    "rating": 4.9,
    "patientsTreated": "9800+"
  },
  {
    "id": "doc-17",
    "name": "Dr. Ch. Amulya",
    "qualification": "MBBS, MD Pediatrics",
    "designation": "Consultant Pediatric Physician",
    "departmentId": "pediatrics",
    "departmentName": "Pediatrics & Level-III NICU",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Ch_Amulya.jpg",
    "expertise": [
      "Child Health Care",
      "Immunization",
      "Pediatric Infections",
      "Growth Monitoring"
    ],
    "bio": "Dedicated pediatrician focusing on pediatric infectious diseases, nutrition, and child growth.",
    "rating": 4.9,
    "patientsTreated": "10100+"
  },
  {
    "id": "doc-18",
    "name": "Dr. Bindesh",
    "qualification": "MBBS, MS, MCh Urology",
    "designation": "Consultant Urologist & Kidney Transplant Surgeon",
    "departmentId": "urology",
    "departmentName": "Urology & Reconstructive Surgery",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Bindesh.png",
    "expertise": [
      "Endourology",
      "Kidney Stone Laser",
      "Laparoscopic Urology",
      "Prostate Care"
    ],
    "bio": "Expert in endourological procedures, laparoscopic urology, and kidney stone management.",
    "rating": 4.9,
    "patientsTreated": "10400+"
  },
  {
    "id": "doc-19",
    "name": "Dr. Gamidi Anusha",
    "qualification": "MBBS, DNB (OBG)",
    "designation": "Consultant Obstetrician",
    "departmentId": "mother_&_child",
    "departmentName": "Mother & Child",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Gamidi_Anusha.jpg",
    "expertise": [
      "Maternity Care",
      "Normal Delivery",
      "Postnatal Care",
      "Womens Wellness"
    ],
    "bio": "Consultant obstetrician managing routine and complicated maternity deliveries and adolescent health.",
    "rating": 4.9,
    "patientsTreated": "10700+"
  },
  {
    "id": "doc-20",
    "name": "Dr. Goli Kasiram",
    "qualification": "MBBS, MD, DM Nephrology",
    "designation": "Consultant Nephrologist & Transplant Physician",
    "departmentId": "nephrology",
    "departmentName": "Nephrology & 24/7 Dialysis",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Goli_Kasiram.jpg",
    "expertise": [
      "Hemodialysis",
      "Chronic Kidney Disease",
      "Hypertensive Renal Care",
      "Kidney Health"
    ],
    "bio": "Specialist in acute renal failure, chronic kidney disease (CKD), hemodialysis, and kidney care.",
    "rating": 4.9,
    "patientsTreated": "11000+"
  },
  {
    "id": "doc-21",
    "name": "Dr. Gopala Krishna Medarametla",
    "qualification": "MBBS, MD General Medicine",
    "designation": "Senior Consultant Physician",
    "departmentId": "general_medicine",
    "departmentName": "Internal Medicine & Diabetology",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Gopala_Krishna_Medarametla.jpg",
    "expertise": [
      "Internal Medicine",
      "Fever & Infection",
      "Metabolic Care",
      "Geriatric Care"
    ],
    "bio": "Comprehensive internal medicine specialist for metabolic disorders, fever evaluation, and adult care.",
    "rating": 4.9,
    "patientsTreated": "11300+"
  },
  {
    "id": "doc-22",
    "name": "Dr. J. Ramesh",
    "qualification": "MBBS, MD, DM Cardiology",
    "designation": "Consultant Clinical Cardiologist",
    "departmentId": "cardiology",
    "departmentName": "Cardiac Sciences & Cath Lab",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_J_Ramesh.jpg",
    "expertise": [
      "ECG & TMT",
      "Echocardiogram",
      "Arrhythmia Care",
      "Heart Health Checkup"
    ],
    "bio": "Expert in non-invasive cardiac evaluation, treadmill stress testing (TMT), and arrhythmia management.",
    "rating": 4.9,
    "patientsTreated": "11600+"
  },
  {
    "id": "doc-23",
    "name": "Dr. Jinaga Nageswar Rao",
    "qualification": "MBBS, DTCD, DNB Chest",
    "designation": "Senior Consultant Chest Physician",
    "departmentId": "pulmonology",
    "departmentName": "Pulmonology & Sleep Medicine",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Jinaga_Nageswar_Rao.jpg",
    "expertise": [
      "Tuberculosis Care",
      "Lung Infections",
      "Chest Clinic",
      "Pulmonary Rehab"
    ],
    "bio": "Specialist in tuberculosis, lung fibrosis, chest infections, and occupational lung disorders.",
    "rating": 4.9,
    "patientsTreated": "11900+"
  },
  {
    "id": "doc-24",
    "name": "Dr. K. Suri Babu",
    "qualification": "MBBS, MS Ortho",
    "designation": "Senior Consultant Orthopedic Surgeon",
    "departmentId": "orthopedics",
    "departmentName": "Orthopedics & MISSO Robotics",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_K_Suri_Babu.png",
    "expertise": [
      "Trauma Surgery",
      "Deformity Correction",
      "Bone Fractures",
      "Joint Pain"
    ],
    "bio": "Experienced orthopedic surgeon specializing in complex joint trauma and bone deformity correction.",
    "rating": 4.9,
    "patientsTreated": "12200+"
  },
  {
    "id": "doc-25",
    "name": "Dr. Kesari Sravani",
    "qualification": "MBBS, DDVL",
    "designation": "Consultant Dermatologist & Cosmetologist",
    "departmentId": "dermatology",
    "departmentName": "Dermatology & Cosmetology",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Kesari_Sravani.jpg",
    "expertise": [
      "Acne & Psoriasis",
      "Laser Skin Care",
      "Hair Loss Treatment",
      "Dermatologic Surgery"
    ],
    "bio": "Expert in clinical dermatology, acne, psoriasis, eczema, and laser cosmetic treatments.",
    "rating": 4.9,
    "patientsTreated": "12500+"
  },
  {
    "id": "doc-26",
    "name": "Dr. Nimmagadda Bhanu Teja",
    "qualification": "MBBS, DA, IDCCM",
    "designation": "Consultant Intensivist",
    "departmentId": "critical_care",
    "departmentName": "Critical Care & 100-Bed ICU",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Nimmagadda_Bhanu_Teja.jpg",
    "expertise": [
      "ICU Monitoring",
      "Post-Op ICU Care",
      "Respiratory Failure",
      "Emergency Care"
    ],
    "bio": "Round-the-clock critical care consultant for trauma, respiratory failure, and post-operative monitoring.",
    "rating": 4.9,
    "patientsTreated": "12800+"
  },
  {
    "id": "doc-27",
    "name": "Dr. Pavan Badugu",
    "qualification": "MBBS, MD, DM Gastroenterology",
    "designation": "Consultant Medical Gastroenterologist",
    "departmentId": "gastroenterology",
    "departmentName": "Gastroenterology & GI Surgery",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Pavan_Badugu.jpg",
    "expertise": [
      "Diagnostic Endoscopy",
      "Colonoscopy",
      "GERD & Acidity",
      "Liver Disease"
    ],
    "bio": "Specialist in diagnostic & therapeutic upper GI endoscopy, colonoscopy, GERD, and liver disorders.",
    "rating": 4.9,
    "patientsTreated": "13100+"
  },
  {
    "id": "doc-28",
    "name": "Dr. Racha Madhavi",
    "qualification": "MBBS, DGO",
    "designation": "Consultant Gynecologist",
    "departmentId": "mother_&_child",
    "departmentName": "Mother & Child",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Racha_Madhavi.jpg",
    "expertise": [
      "Gynec Care",
      "Pap Smear & Screening",
      "Fibroid Care",
      "Menopause Care"
    ],
    "bio": "Consultant gynecologist for preventive cervical screening, fibroid management, and menopause care.",
    "rating": 4.9,
    "patientsTreated": "13400+"
  },
  {
    "id": "doc-29",
    "name": "Dr. Sampara Sirish",
    "qualification": "MBBS, MS ENT",
    "designation": "Consultant ENT, Head & Neck Surgeon",
    "departmentId": "ent",
    "departmentName": "ENT & Head/Neck Surgery",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Sampara_Sirish.jpg",
    "expertise": [
      "Micro-Ear Surgery",
      "Endoscopic Sinus Surgery",
      "Tonsil & Adenoids",
      "Voice Disorders"
    ],
    "bio": "Specialist in micro-ear surgery, endoscopic sinus surgery (FESS), tonsillectomy, and voice care.",
    "rating": 4.9,
    "patientsTreated": "13700+"
  },
  {
    "id": "doc-30",
    "name": "Dr. Seshank Nuthi",
    "qualification": "MBBS, MD Radiology",
    "designation": "Chief Consultant Radiologist",
    "departmentId": "radiology",
    "departmentName": "Radiology & 3T MRI Diagnostics",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Seshank_Nuthi.jpg",
    "expertise": [
      "3T MRI Diagnostics",
      "128-Slice CT Scan",
      "Ultrasound & Doppler",
      "X-Ray Interpretation"
    ],
    "bio": "Head of diagnostic radiology overseeing 3T MRI, 128-Slice CT scan, color Doppler, and ultrasound.",
    "rating": 4.9,
    "patientsTreated": "14000+"
  },
  {
    "id": "doc-31",
    "name": "Dr. Tejaswi Gogineni",
    "qualification": "MBBS, MD Pathology",
    "designation": "Consultant Pathologist & Lab Director",
    "departmentId": "pathology",
    "departmentName": "Pathology",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Tejaswi_Gogineni.jpg",
    "expertise": [
      "Clinical Pathology",
      "Histopathology",
      "Hematology",
      "Diagnostic Lab"
    ],
    "bio": "Director of central clinical pathology, histopathology, hematology, and biochemistry diagnostic lab.",
    "rating": 4.9,
    "patientsTreated": "14300+"
  },
  {
    "id": "doc-32",
    "name": "Dr. Unnam Yamuna",
    "qualification": "MBBS, MS General Surgery",
    "designation": "Consultant General Surgeon",
    "departmentId": "general_surgery",
    "departmentName": "General & Laparoscopic Surgery",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Unnam_Yamuna.png",
    "expertise": [
      "Breast & Thyroid Surgery",
      "Wound Care",
      "Diabetic Foot Care",
      "Minor Operations"
    ],
    "bio": "Consultant surgeon specializing in breast surgery, thyroid surgery, wound care, and diabetic foot management.",
    "rating": 4.9,
    "patientsTreated": "14600+"
  },
  {
    "id": "doc-33",
    "name": "Dr. V. Bhaskara Rao",
    "qualification": "MBBS, D Ortho",
    "designation": "Consultant Orthopedic Surgeon",
    "departmentId": "orthopedics",
    "departmentName": "Orthopedics & MISSO Robotics",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_V_Bhaskara_Rao.jpg",
    "expertise": [
      "Arthritis Management",
      "Trauma Fixation",
      "Spine Pain Care",
      "Orthopedic OPD"
    ],
    "bio": "Consultant for degenerative joint diseases, arthritis management, and emergency trauma fixation.",
    "rating": 4.9,
    "patientsTreated": "14900+"
  },
  {
    "id": "doc-34",
    "name": "Dr. V. Sai Krupa",
    "qualification": "MBBS, MD General Medicine",
    "designation": "Consultant General Physician",
    "departmentId": "general_medicine",
    "departmentName": "Internal Medicine & Diabetology",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_V_Sai_Krupa.jpg",
    "expertise": [
      "General OPD",
      "Preventive Screening",
      "Chronic Disease Care",
      "Adult Health"
    ],
    "bio": "General internal medicine consultant for routine ailments, preventive health screening, and chronic disease management.",
    "rating": 4.9,
    "patientsTreated": "15200+"
  },
  {
    "id": "doc-35",
    "name": "Dr. Vaddi Viswanath",
    "qualification": "MBBS, MS, MCh Urology",
    "designation": "Consultant Urologist",
    "departmentId": "urology",
    "departmentName": "Urology & Reconstructive Surgery",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_Vaddi_Viswanath.jpg",
    "expertise": [
      "Urinary Tract Care",
      "Bladder Surgery",
      "Kidney Stones",
      "Prostate Health"
    ],
    "bio": "Specialist in urinary tract infections, male urinary problems, bladder issues, and kidney stone management.",
    "rating": 4.9,
    "patientsTreated": "15500+"
  },
  {
    "id": "doc-36",
    "name": "Dr. Y.S. Himaja",
    "qualification": "MBBS, MS (OBG)",
    "designation": "Consultant Gynecologist & Fetal Medicine Specialist",
    "departmentId": "mother_&_child",
    "departmentName": "Mother & Child",
    "experience": "10+ Years",
    "opdSchedule": "Mon - Sat (9:00 AM - 5:00 PM)",
    "photoUrl": "/resources/doctors_images/Dr_YS_Himaja.jpg",
    "expertise": [
      "Fetal Medicine",
      "Ultrasound Scans",
      "High-Risk Obstetrics",
      "Maternal Wellness"
    ],
    "bio": "Specialist in fetal ultrasound scans, high-risk maternity care, and genetic counseling.",
    "rating": 4.9,
    "patientsTreated": "15800+"
  }
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'orthopedics',
    name: 'Orthopedics & MISSO Robotics',
    shortDescription: 'Pioneering MISSO Robotic sub-millimeter knee replacements, complex revision arthroplasty & arthroscopy.',
    fullDescription: 'Aditya Medicare Hospitals is a premier center of excellence for robotic joint replacements in coastal Andhra Pradesh, utilizing the MISSO Robotic Knee Surgery System for ultra-precise bone cuts, zero ligament damage, and rapid recovery.',
    iconName: 'Activity',
    bgGifUrl: '/resources/gifs/ORTHOPEDICS.gif',
    headDoctorName: 'Dr. Krishna Sravanth Pakanati',
    headDoctorTitle: 'Chief Consultant Orthopedic & MISSO Robotic Surgeon',
    keyServices: [
      'MISSO Robotic Knee Replacement',
      'Total Hip Arthroplasty',
      'Complex Revision Joint Surgery',
      'Arthroscopic ACL/PCL Reconstruction',
      'Poly-Trauma & Complex Fracture Care'
    ],
    facilitiesCount: 12,
    doctorsCount: 4,
  },
  {
    id: 'cardiology',
    name: 'Cardiac Sciences & Cath Lab',
    shortDescription: '24/7 Flat-Panel Digital Cath Lab for emergency primary angioplasty, stenting, pacemakers & heart failure.',
    fullDescription: 'Equipped with a state-of-the-art Flat-Panel Cath Lab, our interventional cardiology team provides round-the-clock emergency cardiac interventions during the critical Golden Hour.',
    iconName: 'HeartPulse',
    bgGifUrl: '/resources/gifs/CARDIOLOGY.gif',
    headDoctorName: 'Dr. Guttikonda Bhanu Vijay',
    headDoctorTitle: 'Consultant Interventional Cardiologist',
    keyServices: [
      '24/7 Primary Emergency Angioplasty (PCI)',
      'Coronary Stenting & IVUS Imaging',
      'Pacemaker & ICD Implantation',
      '2D Echo & Stress Doppler',
      'Heart Failure ICU Clinic'
    ],
    facilitiesCount: 10,
    doctorsCount: 3,
  },
  {
    id: 'gastroenterology',
    name: 'Surgical & Medical Gastroenterology',
    shortDescription: 'Advanced video endoscopy, colonoscopy, HPB liver procedures & GI onco-surgery.',
    fullDescription: 'Offering comprehensive diagnostic & therapeutic GI care, painless endoscopy, ERCP, gallbladder laparoscopic surgery, and complex gastrointestinal oncology care.',
    iconName: 'Stethoscope',
    bgGifUrl: '/resources/gifs/gastology.gif',
    headDoctorName: 'Dr. Sai Krishna Katakam',
    headDoctorTitle: 'Consultant Surgical Gastroenterologist & GI Onco-surgeon',
    keyServices: [
      'Diagnostic & Therapeutic Endoscopy',
      'Colonoscopy & Polypectomy',
      'Laparoscopic Gallbladder & Hernia',
      'HPB & Liver Resection',
      'GI Onco-Surgery'
    ],
    facilitiesCount: 8,
    doctorsCount: 3,
  },
  {
    id: 'urology',
    name: 'Urology & Reconstructive Surgery',
    shortDescription: 'RIRS Laser kidney stone removal, prostate TURP/laser surgery, endourology & andrology.',
    fullDescription: 'Providing scarless laser fragmentation for kidney stones, advanced prostate surgery, endourological procedures, and male reproductive care with high clinical success rates.',
    iconName: 'ShieldAlert',
    bgGifUrl: '/resources/gifs/NEPHROLOGY.gif',
    headDoctorName: 'Dr. Raghu Sarath Punukollu',
    headDoctorTitle: 'Consultant Urologist & Reconstructive Surgeon',
    keyServices: [
      'RIRS Laser Kidney Stone Removal',
      'PCNL & URSL Procedures',
      'Prostate Laser Surgery & TURP',
      'Endourology & Reconstructive Urology',
      'Male Infertility & Andrology'
    ],
    facilitiesCount: 9,
    doctorsCount: 3,
  },
  {
    id: 'neurology',
    name: 'Neurosciences & Stroke Care',
    shortDescription: 'Acute stroke thrombolysis, 3T MRI neuro-cartography, epilepsy management & brain/spine care.',
    fullDescription: 'Specialized 24/7 Neuro ICU and stroke thrombolytic care supported by Siemens 3.0T MRI diagnostics for rapid neurological evaluation and brain surgery.',
    iconName: 'Brain',
    bgGifUrl: '/resources/gifs/NEUROLOGY.gif',
    headDoctorName: 'Dr. Viswa Jyothi Yakkala',
    headDoctorTitle: 'Consultant Neurologist & Stroke Specialist',
    keyServices: [
      'Acute Emergency Stroke Thrombolysis',
      'Epilepsy & Seizure Management',
      'Parkinson & Movement Disorders',
      '3T MRI Brain & Spine Neuro Cartography',
      'Neuro-Intensive Care Unit'
    ],
    facilitiesCount: 10,
    doctorsCount: 4,
  },
  {
    id: 'mother_child',
    name: 'Mother & Child Care (OBG)',
    shortDescription: 'High-risk obstetrics, laparoscopic gynecological surgery, painless delivery & fetal scan.',
    fullDescription: 'Comprehensive maternity and gynecology suites providing personalized high-risk pregnancy management, painless epidural labor, and minimally invasive laparoscopic surgery.',
    iconName: 'Baby',
    bgGifUrl: '/resources/gifs/babygif.gif',
    headDoctorName: 'Dr. Pathan Sajila Rehmath',
    headDoctorTitle: 'Consultant Obstetrician & Gynecologist',
    keyServices: [
      'High-Risk Maternity Care',
      'Painless Epidural Delivery',
      'Laparoscopic Hysterectomy & Myomectomy',
      'Fetal Ultrasound & Anomaly Scan',
      'Infertility Evaluation'
    ],
    facilitiesCount: 11,
    doctorsCount: 3,
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Level-III NICU',
    shortDescription: 'Level-III NICU care for preterm infants, pediatric emergency, surgery & immunization.',
    fullDescription: 'Equipped with radiant warmers, high-frequency ventilation, and phototherapy to care for extreme preterm neonates and pediatric emergencies 24/7.',
    iconName: 'UserPlus',
    bgGifUrl: '/resources/gifs/PEDIATRICS.gif',
    headDoctorName: 'Dr. Farha Naaz Khatoon',
    headDoctorTitle: 'Consultant Pediatrician & Neonatologist',
    keyServices: [
      'Level-III Preterm NICU Care',
      'High-Frequency Neonatal Oscillators',
      'Pediatric Respiratory Emergency',
      'Childhood Immunization Protocols',
      'Growth & Development Screening'
    ],
    facilitiesCount: 8,
    doctorsCount: 3,
  },
  {
    id: 'critical_care',
    name: 'Critical Care & 100-Bed ICU',
    shortDescription: '100-Bed advanced ICU complex with Servo ventilators, hemodialysis & sepsis care.',
    fullDescription: 'Guntur’s largest 100-bed intensive care complex equipped with central telemetry monitoring, invasive mechanical ventilation, bedside dialysis, and 24/7 intensivist coverage.',
    iconName: 'Flame',
    bgGifUrl: '/resources/gifs/24by7gif.gif',
    headDoctorName: 'Dr. Gopala Krishna Medarametla',
    headDoctorTitle: 'Chief Intensivist & Critical Care Specialist',
    keyServices: [
      'Servo Mechanical Ventilation',
      'Bedside Hemodialysis (CRRT)',
      'Sepsis & Poly-Trauma Management',
      'Central Invasive Telemetry',
      '24/7 Intensivist Bedside Coverage'
    ],
    facilitiesCount: 15,
    doctorsCount: 5,
  }
];

export const MEDICAL_TECHNOLOGIES: MedicalTechnology[] = [
  {
    id: 'misso-robot',
    name: 'MISSO Robotic Knee Surgical System',
    category: 'Robotic Surgery',
    description: 'Optical sub-millimeter tracking joint replacement system for patient-specific alignment, minimal blood loss, and zero soft tissue damage.',
    benefits: [
      'Sub-0.5mm Bone Cut Accuracy',
      'Painless Same-Day Joint Alignment',
      'Faster Rehabilitation & Walking',
      'Long-Term Implantation Survival'
    ],
    imageUrl: '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg',
    departmentId: 'orthopedics',
  },
  {
    id: 'cath-lab-panel',
    name: 'Flat-Panel Digital Cath Lab',
    category: 'Cardiac Interventions',
    description: 'High-definition low-radiation cardiac fluoroscopy console for emergency primary angioplasty, IVUS imaging, and stent placement.',
    benefits: [
      'Ultra-HD Low Radiation Fluoroscopy',
      'Sub-30 Minute Door-to-Balloon Emergency Care',
      'Integrated IVUS & Rotablation',
      '24/7 Interventional Team Standby'
    ],
    imageUrl: '/resources/hospital_logos_and_media/Flat_Panel_Cath_Lab.png',
    departmentId: 'cardiology',
  },
  {
    id: 'icu-100-beds',
    name: '100-Bed Advanced ICU Suite',
    category: 'Critical Care',
    description: 'Centralized telemetry emergency unit equipped with Servo ventilators, CRRT bedside dialysis, and negative pressure isolation.',
    benefits: [
      '100 Dedicated Intensive Care Beds',
      'HEPA Filtered Airborne Isolation Bays',
      '24/7 Bedside Intensivist & Nephrology',
      'Real-Time Telemetry Alarm Systems'
    ],
    imageUrl: '/resources/hospital_logos_and_media/100_Bed_Intensive_Care_Unit_ICU.png',
    departmentId: 'critical_care',
  },
  {
    id: 'ct-128-slice',
    name: '128-Slice High-Resolution CT Scan',
    category: 'Radiology & Imaging',
    description: 'Ultra-fast 3D volumetric CT imaging for cardiac angiograms, polytrauma evaluation, chest CT, and neuro cartography in seconds.',
    benefits: [
      'Sub-Second Whole Body Scan Speed',
      'Cardiac Coronary CT Angiography',
      '75% Lower Dose Radiation Protocols',
      '3D Volumetric Bone & Vascular Reconstruction'
    ],
    imageUrl: '/resources/hospital_logos_and_media/128_Slice_CT_Scan.png',
    departmentId: 'radiology',
  },
  {
    id: 'modular-ot-8',
    name: '8 Modular Operation Theatres',
    category: 'Surgical OT',
    description: 'Stainless steel anti-bacterial paneling OTs equipped with HEPA laminar air flow and advanced surgical endoscopy booms.',
    benefits: [
      'Class 100 HEPA Laminar Air Flow',
      'Anti-Bacterial Seamless Stainless Walls',
      'Advanced Anesthesia Workstations',
      'Integrated Surgical Camera Systems'
    ],
    imageUrl: '/resources/hospital_logos_and_media/Modular_Operation_Theatre.png',
    departmentId: 'orthopedics',
  },
  {
    id: 'endoscopy-suite',
    name: 'Endoscopy & Colonoscopy Suite',
    category: 'Diagnostics',
    description: 'Narrow Band Imaging (NBI) video endoscopy suite for non-surgical gallstone removal, GI bleeding control, and biopsies.',
    benefits: [
      'Narrow Band Optical Cancer Screening',
      'Painless Short-Sedation Endoscopy',
      'ERCP Gallstone Extraction',
      'Therapeutic Polyps Removal'
    ],
    imageUrl: '/resources/hospital_logos_and_media/Endoscopy_Colonoscopy_Suite.png',
    departmentId: 'gastroenterology',
  }
];

export const HEALTH_BLOGS: HealthBlog[] = [
  {
    id: 'blog-1',
    title: 'Why MISSO Robotic Knee Surgery Offers Faster Recovery and Zero Soft-Tissue Pain',
    excerpt: 'Discover how sub-millimeter robotic optical guidance preserves original knee ligaments and enables same-day standing.',
    category: 'Robotic Orthopedics',
    date: 'August 10, 2026',
    author: 'Dr. Krishna Sravanth Pakanati',
    imageUrl: '/resources/hospital_logos_and_media/MISSO_Robotic_Knee_Surgery.jpg',
    readTime: '4 min read',
  },
  {
    id: 'blog-2',
    title: 'Golden Hour Angioplasty: What Every Cardiac Patient in Guntur Should Know',
    excerpt: 'How Aditya Medicare\'s 24/7 Cath Lab opens blocked arteries within 30 minutes of emergency arrival.',
    category: 'Cardiology Care',
    date: 'August 08, 2026',
    author: 'Dr. Guttikonda Bhanu Vijay',
    imageUrl: '/resources/hospital_logos_and_media/Flat_Panel_Cath_Lab.png',
    readTime: '5 min read',
  },
  {
    id: 'blog-3',
    title: 'RIRS Laser Surgery for Kidney Stones: No Cuts, Quick Discharge & High Success',
    excerpt: 'Learn about scarless laser fragmentation of kidney stones without abdominal incisions.',
    category: 'Urology Innovation',
    date: 'August 05, 2026',
    author: 'Dr. Raghu Sarath Punukollu',
    imageUrl: '/resources/gifs/NEPHROLOGY.gif',
    readTime: '3 min read',
  }
];

export const PATIENT_JOURNEY_STEPS: PatientJourneyStep[] = [
  {
    step: 1,
    title: 'Instant OPD & WhatsApp Booking',
    description: 'Select your preferred doctor, time slot, or message our SPOC helpline for rapid confirmation.',
    iconName: 'Calendar',
  },
  {
    step: 2,
    title: 'Reception Desk & Token Generation',
    description: 'Smooth digital check-in with health card benefits validation and insurance triage support.',
    iconName: 'UserCheck',
  },
  {
    step: 3,
    title: 'Consultation & Diagnostics',
    description: 'Thorough evaluation by senior chief consultants and rapid 3T MRI or 128-Slice CT imaging.',
    iconName: 'Activity',
  },
  {
    step: 4,
    title: 'Advanced Treatment & Discharge',
    description: 'Precision robotic surgery or day-care procedure followed by personalized recovery guidance.',
    iconName: 'ShieldCheck',
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'K. Venkateswara Rao',
    department: 'MISSO Robotic Knee Surgery',
    rating: 5,
    comment: 'I was able to bend my knee and walk on the very second day after MISSO Robotic surgery under Dr. Krishna Sravanth. Exceptional care!',
    date: 'July 2026',
  },
  {
    id: 'test-2',
    patientName: 'P. Subba Lakshmi',
    department: '24/7 Emergency Cath Lab',
    rating: 5,
    comment: 'When my father suffered a heart attack at 2 AM, Aditya Medicare Cath Lab team performed emergency angioplasty within 25 minutes. They saved his life.',
    date: 'June 2026',
  },
  {
    id: 'test-3',
    patientName: 'M. Srinivasulu',
    department: 'Urology RIRS Laser',
    rating: 5,
    comment: 'Dr. Raghu Sarath removed my 14mm kidney stone using RIRS laser without a single stitch. Discharged the next day feeling completely healthy.',
    date: 'May 2026',
  }
];

export const PATIENT_JOURNEY = PATIENT_JOURNEY_STEPS;
export const TECHNOLOGIES = MEDICAL_TECHNOLOGIES;
