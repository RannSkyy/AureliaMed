'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, ClipboardCheck, Pill, Ticket, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  validateMedicineInput,
  validateRegistrationInput,
  type ClinicDepartment,
} from '@/lib/clinic-logic';
import type { HospitalEventItem } from '@/lib/clinic-data';

export type ActiveModalType =
  | { type: 'registration' }
  | { type: 'medicine' }
  | { type: 'event'; eventItem: HospitalEventItem }
  | null;

interface QuickActionModalsProps {
  modal: ActiveModalType;
  clinics: ClinicDepartment[];
  defaultPatientName: string;
  onClose: () => void;
  onRegistrationComplete: (patientName: string, clinicId: ClinicDepartment['id']) => void;
  onEventReserved: (eventId: string) => void;
}

export function QuickActionModals({
  modal,
  clinics,
  defaultPatientName,
  onClose,
  onRegistrationComplete,
  onEventReserved,
}: QuickActionModalsProps) {
  // Clinic Registration Form State
  const [regName, setRegName] = useState(defaultPatientName);
  const [nationalId, setNationalId] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regClinicId, setRegClinicId] = useState<string>('orthopedic');
  const [regErrors, setRegErrors] = useState<Record<string, string>>({});
  const [regSuccess, setRegSuccess] = useState<string | null>(null);

  // Medicine Submission Form State
  const [medName, setMedName] = useState(defaultPatientName);
  const [rxCode, setRxCode] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'Pickup at Pharmacy' | 'Courier Delivery'>(
    'Pickup at Pharmacy'
  );
  const [medNotes, setMedNotes] = useState('');
  const [medErrors, setMedErrors] = useState<Record<string, string>>({});
  const [medSuccess, setMedSuccess] = useState<string | null>(null);

  // Event Registration Form State
  const [eventAttendee, setEventAttendee] = useState(defaultPatientName);
  const [eventEmail, setEventEmail] = useState('');
  const [eventError, setEventError] = useState<string | null>(null);
  const [eventSuccess, setEventSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modal, onClose]);

  const handleRegSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateRegistrationInput({
      fullName: regName,
      nationalId,
      phone: regPhone,
      clinicId: regClinicId,
    });
    if (!res.valid) {
      setRegErrors(res.errors);
      setRegSuccess(null);
      return;
    }
    setRegErrors({});
    setRegSuccess(`Patient profile registered for ${regName.trim()}.`);
    onRegistrationComplete(
      regName.trim(),
      regClinicId as ClinicDepartment['id']
    );
  };

  const handleMedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = validateMedicineInput({
      patientName: medName,
      prescriptionCode: rxCode,
      deliveryMethod,
      notes: medNotes,
    });
    if (!res.valid) {
      setMedErrors(res.errors);
      setMedSuccess(null);
      return;
    }
    setMedErrors({});
    setMedSuccess(
      `Prescription ${rxCode.trim().toUpperCase()} submitted for ${deliveryMethod}. Pharmacy ticket #PH-24 is ready.`
    );
    setRxCode('');
    setMedNotes('');
  };

  const handleEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modal || modal.type !== 'event') return;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eventEmail.trim());
    if (eventAttendee.trim().length < 2 || !emailOk) {
      setEventError('Please enter your full name and a valid email address.');
      return;
    }
    setEventError(null);
    onEventReserved(modal.eventItem.id);
    setEventSuccess(
      `Seat confirmed for ${eventAttendee.trim()} at ${modal.eventItem.title}.`
    );
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={
            modal.type === 'registration'
              ? 'Clinic Registration'
              : modal.type === 'medicine'
                ? 'Medicine Submission'
                : 'Event Reservation'
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#07262e]/55 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-3xl border border-[#dce8ec] shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#f4f8fa] border-b border-[#e2edf0] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#e3f2f5] text-[#0e6273] flex items-center justify-center">
                  {modal.type === 'registration' && <ClipboardCheck className="w-5 h-5" />}
                  {modal.type === 'medicine' && <Pill className="w-5 h-5" />}
                  {modal.type === 'event' && <Ticket className="w-5 h-5" />}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0f242c]">
                  {modal.type === 'registration' && 'Express Clinic Registration'}
                  {modal.type === 'medicine' && 'Medicine & Refill Submission'}
                  {modal.type === 'event' && 'Reserve Program Seat'}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-9 h-9 rounded-xl hover:bg-[#e5eff2] text-[#4b6570] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {modal.type === 'registration' && (
                <form onSubmit={handleRegSubmit} noValidate className="space-y-4">
                  <div>
                    <label
                      htmlFor="reg-full-name"
                      className="block text-sm font-semibold text-[#0f242c] mb-1"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="reg-full-name"
                      type="text"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    />
                    {regErrors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{regErrors.fullName}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="reg-national-id"
                        className="block text-sm font-semibold text-[#0f242c] mb-1"
                      >
                        Patient / ID Number
                      </label>
                      <input
                        id="reg-national-id"
                        type="text"
                        value={nationalId}
                        onChange={(e) => setNationalId(e.target.value)}
                        placeholder="MR-2025-4410"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                      />
                      {regErrors.nationalId && (
                        <p className="text-xs text-red-600 mt-1">{regErrors.nationalId}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="reg-phone"
                        className="block text-sm font-semibold text-[#0f242c] mb-1"
                      >
                        Phone Number
                      </label>
                      <input
                        id="reg-phone"
                        type="tel"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        placeholder="+62 812 3456 7890"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                      />
                      {regErrors.phone && (
                        <p className="text-xs text-red-600 mt-1">{regErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reg-clinic"
                      className="block text-sm font-semibold text-[#0f242c] mb-1"
                    >
                      Preferred Clinic
                    </label>
                    <select
                      id="reg-clinic"
                      value={regClinicId}
                      onChange={(e) => setRegClinicId(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    >
                      {clinics.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} Clinic ({c.floor})
                        </option>
                      ))}
                    </select>
                  </div>

                  {regSuccess && (
                    <div
                      role="status"
                      className="p-3.5 rounded-xl bg-[#e6f5ee] border border-[#b4e2ca] text-sm text-[#125536] flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{regSuccess}</span>
                    </div>
                  )}

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl border border-[#d6e4e8] text-sm font-semibold text-[#48636d] hover:bg-[#f4f8fa] cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#0e6273] hover:bg-[#094b59] text-white text-sm font-semibold cursor-pointer"
                    >
                      Complete Registration
                    </button>
                  </div>
                </form>
              )}

              {modal.type === 'medicine' && (
                <form onSubmit={handleMedSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="med-patient"
                        className="block text-sm font-semibold text-[#0f242c] mb-1"
                      >
                        Patient Name
                      </label>
                      <input
                        id="med-patient"
                        type="text"
                        value={medName}
                        onChange={(e) => setMedName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                      />
                      {medErrors.patientName && (
                        <p className="text-xs text-red-600 mt-1">{medErrors.patientName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="med-rx"
                        className="block text-sm font-semibold text-[#0f242c] mb-1"
                      >
                        Prescription Code
                      </label>
                      <input
                        id="med-rx"
                        type="text"
                        value={rxCode}
                        onChange={(e) => setRxCode(e.target.value)}
                        placeholder="RX-2025-841"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                      />
                      {medErrors.prescriptionCode && (
                        <p className="text-xs text-red-600 mt-1">{medErrors.prescriptionCode}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="block text-sm font-semibold text-[#0f242c] mb-1.5">
                      Fulfillment Option
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Pickup at Pharmacy', 'Courier Delivery'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setDeliveryMethod(method)}
                          aria-pressed={deliveryMethod === method}
                          className={`py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            deliveryMethod === method
                              ? 'bg-[#0e6273] border-[#0e6273] text-white'
                              : 'bg-[#f6fafb] border-[#d6e4e8] text-[#39545f]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="med-notes"
                      className="block text-sm font-semibold text-[#0f242c] mb-1"
                    >
                      Medication Items &amp; Notes
                    </label>
                    <textarea
                      id="med-notes"
                      rows={3}
                      value={medNotes}
                      onChange={(e) => setMedNotes(e.target.value)}
                      placeholder="List medication names or dosage notes..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0e6273] resize-none"
                    />
                    {medErrors.notes && (
                      <p className="text-xs text-red-600 mt-1">{medErrors.notes}</p>
                    )}
                  </div>

                  {medSuccess && (
                    <div
                      role="status"
                      className="p-3.5 rounded-xl bg-[#e6f5ee] border border-[#b4e2ca] text-sm text-[#125536] flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{medSuccess}</span>
                    </div>
                  )}

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl border border-[#d6e4e8] text-sm font-semibold text-[#48636d] hover:bg-[#f4f8fa] cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#0e6273] hover:bg-[#094b59] text-white text-sm font-semibold cursor-pointer"
                    >
                      Submit Prescription
                    </button>
                  </div>
                </form>
              )}

              {modal.type === 'event' && (
                <form onSubmit={handleEventSubmit} noValidate className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#f4f8fa] border border-[#e0ecef]">
                    <p className="text-xs font-semibold text-[#0e6273]">
                      {modal.eventItem.category} · {modal.eventItem.dateLabel}
                    </p>
                    <h4 className="font-display text-base font-bold text-[#0f242c] mt-1">
                      {modal.eventItem.title}
                    </h4>
                    <p className="text-xs text-[#57727d] mt-1">
                      {modal.eventItem.location} · {modal.eventItem.timeLabel}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="evt-name"
                      className="block text-sm font-semibold text-[#0f242c] mb-1"
                    >
                      Attendee Name
                    </label>
                    <input
                      id="evt-name"
                      type="text"
                      value={eventAttendee}
                      onChange={(e) => setEventAttendee(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="evt-email"
                      className="block text-sm font-semibold text-[#0f242c] mb-1"
                    >
                      Confirmation Email
                    </label>
                    <input
                      id="evt-email"
                      type="email"
                      value={eventEmail}
                      onChange={(e) => setEventEmail(e.target.value)}
                      placeholder="aurelia@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#d6e4e8] text-sm focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    />
                  </div>

                  {eventError && <p className="text-xs text-red-600">{eventError}</p>}

                  {eventSuccess && (
                    <div
                      role="status"
                      className="p-3.5 rounded-xl bg-[#e6f5ee] border border-[#b4e2ca] text-sm text-[#125536] flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>{eventSuccess}</span>
                    </div>
                  )}

                  <div className="flex justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2.5 rounded-xl border border-[#d6e4e8] text-sm font-semibold text-[#48636d] hover:bg-[#f4f8fa] cursor-pointer"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-[#0e6273] hover:bg-[#094b59] text-white text-sm font-semibold cursor-pointer"
                    >
                      Confirm Seat
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
