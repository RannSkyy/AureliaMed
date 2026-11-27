'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bone,
  Check,
  Clock,
  Copy,
  Info,
  Pill,
  RefreshCw,
} from 'lucide-react';
import { motion } from 'motion/react';
import { generateQrMatrix, type QueueTicket } from '@/lib/clinic-logic';
import { SplitHeadline } from './SplitHeadline';

interface QueuePassSectionProps {
  ticket: QueueTicket;
  onTogglePharmacyQueue: () => void;
  onAdvanceQueueStep: () => void;
  onBackToHome: () => void;
}

export function QueuePassSection({
  ticket,
  onTogglePharmacyQueue,
  onAdvanceQueueStep,
  onBackToHome,
}: QueuePassSectionProps) {
  const [copied, setCopied] = useState(false);

  const qrMatrix = useMemo(
    () =>
      generateQrMatrix(
        `${ticket.id}|${ticket.patientName}|${ticket.queueNumber}|${ticket.reservationDate}|${ticket.reservationTime}`
      ),
    [ticket.id, ticket.patientName, ticket.queueNumber, ticket.reservationDate, ticket.reservationTime]
  );

  const handleCopySummary = async () => {
    const summary = `AureliaMed Queue Pass (${ticket.id}) — ${ticket.clinicName} · ${ticket.doctorName} · Patient: ${ticket.patientName} · Queue #${ticket.queueNumber} · Turn: ${ticket.estimatedTurn} · Date: ${ticket.reservationDate}`;
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // Clipboard API may be unavailable in restricted contexts; visual confirmation still updates.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="queue" className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#0e6273] mb-1.5">
              Live Queue &amp; Digital Check-In
            </p>
            <SplitHeadline
              as="h2"
              text="Queue details and scannable clinic arrival pass"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f242c] max-w-2xl"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onAdvanceQueueStep}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#cfe0e5] bg-white hover:bg-[#eef6f8] text-xs sm:text-sm font-semibold text-[#0e6273] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Simulate Next Call</span>
            </button>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#cfe0e5] bg-white hover:bg-[#eef6f8] text-xs sm:text-sm font-semibold text-[#0f242c] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#167e4d]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#0e6273]" />
                  <span>Copy Pass</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 2-Column Pass Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-3xl border border-[#dce8ec] shadow-[0_14px_40px_rgba(10,75,89,0.07)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Panel: Teal Header + Live Queue Stats + Pharmacy Toggle */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="ticket-wave-surface text-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-semibold tracking-wide text-[#c3e9f0]">
                  Queue Details · {ticket.id}
                </span>
                <span className="text-xs font-mono-tabular text-[#d7f1f6]">
                  {ticket.mode} Visit
                </span>
              </div>

              <div className="bg-white text-[#0f242c] rounded-2xl p-5 shadow-md">
                <div className="flex items-center gap-3.5 pb-4 border-b border-[#edf3f5]">
                  <span className="w-11 h-11 rounded-xl bg-[#e6f4f6] text-[#0e6273] flex items-center justify-center shrink-0">
                    <Bone className="w-5 h-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-[#0f242c] truncate">
                      {ticket.clinicName}
                    </h3>
                    <p className="text-xs text-[#647e88] font-mono-tabular mt-0.5">
                      Registration time {ticket.registrationTime} · {ticket.doctorName}
                    </p>
                  </div>
                </div>

                <div className="py-4">
                  <p className="font-display text-2xl sm:text-3xl font-bold text-[#0a4b59] font-mono-tabular">
                    Queue {ticket.queueNumber}
                  </p>
                  <p className="text-sm text-[#57727d] mt-1 font-mono-tabular">
                    Current Queue {ticket.currentQueue} of {ticket.totalQueue}
                  </p>
                </div>

                <div className="bg-[#0e6273] text-white rounded-xl px-4 py-3 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#d6eff4]">
                    <Clock className="w-4 h-4" />
                    Your Turn at:
                  </span>
                  <span className="font-mono-tabular text-sm sm:text-base font-bold">
                    {ticket.estimatedTurn}
                  </span>
                </div>
              </div>
            </div>

            {/* Patient Details & Pharmacy Toggle */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-6 border-b border-[#eaf1f3]">
                <div>
                  <p className="text-xs text-[#647e88]">Patient Name</p>
                  <p className="text-sm sm:text-base font-semibold text-[#0f242c] mt-1">
                    {ticket.patientName}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#647e88]">Queue Number</p>
                  <p className="text-sm sm:text-base font-semibold text-[#0f242c] mt-1 font-mono-tabular">
                    {ticket.queueNumber}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#647e88]">Reservation Date</p>
                  <p className="text-sm sm:text-base font-semibold text-[#0f242c] mt-1 font-mono-tabular">
                    {ticket.reservationDate}
                  </p>
                </div>
              </div>

              {ticket.symptomNote && (
                <div className="p-4 rounded-2xl bg-[#f6fafb] border border-[#e3eef1]">
                  <p className="text-xs font-semibold text-[#546e78] mb-1">
                    Submitted Symptom Note
                  </p>
                  <p className="text-sm text-[#1e3c47] leading-relaxed">
                    {ticket.symptomNote}
                  </p>
                  {ticket.attachmentName && (
                    <p className="text-xs text-[#0e6273] font-medium mt-2">
                      Attached document: {ticket.attachmentName}
                    </p>
                  )}
                </div>
              )}

              {/* Pharmacy Queue Switch (matching Screen 3) */}
              <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#f4f8fa] border border-[#e0ecef]">
                <div className="flex items-start gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[#e3f2f5] text-[#0e6273] flex items-center justify-center shrink-0 mt-0.5">
                    <Pill className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0f242c]">Pharmacy Queue</p>
                    <p className="text-xs text-[#5b7782] mt-0.5">
                      Automatically join the pharmacy queue after your check-up
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={ticket.pharmacyQueueEnabled}
                  aria-label="Automatically join pharmacy queue after check-up"
                  onClick={onTogglePharmacyQueue}
                  className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${
                    ticket.pharmacyQueueEnabled ? 'bg-[#0e6273]' : 'bg-[#c5d6dc]'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow transition duration-200 ${
                      ticket.pharmacyQueueEnabled ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Scannable QR Code + Instructions + Back to Home */}
          <div className="lg:col-span-5 bg-[#f7fafb] border-t lg:border-t-0 lg:border-l border-[#e3eef1] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <div className="p-4 rounded-2xl bg-[#e8f4f6] border border-[#cde3e8] flex items-start gap-3">
                <Info className="w-4 h-4 text-[#0e6273] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#1a4954] leading-relaxed">
                  Scan this QR code at the {ticket.clinicName.toLowerCase()} administration kiosk
                  when your name is called and your queue number appears.
                </p>
              </div>

              {/* Crisp Deterministic QR Code Matrix */}
              <div className="mt-8 flex flex-col items-center">
                <div
                  aria-label={`Check-in QR code for ticket ${ticket.id}`}
                  className="p-5 rounded-3xl bg-white border border-[#dbe7eb] shadow-sm"
                >
                  <div
                    className="grid gap-[2px] bg-white"
                    style={{
                      gridTemplateColumns: `repeat(${qrMatrix.length}, minmax(0, 1fr))`,
                      width: '196px',
                      height: '196px',
                    }}
                  >
                    {qrMatrix.flatMap((row, rIdx) =>
                      row.map((filled, cIdx) => (
                        <div
                          key={`${rIdx}-${cIdx}`}
                          className={filled ? 'bg-[#0b252e] rounded-[1px]' : 'bg-white'}
                        />
                      ))
                    )}
                  </div>
                </div>
                <p className="mt-3 text-xs font-mono-tabular text-[#5d7782]">
                  Pass Code: {ticket.id} · {ticket.reservationTime} WITA
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onBackToHome}
              className="w-full py-3.5 px-5 rounded-xl bg-[#0e6273] hover:bg-[#094b59] text-white font-semibold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Back to Home</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
