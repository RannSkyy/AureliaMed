import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createQueueTicketFromBooking,
  filterClinicsByQuery,
  filterDoctorsByQueryAndClinic,
  generateQrMatrix,
  validateBookingInput,
  validateContactInput,
  validateMedicineInput,
  validateRegistrationInput,
  type ClinicDepartment,
  type DoctorProfile,
} from './clinic-logic';

const SAMPLE_CLINICS: ClinicDepartment[] = [
  {
    id: 'orthopedic',
    name: 'Orthopedic',
    shortDescription: 'Joint, spine, and sports injury care',
    floor: 'Level 2 · Wing A',
    activeDoctors: 4,
    waitEstimateMinutes: 15,
  },
  {
    id: 'cardiology',
    name: 'Cardiology',
    shortDescription: 'Heart diagnostics and preventive care',
    floor: 'Level 3 · Wing B',
    activeDoctors: 3,
    waitEstimateMinutes: 20,
  },
];

const SAMPLE_DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-emilia',
    name: 'Dr. Emilia Emelson',
    title: 'Orthopedist',
    clinicId: 'orthopedic',
    clinicName: 'Orthopedic',
    experienceYears: '10+ Years',
    patientsTreated: '900+ Patients',
    tags: ['Consultation', 'Diagnostics', 'Surgery'],
    rating: '4.9',
    bio: 'Specialist in joint preservation and rehabilitation.',
    education: 'MD, Orthopedic Surgery Fellowship',
    consultationFee: '$65',
    portraitSrc: null,
    availableTimeSlots: ['08:00', '09:00', '10:00'],
    weeklySchedule: [],
  },
  {
    id: 'dr-adrian',
    name: 'Dr. Adrian Kusuma',
    title: 'Cardiologist',
    clinicId: 'cardiology',
    clinicName: 'Cardiology',
    experienceYears: '12+ Years',
    patientsTreated: '1,200+ Patients',
    tags: ['Echocardiography', 'Hypertension'],
    rating: '4.9',
    bio: 'Non-invasive cardiac imaging specialist.',
    education: 'MD, FACC Cardiology',
    consultationFee: '$75',
    portraitSrc: null,
    availableTimeSlots: ['08:30', '11:00'],
    weeklySchedule: [],
  },
];

test('filterDoctorsByQueryAndClinic filters by clinic and keyword', () => {
  const byClinic = filterDoctorsByQueryAndClinic(SAMPLE_DOCTORS, '', 'orthopedic');
  assert.equal(byClinic.length, 1);
  assert.equal(byClinic[0].id, 'dr-emilia');

  const byTag = filterDoctorsByQueryAndClinic(SAMPLE_DOCTORS, 'echocardio', 'all');
  assert.equal(byTag.length, 1);
  assert.equal(byTag[0].id, 'dr-adrian');
});

test('filterClinicsByQuery matches clinic name and description', () => {
  const res = filterClinicsByQuery(SAMPLE_CLINICS, 'spine');
  assert.equal(res.length, 1);
  assert.equal(res[0].id, 'orthopedic');
});

test('validateBookingInput enforces patient name, date, time, and 300-char symptom cap', () => {
  const invalid = validateBookingInput({
    patientName: 'A',
    dateId: '',
    timeSlot: '',
    mode: 'Online',
    symptom: 'x'.repeat(301),
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.patientName);
  assert.ok(invalid.errors.dateId);
  assert.ok(invalid.errors.timeSlot);
  assert.ok(invalid.errors.symptom);

  const valid = validateBookingInput({
    patientName: 'Aurelia Sisca',
    dateId: '2025-11-20',
    timeSlot: '09:00',
    mode: 'Online',
    symptom: 'Knee stiffness when walking.',
  });
  assert.equal(valid.valid, true);
});

test('validateContactInput checks email, phone digits, and message length', () => {
  const bad = validateContactInput({
    fullName: 'Aurelia',
    email: 'not-an-email',
    phone: '123',
    department: 'Orthopedic',
    message: 'Hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.message);

  const good = validateContactInput({
    fullName: 'Aurelia Sisca',
    email: 'aurelia@example.com',
    phone: '+62 812 3456 7890',
    department: 'Orthopedic Clinic',
    message: 'I would like to confirm my MRI referral upload.',
  });
  assert.equal(good.valid, true);
});

test('validateMedicineInput and validateRegistrationInput catch invalid fields', () => {
  assert.equal(
    validateMedicineInput({
      patientName: 'Aurelia',
      prescriptionCode: 'RX-9901',
      deliveryMethod: 'Pickup at Pharmacy',
      notes: 'Ibuprofen 400mg refill',
    }).valid,
    true
  );

  assert.equal(
    validateRegistrationInput({
      fullName: '',
      nationalId: '12',
      phone: '99',
      clinicId: '',
    }).valid,
    false
  );
});

test('createQueueTicketFromBooking returns updated ticket and deterministic QR matrix', () => {
  const ticket = createQueueTicketFromBooking({
    doctor: SAMPLE_DOCTORS[0],
    patientName: 'Aurelia Sisca',
    dateOption: {
      id: '2025-11-20',
      dayNum: '20',
      weekday: 'Fri',
      fullLabel: 'Fri 20, Nov ’25',
      available: true,
    },
    timeSlot: '10:00',
    mode: 'Online',
    symptomNote: 'Knee stiffness',
    previousTotalQueue: 17,
    pharmacyQueueEnabled: true,
  });

  assert.equal(ticket.clinicName, 'Orthopedic Clinic');
  assert.equal(ticket.totalQueue, 18);
  assert.equal(ticket.estimatedTurn, '10:12 WITA');
  assert.equal(ticket.pharmacyQueueEnabled, true);

  const qr1 = generateQrMatrix(ticket.id);
  const qr2 = generateQrMatrix(ticket.id);
  assert.equal(qr1.length, 21);
  assert.deepEqual(qr1, qr2);
});
