export type ConsultationMode = 'Hospital' | 'Online';

export type ClinicCategoryId =
  | 'all'
  | 'orthopedic'
  | 'neuron'
  | 'ent'
  | 'cardiology'
  | 'children'
  | 'psychology'
  | 'eye'
  | 'urology';

export interface ClinicDepartment {
  id: Exclude<ClinicCategoryId, 'all'>;
  name: string;
  shortDescription: string;
  floor: string;
  activeDoctors: number;
  waitEstimateMinutes: number;
}

export interface DoctorScheduleSlot {
  day: string;
  hospitalHours: string;
  onlineHours: string;
  available: boolean;
}

export interface DoctorProfile {
  id: string;
  name: string;
  title: string;
  clinicId: Exclude<ClinicCategoryId, 'all'>;
  clinicName: string;
  experienceYears: string;
  patientsTreated: string;
  tags: string[];
  rating: string;
  bio: string;
  education: string;
  consultationFee: string;
  portraitSrc: string | null;
  availableTimeSlots: string[];
  weeklySchedule: DoctorScheduleSlot[];
}

export interface DateOption {
  id: string;
  dayNum: string;
  weekday: string;
  fullLabel: string;
  available: boolean;
}

export interface QueueTicket {
  id: string;
  clinicId: Exclude<ClinicCategoryId, 'all'>;
  clinicName: string;
  doctorName: string;
  registrationTime: string;
  queueNumber: number;
  currentQueue: number;
  totalQueue: number;
  estimatedTurn: string;
  patientName: string;
  reservationDate: string;
  reservationTime: string;
  mode: ConsultationMode;
  pharmacyQueueEnabled: boolean;
  symptomNote?: string;
  attachmentName?: string;
}

