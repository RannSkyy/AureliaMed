import type { StaticImageData } from 'next/image';
import emiliaPortrait from '@/src/assets/images/doctor_emilia_emelson_1795790175430.jpg';
import adrianPortrait from '@/src/assets/images/doctor_adrian_kusuma_1795790175579.jpg';
import mayaPortrait from '@/src/assets/images/doctor_maya_lin_1795790175914.jpg';
import checkupEventImg from '@/src/assets/images/event_medical_checkup_1795790177083.jpg';
import interiorEventImg from '@/src/assets/images/event_hospital_interior_1795790177829.jpg';
import type {
  ClinicDepartment,
  DateOption,
  DoctorProfile,
  QueueTicket,
} from './clinic-logic';

export interface UiDoctorProfile extends DoctorProfile {
  portraitAsset?: StaticImageData;
}

export interface HospitalEventItem {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  timeLabel: string;
  location: string;
  seatsLeft: number;
  summary: string;
  imageAsset: StaticImageData;
}

export const CLINIC_DEPARTMENTS: ClinicDepartment[] = [
  {
    id: 'orthopedic',
    name: 'Orthopedic',
    shortDescription: 'Joint restoration, spine care, and sports rehabilitation.',
    floor: 'Level 2 · Wing A',
    activeDoctors: 4,
    waitEstimateMinutes: 14,
  },
  {
    id: 'neuron',
    name: 'Neuron',
    shortDescription: 'Brain, nerve conduction, and migraine diagnostics.',
    floor: 'Level 3 · Wing A',
    activeDoctors: 3,
    waitEstimateMinutes: 18,
  },
  {
    id: 'ent',
    name: 'ENT',
    shortDescription: 'Ear, sinus endoscopy, voice, and balance treatment.',
    floor: 'Level 2 · Wing B',
    activeDoctors: 3,
    waitEstimateMinutes: 12,
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    shortDescription: 'Echocardiography, ECG monitoring, and heart care.',
    floor: 'Level 3 · Wing B',
    activeDoctors: 4,
    waitEstimateMinutes: 16,
  },
  {
    id: 'children',
    name: 'Children',
    shortDescription: 'Pediatric wellness, immunizations, and growth clinic.',
    floor: 'Level 1 · Family Wing',
    activeDoctors: 5,
    waitEstimateMinutes: 10,
  },
  {
    id: 'psychology',
    name: 'Psychology',
    shortDescription: 'Clinical counseling, stress therapy, and sleep health.',
    floor: 'Level 4 · Quiet Wing',
    activeDoctors: 3,
    waitEstimateMinutes: 15,
  },
  {
    id: 'eye',
    name: 'Eye',
    shortDescription: 'Retina screening, refractive care, and ophthalmology.',
    floor: 'Level 2 · Wing C',
    activeDoctors: 3,
    waitEstimateMinutes: 11,
  },
  {
    id: 'urology',
    name: 'Urology',
    shortDescription: 'Renal stone care and minimally invasive urology.',
    floor: 'Level 3 · Wing C',
    activeDoctors: 2,
    waitEstimateMinutes: 17,
  },
];

export const DATE_OPTIONS: DateOption[] = [
  { id: '2025-11-17', dayNum: '17', weekday: 'Tue', fullLabel: 'Tue 17, Nov ’25', available: true },
  { id: '2025-11-18', dayNum: '18', weekday: 'Wed', fullLabel: 'Wed 18, Nov ’25', available: true },
  { id: '2025-11-19', dayNum: '19', weekday: 'Thu', fullLabel: 'Thu 19, Nov ’25', available: true },
  { id: '2025-11-20', dayNum: '20', weekday: 'Fri', fullLabel: 'Fri 20, Nov ’25', available: true },
  { id: '2025-11-21', dayNum: '21', weekday: 'Sat', fullLabel: 'Sat 21, Nov ’25', available: true },
  { id: '2025-11-22', dayNum: '22', weekday: 'Sun', fullLabel: 'Sun 22, Nov ’25', available: false },
];

