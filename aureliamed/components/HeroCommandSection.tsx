'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  HelpCircle,
  Hourglass,
  Pill,
  Search,
  Stethoscope,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ClinicDepartment, QueueTicket } from '@/lib/clinic-logic';
import type { UiDoctorProfile } from '@/lib/clinic-data';
import { SplitHeadline } from './SplitHeadline';

interface HeroCommandSectionProps {
  patientName: string;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  matchedDoctors: UiDoctorProfile[];
  matchedClinics: ClinicDepartment[];
  onSelectDoctorFromSearch: (doctor: UiDoctorProfile) => void;
  onSelectClinicFromSearch: (clinicId: ClinicDepartment['id']) => void;
  activeQueues: QueueTicket[];
  selectedQueueIndex: number;
  onSelectQueueIndex: (index: number) => void;
  onOpenQueuePass: () => void;
  onOpenRegistrationModal: () => void;
  onOpenDoctorSchedule: () => void;
  onOpenBookingStudio: () => void;
  onOpenMedicineModal: () => void;
  onJumpToContact: () => void;
}

export function HeroCommandSection({
  patientName,
  searchQuery,
  onSearchChange,
  matchedDoctors,
  matchedClinics,
  onSelectDoctorFromSearch,
  onSelectClinicFromSearch,
  activeQueues,
  selectedQueueIndex,
  onSelectQueueIndex,
  onOpenQueuePass,
  onOpenRegistrationModal,
  onOpenDoctorSchedule,
  onOpenBookingStudio,
  onOpenMedicineModal,
  onJumpToContact,
}: HeroCommandSectionProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [showReminderDetail, setShowReminderDetail] = useState(false);

  const currentQueue = activeQueues[selectedQueueIndex] ?? activeQueues[0];
  const hasSearchResults =
    searchQuery.trim().length > 0 &&
    (matchedDoctors.length > 0 || matchedClinics.length > 0);

  const quickActions = [
    {
      id: 'clinic-reg',
      label: 'Clinic Registration',
      icon: ClipboardCheck,
      onClick: onOpenRegistrationModal,
    },
    {
      id: 'doc-schedule',
      label: 'Doctor Schedule',
      icon: CalendarDays,
      onClick: onOpenDoctorSchedule,
    },
    {
      id: 'doc-appointment',
      label: 'Doctor Appointment',
      icon: Stethoscope,
      onClick: onOpenBookingStudio,
    },
    {
      id: 'clinics-queue',
      label: 'Clinics Queue',
      icon: Hourglass,
      onClick: onOpenQueuePass,
    },
    {
      id: 'medicine-sub',
      label: 'Medicine Submission',
      icon: Pill,
      onClick: onOpenMedicineModal,
    },
  ];

  const handleCycleQueue = (dir: -1 | 1) => {
    if (activeQueues.length <= 1) return;
    const next = (selectedQueueIndex + dir + activeQueues.length) % activeQueues.length;
    onSelectQueueIndex(next);
  };

  return (
    <section id="overview" className="pt-16">
      <div className="hero-teal-surface text-white relative overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-14 lg:pb-16">
          {/* Top Greeting & Utility Row */}
          <div className="flex flex-nowrap items-center justify-between gap-3 mb-7">
            <div className="min-w-0">
              <p className="text-sm font-medium text-[#b9e1e9] truncate">
                Morning, {patientName.split(' ')[0]}
                <span className="hidden sm:inline"> · Digital Outpatient Care</span>
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowReminderDetail((prev) => !prev)}
                aria-label="Toggle checkup notification details"
                aria-expanded={showReminderDetail}
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
              >
                <Bell className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onJumpToContact}
                aria-label="Go to patient support and contact form"
                className="inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/12 hover:bg-white/20 border border-white/15 text-white transition-colors cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2-Column Balanced Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Column: Headline, Search, Reminder */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <SplitHeadline
                  as="h1"
                  immediate
                  text="Let us help you feel better, without the waiting room."
                  className="font-display text-[clamp(2.1rem,3.8vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-white max-w-2xl"
                />
                <p className="text-base sm:text-lg text-[#d2edf2] max-w-xl leading-relaxed">
                  Book hospital or online consultations across eight specialist clinics, submit
                  prescriptions, and track your live QR queue turn in real time.
                </p>
              </div>

              {/* Search Doctor or Clinic Bar */}
              <div className="relative max-w-xl">
                <label htmlFor="global-clinic-search" className="sr-only">
                  Search doctor or clinic
                </label>
                <div className="relative flex items-center">
                  <Search
                    aria-hidden="true"
                    className="w-5 h-5 text-[#4f727e] absolute left-4 pointer-events-none"
                  />
                  <input
                    id="global-clinic-search"
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onBlur={() => {
                      setTimeout(() => setSearchFocused(false), 180);
                    }}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search doctor or clinic..."
                    className="w-full h-13 pl-12 pr-11 rounded-2xl bg-white text-[#0f242c] placeholder:text-[#6f8791] text-sm sm:text-base shadow-sm border border-white/40 focus:outline-none focus:ring-2 focus:ring-[#9ce0ec]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => onSearchChange('')}
                      aria-label="Clear search query"
                      className="absolute right-3 w-8 h-8 rounded-lg flex items-center justify-center text-[#5b7782] hover:bg-[#eef5f7] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Live Search Dropdown */}
                {searchFocused && searchQuery.trim().length > 0 && (
                  <div
                    role="listbox"
                    aria-label="Search suggestions"
                    className="absolute left-0 right-0 top-full mt-2 bg-white text-[#0f242c] rounded-2xl shadow-xl border border-[#d6e4e8] p-2 z-30 max-h-72 overflow-y-auto"
                  >
                    {!hasSearchResults ? (
                      <p className="px-3 py-4 text-sm text-[#5d7782] text-center">
                        No matching doctors or clinics found for &ldquo;{searchQuery}&rdquo;.
                      </p>
                    ) : (
                      <>
                        {matchedClinics.length > 0 && (
                          <div className="px-2 py-1">
                            <p className="px-2 py-1 text-xs font-semibold text-[#5d7782]">
                              Hospital Clinics
                            </p>
                            {matchedClinics.map((clinic) => (
                              <button
                                key={clinic.id}
                                type="button"
                                onMouseDown={() => onSelectClinicFromSearch(clinic.id)}
                                className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#eef6f8] flex items-center justify-between text-sm transition-colors cursor-pointer"
                              >
                                <span className="font-medium text-[#0a4b59]">
                                  {clinic.name} Clinic
                                </span>
                                <span className="text-xs text-[#647e88]">{clinic.floor}</span>
                              </button>
                            ))}
                          </div>
                        )}
                        {matchedDoctors.length > 0 && (
                          <div className="px-2 py-1 border-t border-[#edf3f5] mt-1">
                            <p className="px-2 py-1 text-xs font-semibold text-[#5d7782]">
                              Specialist Doctors
                            </p>
                            {matchedDoctors.map((doc) => (
                              <button
                                key={doc.id}
                                type="button"
                                onMouseDown={() => onSelectDoctorFromSearch(doc)}
                                className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#eef6f8] flex items-center justify-between text-sm transition-colors cursor-pointer"
                              >
                                <span className="font-medium text-[#0f242c]">{doc.name}</span>
                                <span className="text-xs text-[#0e6273] font-medium">
                                  {doc.title}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Next Medical Checkup Reminder Banner */}
              <div className="max-w-xl">
                <button
                  type="button"
                  onClick={() => setShowReminderDetail((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-4 px-4 py-3 rounded-2xl bg-[#083f4b]/80 hover:bg-[#073640] border border-white/12 text-left transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 text-sm text-[#e7f6f9]">
                    <Bell className="w-4 h-4 text-[#8ad8e6] shrink-0" />
                    <span className="font-medium">Your next medical checkup</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#b5e4ed] shrink-0">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Tomorrow</span>
                  </div>
                </button>

                {showReminderDetail && currentQueue && (
                  <div className="mt-2 px-4 py-3 rounded-xl bg-white/12 border border-white/15 text-xs sm:text-sm text-[#e4f5f8] flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Scheduled with <strong>{currentQueue.doctorName}</strong> ({currentQueue.mode})
                      on {currentQueue.reservationDate} at {currentQueue.reservationTime}.
                    </span>
                    <button
                      type="button"
                      onClick={onOpenQueuePass}
                      className="underline font-semibold text-white hover:text-[#aee8f2] cursor-pointer"
                    >
                      Open Queue Pass
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Live Active Queue Card (matching Screen 1 & 3) */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/12 backdrop-blur-md border border-white/20 rounded-3xl p-5 flex flex-col justify-between h-full shadow-[0_20px_50px_rgba(4,34,42,0.22)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-semibold tracking-wide text-[#bfe7ef]">
                      Active Queue
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCycleQueue(-1)}
                        aria-label="Previous active queue"
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCycleQueue(1)}
                        aria-label="Next active queue"
                        className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Clinic Header Strip */}
                  <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/15">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-white">
                        {currentQueue.clinicName} Queue
                      </h2>
                      <p className="text-xs sm:text-sm text-[#c6e8ef] mt-0.5 font-mono-tabular">
                        Current Queue {currentQueue.currentQueue} of {currentQueue.totalQueue} ·{' '}
                        {currentQueue.doctorName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenQueuePass}
                      aria-label="Inspect full queue details and QR pass"
                      className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center text-white shrink-0 transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {/* White Queue Ticket Sub-card */}
                  <div className="mt-4 bg-white text-[#0f242c] rounded-2xl p-4 sm:p-5 shadow-sm">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-2xl font-bold text-[#0a4b59] font-mono-tabular">
                          Queue {currentQueue.queueNumber}
                        </p>
                        <p className="text-sm text-[#546e78] mt-1 font-mono-tabular">
                          Your turn at {currentQueue.estimatedTurn}
                        </p>
                      </div>
                      <span className="text-xs font-medium text-[#0e6273]">
                        {currentQueue.mode}
                      </span>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#ebf2f4] flex items-center justify-between gap-2 text-xs text-[#546e78]">
                      <span>{currentQueue.reservationDate}</span>
                      <button
                        type="button"
                        onClick={onOpenQueuePass}
                        className="font-semibold text-[#0e6273] hover:text-[#094b59] inline-flex items-center gap-1 cursor-pointer"
                      >
                        <span>View QR Pass</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Pagination Indicators */}
                <div className="flex items-center justify-center gap-2 mt-4">
                  {activeQueues.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => onSelectQueueIndex(idx)}
                      aria-label={`Show active queue ${idx + 1}: ${q.clinicName}`}
                      aria-pressed={idx === selectedQueueIndex}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        idx === selectedQueueIndex ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/65'
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* 5 Quick Actions Strip (matching Screen 1 quick actions bar) */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <div className="bg-white rounded-2xl border border-[#dce8ec] shadow-[0_8px_30px_rgba(10,75,89,0.06)] p-3 sm:p-3.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.id}
                type="button"
                onClick={action.onClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#f6fafb] hover:bg-[#e8f4f6] border border-transparent hover:border-[#cde3e8] text-left transition-colors cursor-pointer"
              >
                <span className="w-9 h-9 rounded-xl bg-[#e0f1f4] text-[#094b59] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-xs xl:text-[13px] font-semibold text-[#16343e] leading-tight lg:whitespace-nowrap">
                  {action.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
