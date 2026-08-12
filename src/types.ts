export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  designation: string;
  departmentId: string;
  departmentName: string;
  experience: string;
  opdSchedule: string;
  photoUrl: string;
  expertise: string[];
  bio: string;
  rating: number;
  patientsTreated: string;
}

export interface Department {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  bannerImage?: string;
  bgGifUrl?: string;
  doctorCount?: number;
  doctorsCount?: number;
  facilitiesCount?: number;
  keyServices: string[];
  technologyUsed?: string[];
  bedCapacity?: string;
  headDoctorName?: string;
  headDoctorTitle?: string;
}

export interface MedicalTechnology {
  id: string;
  name: string;
  tagline?: string;
  category: string;
  image?: string;
  imageUrl?: string;
  description: string;
  keySpecs?: string[];
  benefits?: string[];
  patientBenefits?: string[];
  departmentId?: string;
  modelType3D?: 'mri' | 'robotic_arm' | 'cath_lab' | 'ct_scanner' | 'modular_ot';
}

export interface HealthBlog {
  id: string;
  title: string;
  category: string;
  doctorName?: string;
  author?: string;
  doctorSpecialty?: string;
  readTime: string;
  date: string;
  summary?: string;
  excerpt?: string;
  content?: string[];
  image?: string;
  imageUrl?: string;
  tags?: string[];
}

export interface PatientJourneyStep {
  step?: number;
  stepNumber?: string;
  title: string;
  subtitle?: string;
  description: string;
  iconName: string;
  highlight?: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  location?: string;
  department?: string;
  treatment?: string;
  doctorName?: string;
  rating: number;
  story?: string;
  comment?: string;
  date: string;
  photoUrl?: string;
}

export interface AppointmentFormData {
  name: string;
  phone: string;
  email: string;
  department: string;
  doctor: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