export const DOCTORS_LIST: UiDoctorProfile[] = [
  {
    id: 'dr-emilia-emelson',
    name: 'Dr. Emilia Emelson',
    title: 'Orthopedist',
    clinicId: 'orthopedic',
    clinicName: 'Orthopedic',
    experienceYears: '10+ Years',
    patientsTreated: '900+ Patients',
    tags: ['Consultation', 'Diagnostics', 'Surgery', 'Rehabilitation', 'Physical Therapy'],
    rating: '4.9',
    bio: 'Senior orthopedic surgeon focused on knee ligament preservation, minimally invasive arthroscopy, and structured post-visit physical rehabilitation.',
    education: 'MD, Fellow in Sports & Joint Reconstruction',
    consultationFee: '$65',
    portraitSrc: emiliaPortrait.src,
    portraitAsset: emiliaPortrait,
    availableTimeSlots: ['08:00', '08:30', '09:00', '09:30', '10:00', '11:00', '13:00', '13:30'],
    weeklySchedule: [
      { day: 'Monday', hospitalHours: '08:00 – 14:00', onlineHours: '15:00 – 17:30', available: true },
      { day: 'Tuesday', hospitalHours: '08:00 – 13:30', onlineHours: '14:30 – 17:00', available: true },
      { day: 'Wednesday', hospitalHours: '08:30 – 14:00', onlineHours: '15:00 – 18:00', available: true },
      { day: 'Thursday', hospitalHours: '08:00 – 13:00', onlineHours: '14:00 – 16:30', available: true },
      { day: 'Friday', hospitalHours: '08:00 – 14:00', onlineHours: '15:00 – 17:00', available: true },
      { day: 'Saturday', hospitalHours: '09:00 – 12:30', onlineHours: 'Unavailable', available: true },
    ],
  },
  {
    id: 'dr-adrian-kusuma',
    name: 'Dr. Adrian Kusuma',
    title: 'Cardiologist',
    clinicId: 'cardiology',
    clinicName: 'Cardiology',
    experienceYears: '12+ Years',
    patientsTreated: '1,240+ Patients',
    tags: ['Echocardiography', 'Diagnostics', 'Preventive Care', 'Hypertension'],
    rating: '4.9',
    bio: 'Interventional and preventive cardiologist guiding patients through early cardiovascular screening, lipid management, and ambulatory ECG review.',
    education: 'MD, Board-Certified Cardiovascular Medicine',
    consultationFee: '$75',
    portraitSrc: adrianPortrait.src,
    portraitAsset: adrianPortrait,
    availableTimeSlots: ['08:00', '09:00', '09:30', '10:00', '11:00', '13:30'],
    weeklySchedule: [
      { day: 'Monday', hospitalHours: '08:30 – 14:30', onlineHours: '16:00 – 18:00', available: true },
      { day: 'Tuesday', hospitalHours: '08:00 – 13:00', onlineHours: '14:00 – 16:30', available: true },
      { day: 'Wednesday', hospitalHours: '09:00 – 14:00', onlineHours: 'Unavailable', available: true },
      { day: 'Thursday', hospitalHours: '08:00 – 14:00', onlineHours: '15:00 – 17:30', available: true },
      { day: 'Friday', hospitalHours: '08:00 – 13:30', onlineHours: '14:30 – 17:00', available: true },
      { day: 'Saturday', hospitalHours: '09:00 – 12:00', onlineHours: '13:00 – 14:30', available: true },
    ],
  },
  {
    id: 'dr-maya-lin',
    name: 'Dr. Maya Lin',
    title: 'Neurologist',
    clinicId: 'neuron',
    clinicName: 'Neuron',
    experienceYears: '9+ Years',
    patientsTreated: '780+ Patients',
    tags: ['Neuro Diagnostics', 'Migraine Care', 'Sleep Therapy', 'Consultation'],
    rating: '4.8',
    bio: 'Clinical neurologist specializing in chronic headache management, peripheral nerve recovery, and cognitive wellness assessments.',
    education: 'MD, Clinical Neurophysiology Residency',
    consultationFee: '$70',
    portraitSrc: mayaPortrait.src,
    portraitAsset: mayaPortrait,
    availableTimeSlots: ['08:30', '09:00', '10:00', '11:00', '13:00'],
    weeklySchedule: [
      { day: 'Monday', hospitalHours: '09:00 – 14:00', onlineHours: '15:00 – 17:30', available: true },
      { day: 'Tuesday', hospitalHours: '08:30 – 13:30', onlineHours: '14:30 – 17:00', available: true },
      { day: 'Wednesday', hospitalHours: '08:30 – 14:00', onlineHours: '15:00 – 17:00', available: true },
      { day: 'Thursday', hospitalHours: 'Unavailable', onlineHours: '10:00 – 15:00', available: true },
      { day: 'Friday', hospitalHours: '08:30 – 14:00', onlineHours: '15:00 – 17:30', available: true },
      { day: 'Saturday', hospitalHours: '09:30 – 12:30', onlineHours: 'Unavailable', available: true },
    ],
  },
  {
    id: 'dr-clara-hartono',
    name: 'Dr. Clara Hartono',
    title: 'ENT Specialist',
    clinicId: 'ent',
    clinicName: 'ENT',
    experienceYears: '8+ Years',
    patientsTreated: '650+ Patients',
    tags: ['Sinus Care', 'Audiology', 'Endoscopy', 'Allergy Relief'],
    rating: '4.9',
    bio: 'Ear, nose, and throat specialist delivering gentle outpatient endoscopic evaluations and pediatric-friendly hearing care.',
    education: 'MD, Otolaryngology & Head-Neck Surgery',
    consultationFee: '$60',
    portraitSrc: null,
    availableTimeSlots: ['08:00', '08:30', '09:30', '11:00', '13:00', '13:30'],
    weeklySchedule: [
      { day: 'Monday', hospitalHours: '08:00 – 13:00', onlineHours: '14:00 – 16:30', available: true },
      { day: 'Tuesday', hospitalHours: '08:00 – 14:00', onlineHours: '15:00 – 17:00', available: true },
      { day: 'Wednesday', hospitalHours: '08:00 – 13:00', onlineHours: '14:00 – 16:00', available: true },
      { day: 'Thursday', hospitalHours: '08:30 – 14:00', onlineHours: '15:00 – 17:30', available: true },
      { day: 'Friday', hospitalHours: '08:00 – 13:00', onlineHours: 'Unavailable', available: true },
      { day: 'Saturday', hospitalHours: '09:00 – 12:00', onlineHours: '13:00 – 15:00', available: true },
    ],
  },
  {
    id: 'dr-daniel-pratama',
    name: 'Dr. Daniel Pratama',
    title: 'Pediatrician',
    clinicId: 'children',
    clinicName: 'Children',
    experienceYears: '11+ Years',
    patientsTreated: '1,400+ Patients',
    tags: ['Child Wellness', 'Immunization', 'Nutrition', 'Tele-Pediatrics'],
    rating: '5.0',
    bio: 'Dedicated family pediatrician focused on early childhood milestones, gentle preventive vaccinations, and rapid-response tele-consultations.',
    education: 'MD, Pediatric & Adolescent Medicine',
    consultationFee: '$55',
    portraitSrc: null,
    availableTimeSlots: ['08:00', '09:00', '09:30', '10:00', '11:00', '13:00'],
    weeklySchedule: [
      { day: 'Monday', hospitalHours: '08:00 – 14:00', onlineHours: '15:00 – 18:00', available: true },
      { day: 'Tuesday', hospitalHours: '08:00 – 14:00', onlineHours: '15:00 – 18:00', available: true },
      { day: 'Wednesday', hospitalHours: '08:00 – 13:30', onlineHours: '14:30 – 17:30', available: true },
      { day: 'Thursday', hospitalHours: '08:00 – 14:00', onlineHours: '15:00 – 18:00', available: true },
      { day: 'Friday', hospitalHours: '08:00 – 13:00', onlineHours: '14:00 – 17:00', available: true },
      { day: 'Saturday', hospitalHours: '08:30 – 12:30', onlineHours: '13:30 – 15:30', available: true },
    ],
  },
];