export interface BookingInput {
  patientName: string;
  dateId: string;
  timeSlot: string;
  mode: ConsultationMode;
  symptom: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export interface ContactInput {
  fullName: string;
  email: string;
  phone: string;
  department: string;
  message: string;
}

export interface MedicineInput {
  patientName: string;
  prescriptionCode: string;
  deliveryMethod: 'Pickup at Pharmacy' | 'Courier Delivery';
  notes: string;
}

export interface RegistrationInput {
  fullName: string;
  nationalId: string;
  phone: string;
  clinicId: string;
}

export function filterDoctorsByQueryAndClinic(
  doctors: DoctorProfile[],
  query: string,
  clinicId: ClinicCategoryId
): DoctorProfile[] {
  const normalizedQuery = query.trim().toLowerCase();

  return doctors.filter((doc) => {
    const matchesClinic = clinicId === 'all' || doc.clinicId === clinicId;
    if (!matchesClinic) return false;
    if (!normalizedQuery) return true;

    return (
      doc.name.toLowerCase().includes(normalizedQuery) ||
      doc.title.toLowerCase().includes(normalizedQuery) ||
      doc.clinicName.toLowerCase().includes(normalizedQuery) ||
      doc.tags.some((tag) => tag.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function filterClinicsByQuery(
  clinics: ClinicDepartment[],
  query: string
): ClinicDepartment[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return clinics;

  return clinics.filter(
    (clinic) =>
      clinic.name.toLowerCase().includes(normalizedQuery) ||
      clinic.shortDescription.toLowerCase().includes(normalizedQuery)
  );
}

export function validateBookingInput(input: BookingInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.patientName || input.patientName.trim().length < 2) {
    errors.patientName = 'Please enter a valid patient name (at least 2 characters).';
  }
  if (!input.dateId) {
    errors.dateId = 'Please choose an available consultation date.';
  }
  if (!input.timeSlot) {
    errors.timeSlot = 'Please select an appointment time slot.';
  }
  if (input.symptom.length > 300) {
    errors.symptom = 'Symptom description must not exceed 300 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactInput(input: ContactInput): ValidationResult {
  const errors: Record<string, string> = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const digitsOnly = input.phone.replace(/\D/g, '');

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!input.email || !emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (digitsOnly.length < 8) {
    errors.phone = 'Please enter a valid phone number (at least 8 digits).';
  }
  if (!input.department) {
    errors.department = 'Please select a clinic or support department.';
  }
  if (!input.message || input.message.trim().length < 10) {
    errors.message = 'Please include a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateMedicineInput(input: MedicineInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.patientName || input.patientName.trim().length < 2) {
    errors.patientName = 'Patient name is required.';
  }
  if (!input.prescriptionCode || input.prescriptionCode.trim().length < 4) {
    errors.prescriptionCode = 'Enter a valid prescription code (e.g., RX-2026-841).';
  }
  if (!input.notes || input.notes.trim().length < 5) {
    errors.notes = 'Please list the medication name or refill instructions.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegistrationInput(input: RegistrationInput): ValidationResult {
  const errors: Record<string, string> = {};
  const digitsOnly = input.phone.replace(/\D/g, '');

  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required.';
  }
  if (!input.nationalId || input.nationalId.trim().length < 6) {
    errors.nationalId = 'Patient ID or National ID must be at least 6 characters.';
  }
  if (digitsOnly.length < 8) {
    errors.phone = 'Enter a valid contact phone number.';
  }
  if (!input.clinicId) {
    errors.clinicId = 'Select a target clinic.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function createQueueTicketFromBooking(params: {
  doctor: DoctorProfile;
  patientName: string;
  dateOption: DateOption;
  timeSlot: string;
  mode: ConsultationMode;
  symptomNote?: string;
  attachmentName?: string;
  previousTotalQueue: number;
  pharmacyQueueEnabled: boolean;
}): QueueTicket {
  const nextTotal = params.previousTotalQueue + 1;
  const nextQueueNum = Math.max(4, Math.min(nextTotal, params.previousTotalQueue - 8));
  const [hourStr, minuteStr] = params.timeSlot.split(':');
  const hour = Number.parseInt(hourStr || '9', 10);
  const minute = Number.parseInt(minuteStr || '0', 10);
  const estimatedMinuteTotal = hour * 60 + minute + 12;
  const estHour = Math.floor(estimatedMinuteTotal / 60)
    .toString()
    .padStart(2, '0');
  const estMin = (estimatedMinuteTotal % 60).toString().padStart(2, '0');

  return {
    id: `Q-${params.doctor.clinicId.toUpperCase().slice(0, 3)}-${nextQueueNum}-${params.dateOption.dayNum}`,
    clinicId: params.doctor.clinicId,
    clinicName: `${params.doctor.clinicName} Clinic`,
    doctorName: params.doctor.name,
    registrationTime: '07:03 WITA',
    queueNumber: nextQueueNum,
    currentQueue: Math.max(1, nextQueueNum - 4),
    totalQueue: nextTotal,
    estimatedTurn: `${estHour}:${estMin} WITA`,
    patientName: params.patientName.trim(),
    reservationDate: params.dateOption.fullLabel,
    reservationTime: params.timeSlot,
    mode: params.mode,
    pharmacyQueueEnabled: params.pharmacyQueueEnabled,
    symptomNote: params.symptomNote?.trim() || undefined,
    attachmentName: params.attachmentName || undefined,
  };
}

/**
 * Generates a deterministic 21x21 QR-style matrix with three corner finder patterns
 * and hashed data modules derived from the ticket payload string.
 */
export function generateQrMatrix(payload: string, size = 21): boolean[][] {
  const matrix: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );

  const drawFinder = (startRow: number, startCol: number) => {
    for (let r = 0; r < 7; r += 1) {
      for (let c = 0; c < 7; c += 1) {
        const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
        const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        matrix[startRow + r][startCol + c] = isBorder || isCenter;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Timing patterns
  for (let i = 8; i < size - 8; i += 1) {
    matrix[6][i] = i % 2 === 0;
    matrix[i][6] = i % 2 === 0;
  }

  let seed = 2166136261;
  for (let i = 0; i < payload.length; i += 1) {
    seed ^= payload.charCodeAt(i);
    seed = Math.imul(seed, 16777619);
  }

  const isReserved = (r: number, c: number): boolean => {
    const topLeft = r < 8 && c < 8;
    const topRight = r < 8 && c >= size - 8;
    const bottomLeft = r >= size - 8 && c < 8;
    const timing = r === 6 || c === 6;
    return topLeft || topRight || bottomLeft || timing;
  };

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (isReserved(r, c)) continue;
      seed ^= (r * 31 + c * 17) & 0xff;
      seed = Math.imul(seed, 16777619) >>> 0;
      matrix[r][c] = (seed % 11) < 5;
    }
  }

  return matrix;
}
