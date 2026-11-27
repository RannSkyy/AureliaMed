'use client';

import React, { useState } from 'react';
import {
  Activity,
  Baby,
  Bone,
  Brain,
  Ear,
  Eye,
  HeartPulse,
  ShieldPlus,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import type { ClinicCategoryId, ClinicDepartment } from '@/lib/clinic-logic';
import { SplitHeadline } from './SplitHeadline';

interface ClinicsSectionProps {
  clinics: ClinicDepartment[];
  selectedClinicId: ClinicCategoryId;
  onSelectClinic: (clinicId: ClinicCategoryId) => void;
}

const CLINIC_ICONS: Record<ClinicDepartment['id'], React.ComponentType<{ className?: string }>> = {
  orthopedic: Bone,
  neuron: Brain,
  ent: Ear,
  cardiology: HeartPulse,
  children: Baby,
  psychology: Sparkles,
  eye: Eye,
  urology: ShieldPlus,
};

export function ClinicsSection({
  clinics,
  selectedClinicId,
  onSelectClinic,
}: ClinicsSectionProps) {
  const [expanded, setExpanded] = useState(true);
  const visibleClinics = expanded ? clinics : clinics.slice(0, 4);

  return (
    <section id="clinics" className="py-14 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold text-[#0e6273] mb-1.5">
              Hospital Clinics
            </p>
            <SplitHeadline
              as="h2"
              text="Specialized care across eight clinical departments"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f242c] max-w-2xl"
            />
          </div>

          <div className="flex items-center gap-3">
            {selectedClinicId !== 'all' && (
              <button
                type="button"
                onClick={() => onSelectClinic('all')}
                className="px-3.5 py-2 rounded-xl border border-[#cfe0e5] bg-white hover:bg-[#eef6f8] text-xs sm:text-sm font-medium text-[#0e6273] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show All Doctors
              </button>
            )}
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-sm font-semibold text-[#0e6273] hover:text-[#094b59] px-2 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {expanded ? 'Show Compact' : 'See All'}
            </button>
          </div>
        </div>

        {clinics.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#dce8ec] p-8 text-center">
            <Activity className="w-8 h-8 text-[#0e6273] mx-auto mb-3" />
            <p className="text-base font-semibold text-[#0f242c]">No clinics match your search</p>
            <p className="text-sm text-[#5d7782] mt-1">
              Clear the search query to browse all eight hospital clinics.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {visibleClinics.map((clinic, idx) => {
              const Icon = CLINIC_ICONS[clinic.id];
              const isSelected = selectedClinicId === clinic.id;

              return (
                <motion.button
                  key={clinic.id}
                  type="button"
                  onClick={() =>
                    onSelectClinic(isSelected ? 'all' : clinic.id)
                  }
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  aria-pressed={isSelected}
                  className={`text-left rounded-2xl p-5 border transition-colors cursor-pointer flex flex-col justify-between gap-4 ${
                    isSelected
                      ? 'bg-[#0e6273] text-white border-[#0e6273] shadow-[0_12px_30px_rgba(14,98,115,0.2)]'
                      : 'bg-white text-[#0f242c] border-[#dce8ec] hover:border-[#9dcad4] shadow-[0_2px_12px_rgba(15,36,44,0.03)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-white/15 text-white'
                          : 'bg-[#dff0f4] text-[#0a4b59]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </span>
                    <span
                      className={`text-xs font-mono-tabular ${
                        isSelected ? 'text-[#c9eaf0]' : 'text-[#5b7782]'
                      }`}
                    >
                      ~{clinic.waitEstimateMinutes}m wait
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`font-display text-lg font-semibold ${
                        isSelected ? 'text-white' : 'text-[#0f242c]'
                      }`}
                    >
                      {clinic.name}
                    </h3>
                    <p
                      className={`text-sm mt-1 leading-relaxed ${
                        isSelected ? 'text-[#d9f0f4]' : 'text-[#536c77]'
                      }`}
                    >
                      {clinic.shortDescription}
                    </p>
                  </div>

                  <div
                    className={`pt-3 border-t text-xs flex items-center justify-between ${
                      isSelected
                        ? 'border-white/15 text-[#cceaf0]'
                        : 'border-[#edf3f5] text-[#5e7984]'
                    }`}
                  >
                    <span>{clinic.floor}</span>
                    <span className="font-mono-tabular">
                      {clinic.activeDoctors} specialists
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