export const INITIAL_ACTIVE_QUEUES: QueueTicket[] = [
  {
    id: 'Q-ORT-8-18',
    clinicId: 'orthopedic',
    clinicName: 'Orthopedic Clinic',
    doctorName: 'Dr. Emilia Emelson',
    registrationTime: '07:03 WITA',
    queueNumber: 8,
    currentQueue: 2,
    totalQueue: 17,
    estimatedTurn: '11:12 WITA',
    patientName: 'Aurelia Sisca',
    reservationDate: 'Wed 18, Nov ’25',
    reservationTime: '09:00',
    mode: 'Online',
    pharmacyQueueEnabled: true,
    symptomNote:
      'My knee hurts when I walk or bend it. It feels stiff and sometimes swollen, especially after standing for a long time.',
  },
  {
    id: 'Q-CAR-12-19',
    clinicId: 'cardiology',
    clinicName: 'Cardiology Clinic',
    doctorName: 'Dr. Adrian Kusuma',
    registrationTime: '08:15 WITA',
    queueNumber: 12,
    currentQueue: 9,
    totalQueue: 18,
    estimatedTurn: '13:40 WITA',
    patientName: 'Aurelia Sisca',
    reservationDate: 'Thu 19, Nov ’25',
    reservationTime: '13:30',
    mode: 'Hospital',
    pharmacyQueueEnabled: false,
    symptomNote: 'Annual blood pressure & ECG preventive checkup.',
  },
];

export const HOSPITAL_EVENTS: HospitalEventItem[] = [
  {
    id: 'evt-preventive-checkup',
    title: 'Preventive Metabolic & Joint Screening Day',
    category: 'Wellness Clinic',
    dateLabel: 'Sat, Nov 28',
    timeLabel: '08:00 – 13:00 WITA',
    location: 'Main Diagnostic Pavilion · Level 1',
    seatsLeft: 14,
    summary:
      'Complimentary blood glucose, blood pressure, and orthopedic posture screening led by our multidisciplinary clinical team.',
    imageAsset: checkupEventImg,
  },
  {
    id: 'evt-lounge-open-house',
    title: 'Family Care & Outpatient Lounge Tour',
    category: 'Community Health',
    dateLabel: 'Wed, Dec 03',
    timeLabel: '10:00 – 12:30 WITA',
    location: 'AureliaMed Wellness Atrium',
    seatsLeft: 22,
    summary:
      'Meet our specialists in person, explore our express digital check-in kiosks, and attend a Q&A on preventive heart and joint longevity.',
    imageAsset: interiorEventImg,
  },
  {
    id: 'evt-mobility-workshop',
    title: 'Knee Mobility & Physical Therapy Workshop',
    category: 'Orthopedic Care',
    dateLabel: 'Sat, Dec 06',
    timeLabel: '09:00 – 11:30 WITA',
    location: 'Rehabilitation Studio · Level 2',
    seatsLeft: 9,
    summary:
      'Guided low-impact joint strengthening session hosted by Dr. Emilia Emelson and the orthopedic physiotherapy unit.',
    imageAsset: checkupEventImg,
  },
];
