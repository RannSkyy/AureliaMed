'use client';

import React, { useEffect, useMemo, useState } from 'react';
import {
  createQueueTicketFromBooking,
  filterClinicsByQuery,
  filterDoctorsByQueryAndClinic,
  type ClinicCategoryId,
  type ConsultationMode,
  type DateOption,
  type QueueTicket,
} from '@/lib/clinic-logic';
import {
  CLINIC_DEPARTMENTS,
  DATE_OPTIONS,
  DOCTORS_LIST,
  HOSPITAL_EVENTS,
  INITIAL_ACTIVE_QUEUES,
  type UiDoctorProfile,
} from '@/lib/clinic-data';
import { SmoothScrollProvider, useSmoothScroll } from './SmoothScrollProvider';
import { Navbar, type NavSectionId } from './Navbar';
import { HeroCommandSection } from './HeroCommandSection';
import { ClinicsSection } from './ClinicsSection';
import {
  DoctorBookingStudio,
  type DoctorStudioTab,
} from './DoctorBookingStudio';
import { QueuePassSection } from './QueuePassSection';
import { EventsAndContactSection } from './EventsAndContactSection';
import { QuickActionModals, type ActiveModalType } from './QuickActionModals';
import { BackToTopButton } from './BackToTopButton';
import { Footer } from './Footer';

