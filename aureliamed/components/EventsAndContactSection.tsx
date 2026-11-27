'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { validateContactInput } from '@/lib/clinic-logic';
import type { HospitalEventItem } from '@/lib/clinic-data';
import { SplitHeadline } from './SplitHeadline';

interface EventsAndContactSectionProps {
  events: HospitalEventItem[];
  registeredEventIds: string[];
  onRegisterEventClick: (eventItem: HospitalEventItem) => void;
}

const CONTACT_DEPARTMENTS = [
  'General Patient Care',
  'Orthopedic Clinic',
  'Cardiology Clinic',
  'Neuron & Neurology Clinic',
  'ENT & Pediatrics',
  'Pharmacy & Medicine Refill',
  'Insurance & Billing Support',
];

export function EventsAndContactSection({
  events,
  registeredEventIds,
  onRegisterEventClick,
}: EventsAndContactSectionProps) {
  const [showAllEvents, setShowAllEvents] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [department, setDepartment] = useState(CONTACT_DEPARTMENTS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const visibleEvents = showAllEvents ? events : events.slice(0, 2);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactInput({
      fullName,
      email,
      phone,
      department,
      message,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedRef(null);
      return;
    }

    setErrors({});
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedRef(`CARE-${Math.floor(1000 + Math.random() * 9000)}`);
      setFullName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }, 350);
  };

  return (
    <>
      {/* Hospital Events Section (matching Screen 1 Events row) */}
      <section id="events" className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-semibold text-[#0e6273] mb-1.5">
                Hospital Events &amp; Programs
              </p>
              <SplitHeadline
                as="h2"
                text="Preventive checkups and community wellness sessions"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f242c] max-w-2xl"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowAllEvents((prev) => !prev)}
              className="text-sm font-semibold text-[#0e6273] hover:text-[#094b59] px-2 py-2 transition-colors cursor-pointer"
            >
              {showAllEvents ? 'Show Featured' : 'See All'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleEvents.map((ev, idx) => {
              const isRegistered = registeredEventIds.includes(ev.id);

              return (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(idx * 0.06, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-white rounded-3xl border border-[#dce8ec] overflow-hidden shadow-[0_6px_24px_rgba(10,75,89,0.04)] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative aspect-[4/3] w-full bg-[#e6f1f4] overflow-hidden">
                      <Image
                        src={ev.imageAsset}
                        alt={ev.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <p className="text-xs font-medium text-[#0e6273]">
                        {ev.category} · {ev.dateLabel}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[#0f242c] mt-1.5 leading-snug">
                        {ev.title}
                      </h3>
                      <p className="text-sm text-[#536c77] mt-2 leading-relaxed">
                        {ev.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-[#edf3f5] flex items-center justify-between gap-3">
                    <div className="text-xs text-[#5d7782] space-y-0.5">
                      <p className="inline-flex items-center gap-1.5 font-mono-tabular">
                        <Clock className="w-3.5 h-3.5 text-[#0e6273]" />
                        {ev.timeLabel}
                      </p>
                      <p className="inline-flex items-center gap-1.5 ml-3 font-mono-tabular">
                        <Users className="w-3.5 h-3.5 text-[#0e6273]" />
                        {isRegistered ? ev.seatsLeft - 1 : ev.seatsLeft} seats
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRegisterEventClick(ev)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isRegistered
                          ? 'bg-[#e6f5ee] text-[#125536] border border-[#b4e2ca]'
                          : 'bg-[#0e6273] hover:bg-[#094b59] text-white'
                      }`}
                    >
                      {isRegistered ? 'Seat Reserved' : 'Reserve Seat'}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact & Patient Support Section */}
      <section id="contact" className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl border border-[#dce8ec] shadow-[0_12px_36px_rgba(10,75,89,0.05)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Info Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <p className="text-sm font-semibold text-[#0e6273] mb-1.5">
                  Contact &amp; Patient Desk
                </p>
                <SplitHeadline
                  as="h2"
                  text="Reach our care coordination team directly"
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0f242c]"
                />
                <p className="text-sm sm:text-base text-[#536c77] mt-3 leading-relaxed">
                  Need help with referral documents, insurance verification, pharmacy pickup, or
                  rescheduling an outpatient queue? Send a message and our coordinator will reply
                  within one business hour.
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#ebf2f4]">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#e6f4f6] text-[#0e6273] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0f242c]">
                      AureliaMed Specialist Center
                    </p>
                    <p className="text-xs sm:text-sm text-[#57727d]">
                      Jl. Kesehatan Raya No. 48, Denpasar · Open Mon–Sat, 07:00–20:00 WITA
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#e6f4f6] text-[#0e6273] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0f242c]">
                      24/7 Clinical Triage Hotline
                    </p>
                    <p className="text-xs sm:text-sm text-[#57727d] font-mono-tabular">
                      +62 (361) 555-0194
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-[#e6f4f6] text-[#0e6273] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0f242c]">
                      Patient Desk Email
                    </p>
                    <p className="text-xs sm:text-sm text-[#57727d]">
                      care@aureliamed-clinic.org
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-sm font-semibold text-[#0f242c] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aurelia Sisca"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6e4e8] bg-[#fafcfd] text-sm text-[#0f242c] focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0f242c] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aurelia@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6e4e8] bg-[#fafcfd] text-sm text-[#0f242c] focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-semibold text-[#0f242c] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+62 812 3456 7890"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6e4e8] bg-[#fafcfd] text-sm text-[#0f242c] focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-department"
                      className="block text-sm font-semibold text-[#0f242c] mb-1.5"
                    >
                      Department
                    </label>
                    <select
                      id="contact-department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#d6e4e8] bg-[#fafcfd] text-sm text-[#0f242c] focus:outline-none focus:ring-2 focus:ring-[#0e6273]"
                    >
                      {CONTACT_DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                    {errors.department && (
                      <p className="text-xs text-red-600 mt-1">{errors.department}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0f242c] mb-1.5"
                  >
                    Inquiry Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your appointment question, medical document inquiry, or callback request..."
                    className="w-full px-4 py-3 rounded-xl border border-[#d6e4e8] bg-[#fafcfd] text-sm text-[#0f242c] focus:outline-none focus:ring-2 focus:ring-[#0e6273] resize-none"
                  />
                  {errors.message && (
                    <p className="text-xs text-red-600 mt-1">{errors.message}</p>
                  )}
                </div>

                {submittedRef && (
                  <div
                    role="status"
                    className="p-4 rounded-2xl bg-[#e6f5ee] border border-[#b4e2ca] text-sm text-[#125536] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#167e4d]" />
                    <span>
                      Inquiry sent successfully (Reference{' '}
                      <strong className="font-mono-tabular">{submittedRef}</strong>). Our care
                      coordination desk will respond shortly.
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#647e88] inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#0e6273]" />
                    Same-day support Mon–Sat
                  </p>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0e6273] hover:bg-[#094b59] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending Inquiry...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
