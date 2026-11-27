'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import {
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  MapPin,
  Phone,
  Star,
  Stethoscope,
  Upload,
  UserCheck,
  Video,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  validateBookingInput,
  type ClinicCategoryId,
  type ConsultationMode,
  type DateOption,
} from '@/lib/clinic-logic';
import type { UiDoctorProfile } from '@/lib/clinic-data';
import { SplitHeadline } from './SplitHeadline';

export type DoctorStudioTab = 'appointment' | 'schedule' | 'about';

interface DoctorBookingStudioProps {
  doctors: UiDoctorProfile[];
  selectedDoctor: UiDoctorProfile;
  onSelectDoctor: (doctor: UiDoctorProfile) => void;
  selectedClinicId: ClinicCategoryId;
  onResetClinicFilter: () => void;
  dateOptions: DateOption[];
  activeTab: DoctorStudioTab;
  onTabChange: (tab: DoctorStudioTab) => void;
  patientName: string;
  onConfirmBooking: (payload: {
    doctor: UiDoctorProfile;
    patientName: string;
    dateOption: DateOption;
    timeSlot: string;
    mode: ConsultationMode;
    symptom: string;
    attachmentName?: string;
  }) => void;
}

export function DoctorBookingStudio({
  doctors,
  selectedDoctor,
  onSelectDoctor,
  selectedClinicId,
  onResetClinicFilter,
  dateOptions,
  activeTab,
  onTabChange,
  patientName,
  onConfirmBooking,
}: DoctorBookingStudioProps) {
  const [mode, setMode] = useState<ConsultationMode>('Online');
  const [selectedDateId, setSelectedDateId] = useState<string>(dateOptions[3]?.id ?? '2025-11-20');
  const [selectedTime, setSelectedTime] = useState<string>('09:00');
  const [bookingName, setBookingName] = useState<string>(patientName);
  const [symptom, setSymptom] = useState<string>(
    'My knee hurts when I walk or bend it. It feels stiff and sometimes swollen, especially after standing for a long time.'
  );
  const [attachmentName, setAttachmentName] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [bookingSuccessBanner, setBookingSuccessBanner] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleDoctorPick = (doc: UiDoctorProfile) => {
    onSelectDoctor(doc);
    if (!doc.availableTimeSlots.includes(selectedTime)) {
      setSelectedTime(doc.availableTimeSlots[0] ?? '09:00');
    }
    setBookingSuccessBanner(null);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachmentName(`${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingInput({
      patientName: bookingName,
      dateId: selectedDateId,
      timeSlot: selectedTime,
      mode,
      symptom,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setBookingSuccessBanner(null);
      return;
    }

    const pickedDate =
      dateOptions.find((d) => d.id === selectedDateId) ?? dateOptions[0];

    setErrors({});
    onConfirmBooking({
      doctor: selectedDoctor,
      patientName: bookingName.trim(),
      dateOption: pickedDate,
      timeSlot: selectedTime,
      mode,
      symptom: symptom.trim(),
      attachmentName: attachmentName || undefined,
    });
    setBookingSuccessBanner(
      `Appointment confirmed with ${selectedDoctor.name} for ${pickedDate.fullLabel} at ${selectedTime}. Your live Queue Pass has been updated below.`
    );
  };

  return (
    <section id="doctors" className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#0e6273] mb-1.5">
              Specialist Booking Studio
            </p>
            <SplitHeadline
              as="h2"
              text="Choose your specialist and reserve an appointment"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f242c] max-w-2xl"
            />
          </div>
          {selectedClinicId !== 'all' && (
            <button
              type="button"
              onClick={onResetClinicFilter}
              className="px-3.5 py-2 rounded-xl border border-[#cfe0e5] bg-white hover:bg-[#eef6f8] text-xs sm:text-sm font-medium text-[#0e6273] transition-colors cursor-pointer"
            >
              Reset Clinic Filter ({selectedClinicId})
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Specialist Roster */}
          <div className="lg:col-span-5 space-y-3">
            {doctors.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#dce8ec] p-6 text-center">
                <Stethoscope className="w-8 h-8 text-[#0e6273] mx-auto mb-2" />
                <p className="text-base font-semibold text-[#0f242c]">
                  No specialists in this filter
                </p>
                <p className="text-sm text-[#5d7782] mt-1">
                  Reset the filter to view all available doctors.
                </p>
                <button
                  type="button"
                  onClick={onResetClinicFilter}
                  className="mt-4 px-4 py-2 rounded-xl bg-[#0e6273] text-white text-sm font-semibold hover:bg-[#094b59] transition-colors cursor-pointer"
                >
                  View All Specialists
                </button>
              </div>
            ) : (
              doctors.map((doc, idx) => {
                const isSelected = doc.id === selectedDoctor.id;
                return (
                  <motion.button
                    key={doc.id}
                    type="button"
                    onClick={() => handleDoctorPick(doc)}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    whileHover={{ y: -2 }}
                    transition={{
                      duration: 0.22,
                      delay: Math.min(idx * 0.05, 0.2),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    aria-pressed={isSelected}
                    className={`w-full text-left rounded-2xl p-4 border transition-colors cursor-pointer flex items-center gap-4 ${
                      isSelected
                        ? 'bg-[#e9f5f7] border-[#0e6273] shadow-[0_6px_20px_rgba(14,98,115,0.1)]'
                        : 'bg-white border-[#dce8ec] hover:border-[#9dcad4]'
                    }`}
                  >
                    <div className="relative w-16 h-16 rounded-2xl overflow-hidden bg-[#dff0f3] shrink-0 flex items-center justify-center">
                      {doc.portraitAsset ? (
                        <Image
                          src={doc.portraitAsset}
                          alt={doc.name}
                          fill
                          sizes="64px"
                          referrerPolicy="no-referrer"
                          className="object-cover object-top"
                        />
                      ) : (
                        <Stethoscope className="w-7 h-7 text-[#0e6273]" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0e6273]">
                          {doc.title}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#3b5661] font-mono-tabular">
                          <Star className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]" />
                          {doc.rating}
                        </span>
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0f242c] truncate mt-0.5">
                        {doc.name}
                      </h3>
                      <p className="text-xs text-[#57727d] mt-1 font-mono-tabular">
                        {doc.experienceYears} · {doc.patientsTreated}
                      </p>
                    </div>
                  </motion.button>
                );
              })
            )}
          </div>

          {/* Right Column: Doctor Profile & Booking Form (matching Screen 2) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white rounded-3xl border border-[#dce8ec] shadow-[0_12px_36px_rgba(10,75,89,0.06)] overflow-hidden"
          >
            {/* Doctor Hero Card Header */}
            <div className="bg-gradient-to-br from-[#eef7f9] via-[#f7fbfc] to-white p-6 sm:p-7 border-b border-[#e4eff2]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="space-y-3 flex-1">
                  <p className="text-sm font-semibold text-[#0e6273]">
                    {selectedDoctor.title}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f242c] tracking-tight">
                    {selectedDoctor.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4f6a75]">
                    {selectedDoctor.tags.join(' · ')}
                  </p>

                  <div className="flex flex-wrap items-center gap-6 pt-2">
                    <div>
                      <p className="font-display text-base font-bold text-[#0f242c] font-mono-tabular">
                        {selectedDoctor.experienceYears}
                      </p>
                      <p className="text-xs text-[#5d7782]">Experience</p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-[#0f242c] font-mono-tabular">
                        {selectedDoctor.patientsTreated}
                      </p>
                      <p className="text-xs text-[#5d7782]">Treated</p>
                    </div>
                    <div>
                      <p className="font-display text-base font-bold text-[#0e6273] font-mono-tabular">
                        {selectedDoctor.consultationFee}
                      </p>
                      <p className="text-xs text-[#5d7782]">Per Visit</p>
                    </div>
                  </div>
                </div>

                <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-[#dff0f3] border border-[#cfe3e8] shrink-0 flex items-center justify-center">
                  {selectedDoctor.portraitAsset ? (
                    <Image
                      src={selectedDoctor.portraitAsset}
                      alt={selectedDoctor.name}
                      fill
                      sizes="144px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  ) : (
                    <Stethoscope className="w-12 h-12 text-[#0e6273]" />
                  )}
                </div>
              </div>

              {/* Tabs: Appointment | Schedule | About */}
              <div
                role="tablist"
                aria-label="Doctor information tabs"
                className="flex items-center gap-6 mt-6 border-b border-[#dde9ed]"
              >
                {(['appointment', 'schedule', 'about'] as const).map((tabKey) => {
                  const isActive = activeTab === tabKey;
                  const label =
                    tabKey === 'appointment'
                      ? 'Appointment'
                      : tabKey === 'schedule'
                        ? 'Schedule'
                        : 'About';

                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onTabChange(tabKey)}
                      className={`pb-3 text-sm font-semibold transition-colors relative cursor-pointer whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'text-[#0e6273]'
                          : 'text-[#617b85] hover:text-[#0f242c]'
                      }`}
                    >
                      {label}
                      {isActive && (
                        <span className="absolute left-0 right-0 bottom-0 h-0.5 rounded-full bg-[#0e6273]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content Area */}
            <div className="p-6 sm:p-7">
              {activeTab === 'appointment' && (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Consultation Mode Toggle: Hospital | Online */}
                  <div>
                    <span className="block text-xs font-semibold text-[#546e78] mb-2">
                      Consultation Mode
                    </span>
                    <div className="grid grid-cols-2 gap-3 p-1 bg-[#f3f8fa] rounded-2xl border border-[#e0ecef]">
                      {(['Hospital', 'Online'] as const).map((option) => {
                        const active = mode === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setMode(option)}
                            aria-pressed={active}
                            className={`py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                              active
                                ? 'bg-[#0e6273] text-white shadow-sm'
                                : 'text-[#48636d] hover:text-[#0f242c]'
                            }`}
                          >
                            {option === 'Hospital' ? (
                              <MapPin className="w-4 h-4" />
                            ) : (
                              <Video className="w-4 h-4" />
                            )}
                            <span>{option}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Date Selector */}
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-sm font-semibold text-[#0f242c]">
                        Available Date &amp; Time
                      </span>
                      <span className="text-xs text-[#5e7984] inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        November 2025
                      </span>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                      {dateOptions.map((dateObj) => {
                        const isSelected = selectedDateId === dateObj.id;
                        return (
                          <button
                            key={dateObj.id}
                            type="button"
                            disabled={!dateObj.available}
                            onClick={() => setSelectedDateId(dateObj.id)}
                            aria-pressed={isSelected}
                            className={`py-2.5 px-2 rounded-xl border text-center transition-all ${
                              !dateObj.available
                                ? 'bg-[#f6f9fa] border-[#ebf1f3] text-[#a7b9c0] cursor-not-allowed'
                                : isSelected
                                  ? 'bg-[#0e6273] border-[#0e6273] text-white shadow-sm cursor-pointer'
                                  : 'bg-[#f7fafb] border-[#e0ecef] text-[#0f242c] hover:border-[#8ec2cd] cursor-pointer'
                            }`}
                          >
                            <span className="block font-display text-base font-bold font-mono-tabular">
                              {dateObj.dayNum}
                            </span>
                            <span
                              className={`block text-xs mt-0.5 ${
                                isSelected ? 'text-[#d3eef3]' : 'text-[#5b7782]'
                              }`}
                            >
                              {dateObj.weekday}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.dateId && (
                      <p className="text-xs text-red-600 mt-1.5">{errors.dateId}</p>
                    )}

                    {/* Time Slots */}
                    <div className="grid grid-cols-4 gap-2.5 mt-3.5">
                      {selectedDoctor.availableTimeSlots.map((slot) => {
                        const isPicked = selectedTime === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            aria-pressed={isPicked}
                            className={`py-2.5 px-3 rounded-xl border text-sm font-medium font-mono-tabular transition-all cursor-pointer ${
                              isPicked
                                ? 'bg-[#0e6273] border-[#0e6273] text-white shadow-sm'
                                : 'bg-white border-[#dbe7eb] text-[#173540] hover:border-[#0e6273]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                    {errors.timeSlot && (
                      <p className="text-xs text-red-600 mt-1.5">{errors.timeSlot}</p>
                    )}
                  </div>

                  {/* Patient Name */}
                  <div>
                    <label
                      htmlFor="booking-patient-name"
                      className="block text-sm font-semibold text-[#0f242c] mb-1.5"
                    >
                      Patient Full Name
                    </label>
                    <input
                      id="booking-patient-name"
                      type="text"
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      placeholder="Enter patient name"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6e4e8] bg-white text-sm text-[#0f242c] focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    />
                    {errors.patientName && (
                      <p className="text-xs text-red-600 mt-1">{errors.patientName}</p>
                    )}
                  </div>

                  {/* Symptom Textarea with live character counter */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="booking-symptom"
                        className="text-sm font-semibold text-[#0f242c]"
                      >
                        Your Symptom <span className="text-[#69828d] font-normal">(Optional)</span>
                      </label>
                      <span className="text-xs text-[#69828d] font-mono-tabular">
                        {symptom.length}/300
                      </span>
                    </div>
                    <textarea
                      id="booking-symptom"
                      rows={3}
                      maxLength={300}
                      value={symptom}
                      onChange={(e) => setSymptom(e.target.value)}
                      placeholder="Describe your symptoms or questions for the doctor..."
                      className="w-full px-4 py-3 rounded-xl border border-[#d6e4e8] bg-white text-sm text-[#0f242c] focus:outline-none focus:ring-2 focus:ring-[#0e6273] resize-none"
                    />
                    {errors.symptom && (
                      <p className="text-xs text-red-600 mt-1">{errors.symptom}</p>
                    )}
                  </div>

                  {/* Medical Document Upload */}
                  <div>
                    <span className="block text-sm font-semibold text-[#0f242c] mb-1">
                      Medical Document <span className="text-[#69828d] font-normal">(Optional)</span>
                    </span>
                    <p className="text-xs text-[#647e88] mb-2">
                      Example: latest medical checkup or referral document (PDF, JPG, PNG)
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.png,.jpg,.jpeg"
                      onChange={handleFileChange}
                      className="sr-only"
                      id="medical-doc-upload"
                    />
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#9cc4ce] bg-[#f6fafb] hover:bg-[#eaf4f6] text-xs sm:text-sm font-medium text-[#0e6273] transition-colors cursor-pointer"
                      >
                        <Upload className="w-4 h-4" />
                        <span>Attach Medical Document</span>
                      </button>

                      {attachmentName && (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#e8f4f6] text-xs font-medium text-[#0a4b59]">
                          <FileText className="w-3.5 h-3.5" />
                          <span>{attachmentName}</span>
                          <button
                            type="button"
                            onClick={() => {
                              setAttachmentName('');
                              if (fileInputRef.current) fileInputRef.current.value = '';
                            }}
                            aria-label="Remove attached medical document"
                            className="hover:text-red-600 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {bookingSuccessBanner && (
                    <div
                      role="status"
                      className="p-4 rounded-2xl bg-[#e6f5ee] border border-[#b4e2ca] text-sm text-[#125536] flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#167e4d]" />
                      <span>{bookingSuccessBanner}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl bg-[#0e6273] hover:bg-[#094b59] active:scale-[0.99] text-white font-semibold text-sm sm:text-base transition-all cursor-pointer"
                  >
                    Confirm Appointment &amp; Issue Queue Pass
                  </button>
                </form>
              )}

              {activeTab === 'schedule' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="font-display text-base font-bold text-[#0f242c]">
                      Weekly Consultation Hours
                    </h4>
                    <span className="text-xs text-[#5d7782]">Time Zone: WITA (UTC+8)</span>
                  </div>
                  <div className="divide-y divide-[#eaf1f3] border border-[#e2edf0] rounded-2xl overflow-hidden">
                    {selectedDoctor.weeklySchedule.map((row) => (
                      <div
                        key={row.day}
                        className="px-4 py-3 bg-white flex flex-wrap items-center justify-between gap-3 text-sm"
                      >
                        <span className="font-semibold text-[#0f242c] w-28">{row.day}</span>
                        <div className="flex items-center gap-2 text-[#47616b] font-mono-tabular text-xs sm:text-sm">
                          <MapPin className="w-3.5 h-3.5 text-[#0e6273]" />
                          <span>Hospital: {row.hospitalHours}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[#47616b] font-mono-tabular text-xs sm:text-sm">
                          <Video className="w-3.5 h-3.5 text-[#0e6273]" />
                          <span>Online: {row.onlineHours}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onTabChange('appointment')}
                    className="w-full py-3 px-4 rounded-xl bg-[#0e6273] hover:bg-[#094b59] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Proceed to Book Appointment
                  </button>
                </div>
              )}

              {activeTab === 'about' && (
                <div className="space-y-5">
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0f242c] mb-1.5">
                      Clinical Biography
                    </h4>
                    <p className="text-sm text-[#4a646e] leading-relaxed">{selectedDoctor.bio}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-[#f6fafb] border border-[#e3eef1]">
                      <div className="flex items-center gap-2 text-[#0e6273] text-xs font-semibold mb-1">
                        <GraduationCap className="w-4 h-4" />
                        <span>Credentials</span>
                      </div>
                      <p className="text-sm font-medium text-[#0f242c]">
                        {selectedDoctor.education}
                      </p>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#f6fafb] border border-[#e3eef1]">
                      <div className="flex items-center gap-2 text-[#0e6273] text-xs font-semibold mb-1">
                        <UserCheck className="w-4 h-4" />
                        <span>Care Focus</span>
                      </div>
                      <p className="text-sm font-medium text-[#0f242c]">
                        {selectedDoctor.tags.slice(0, 3).join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl border border-[#e3eef1] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-sm text-[#39545f]">
                      <Clock className="w-4 h-4 text-[#0e6273]" />
                      <span>Average consultation duration: 25 minutes</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onTabChange('appointment')}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e6273] hover:text-[#094b59] cursor-pointer"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Book Consultation</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