function ClinicPortalContent() {
  const { scrollTo } = useSmoothScroll();

  const [activeSection, setActiveSection] = useState<NavSectionId>('overview');
  const [patientName, setPatientName] = useState<string>('Aurelia Sisca');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedClinicId, setSelectedClinicId] = useState<ClinicCategoryId>('all');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(DOCTORS_LIST[0].id);
  const [doctorTab, setDoctorTab] = useState<DoctorStudioTab>('appointment');

  const [activeQueues, setActiveQueues] = useState<QueueTicket[]>(INITIAL_ACTIVE_QUEUES);
  const [selectedQueueIndex, setSelectedQueueIndex] = useState<number>(0);

  const [activeModal, setActiveModal] = useState<ActiveModalType>(null);
  const [registeredEventIds, setRegisteredEventIds] = useState<string[]>([]);

  // Scroll-spy to highlight active navigation link
  useEffect(() => {
    const sections: NavSectionId[] = ['overview', 'clinics', 'doctors', 'queue', 'contact'];
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let current: NavSectionId = 'overview';

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const matchedClinics = useMemo(
    () => filterClinicsByQuery(CLINIC_DEPARTMENTS, searchQuery),
    [searchQuery]
  );

  const matchedDoctorsForSearch = useMemo(
    () => filterDoctorsByQueryAndClinic(DOCTORS_LIST, searchQuery, 'all') as UiDoctorProfile[],
    [searchQuery]
  );

  const studioDoctors = useMemo(
    () =>
      filterDoctorsByQueryAndClinic(
        DOCTORS_LIST,
        searchQuery,
        selectedClinicId
      ) as UiDoctorProfile[],
    [searchQuery, selectedClinicId]
  );

  const selectedDoctor = useMemo(() => {
    const exact = DOCTORS_LIST.find((d) => d.id === selectedDoctorId);
    if (exact && (selectedClinicId === 'all' || exact.clinicId === selectedClinicId)) {
      return exact;
    }
    return studioDoctors[0] ?? DOCTORS_LIST[0];
  }, [selectedDoctorId, selectedClinicId, studioDoctors]);

  const currentTicket = activeQueues[selectedQueueIndex] ?? activeQueues[0];

  const handleSelectClinic = (clinicId: ClinicCategoryId) => {
    setSelectedClinicId(clinicId);
    if (clinicId !== 'all') {
      const firstDoc = DOCTORS_LIST.find((d) => d.clinicId === clinicId);
      if (firstDoc) {
        setSelectedDoctorId(firstDoc.id);
      }
    }
  };

  const handleSelectClinicFromSearch = (clinicId: Exclude<ClinicCategoryId, 'all'>) => {
    handleSelectClinic(clinicId);
    setSearchQuery('');
    scrollTo('#doctors');
  };

  const handleSelectDoctorFromSearch = (doctor: UiDoctorProfile) => {
    setSelectedClinicId('all');
    setSelectedDoctorId(doctor.id);
    setDoctorTab('appointment');
    setSearchQuery('');
    scrollTo('#doctors');
  };

  const handleConfirmBooking = (payload: {
    doctor: UiDoctorProfile;
    patientName: string;
    dateOption: DateOption;
    timeSlot: string;
    mode: ConsultationMode;
    symptom: string;
    attachmentName?: string;
  }) => {
    setPatientName(payload.patientName);

    const nextTicket = createQueueTicketFromBooking({
      doctor: payload.doctor,
      patientName: payload.patientName,
      dateOption: payload.dateOption,
      timeSlot: payload.timeSlot,
      mode: payload.mode,
      symptomNote: payload.symptom,
      attachmentName: payload.attachmentName,
      previousTotalQueue: currentTicket?.totalQueue ?? 17,
      pharmacyQueueEnabled: currentTicket?.pharmacyQueueEnabled ?? true,
    });

    setActiveQueues((prev) => [nextTicket, ...prev]);
    setSelectedQueueIndex(0);
    setTimeout(() => {
      scrollTo('#queue');
    }, 250);
  };

  const handleTogglePharmacyQueue = () => {
    setActiveQueues((prev) =>
      prev.map((q, idx) =>
        idx === selectedQueueIndex
          ? { ...q, pharmacyQueueEnabled: !q.pharmacyQueueEnabled }
          : q
      )
    );
  };

  const handleAdvanceQueueStep = () => {
    setActiveQueues((prev) =>
      prev.map((q, idx) => {
        if (idx !== selectedQueueIndex) return q;
        const nextCurrent = q.currentQueue >= q.queueNumber ? 1 : q.currentQueue + 1;
        return { ...q, currentQueue: nextCurrent };
      })
    );
  };

  const handleRegistrationComplete = (
    newName: string,
    clinicId: Exclude<ClinicCategoryId, 'all'>
  ) => {
    setPatientName(newName);
    handleSelectClinic(clinicId);
  };

  const handleEventReserved = (eventId: string) => {
    setRegisteredEventIds((prev) =>
      prev.includes(eventId) ? prev : [...prev, eventId]
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f8fa] text-[#0f242c]">
      <Navbar
        activeSection={activeSection}
        onBookVisitClick={() => {
          setDoctorTab('appointment');
          scrollTo('#doctors');
        }}
      />

      <main className="flex-1">
        <HeroCommandSection
          patientName={patientName}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          matchedDoctors={matchedDoctorsForSearch}
          matchedClinics={matchedClinics}
          onSelectDoctorFromSearch={handleSelectDoctorFromSearch}
          onSelectClinicFromSearch={handleSelectClinicFromSearch}
          activeQueues={activeQueues}
          selectedQueueIndex={selectedQueueIndex}
          onSelectQueueIndex={setSelectedQueueIndex}
          onOpenQueuePass={() => scrollTo('#queue')}
          onOpenRegistrationModal={() => setActiveModal({ type: 'registration' })}
          onOpenDoctorSchedule={() => {
            setDoctorTab('schedule');
            scrollTo('#doctors');
          }}
          onOpenBookingStudio={() => {
            setDoctorTab('appointment');
            scrollTo('#doctors');
          }}
          onOpenMedicineModal={() => setActiveModal({ type: 'medicine' })}
          onJumpToContact={() => scrollTo('#contact')}
        />

        <ClinicsSection
          clinics={matchedClinics}
          selectedClinicId={selectedClinicId}
          onSelectClinic={handleSelectClinic}
        />

        <DoctorBookingStudio
          key={patientName}
          doctors={studioDoctors}
          selectedDoctor={selectedDoctor}
          onSelectDoctor={(doc) => setSelectedDoctorId(doc.id)}
          selectedClinicId={selectedClinicId}
          onResetClinicFilter={() => {
            setSelectedClinicId('all');
            setSearchQuery('');
          }}
          dateOptions={DATE_OPTIONS}
          activeTab={doctorTab}
          onTabChange={setDoctorTab}
          patientName={patientName}
          onConfirmBooking={handleConfirmBooking}
        />

        <QueuePassSection
          ticket={currentTicket}
          onTogglePharmacyQueue={handleTogglePharmacyQueue}
          onAdvanceQueueStep={handleAdvanceQueueStep}
          onBackToHome={() => scrollTo('#overview')}
        />

        <EventsAndContactSection
          events={HOSPITAL_EVENTS}
          registeredEventIds={registeredEventIds}
          onRegisterEventClick={(eventItem) =>
            setActiveModal({ type: 'event', eventItem })
          }
        />
      </main>

      <Footer />
      <BackToTopButton />

      <QuickActionModals
        modal={activeModal}
        clinics={CLINIC_DEPARTMENTS}
        defaultPatientName={patientName}
        onClose={() => setActiveModal(null)}
        onRegistrationComplete={handleRegistrationComplete}
        onEventReserved={handleEventReserved}
      />
    </div>
  );
}

export function ClinicPortalApp() {
  return (
    <SmoothScrollProvider>
      <ClinicPortalContent />
    </SmoothScrollProvider>
  );
}
