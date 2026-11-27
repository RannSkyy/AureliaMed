'use client';

import React from 'react';
import { useSmoothScroll } from './SmoothScrollProvider';

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <footer className="border-t border-[#dbe7eb] bg-white mt-8">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <a
            href="#overview"
            onClick={(e) => handleLink(e, '#overview')}
            className="font-display text-lg font-bold text-[#0a4b59]"
          >
            AureliaMed
          </a>
          <p className="text-xs sm:text-sm text-[#5b7782] mt-1">
            Outpatient Clinic Directory, Specialist Booking &amp; Digital Queue System
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-[#4b6570]">
          <a href="#overview" onClick={(e) => handleLink(e, '#overview')} className="hover:text-[#0a4b59] transition-colors">
            Overview
          </a>
          <a href="#clinics" onClick={(e) => handleLink(e, '#clinics')} className="hover:text-[#0a4b59] transition-colors">
            Clinics
          </a>
          <a href="#doctors" onClick={(e) => handleLink(e, '#doctors')} className="hover:text-[#0a4b59] transition-colors">
            Doctors
          </a>
          <a href="#queue" onClick={(e) => handleLink(e, '#queue')} className="hover:text-[#0a4b59] transition-colors">
            Queue Pass
          </a>
          <a href="#events" onClick={(e) => handleLink(e, '#events')} className="hover:text-[#0a4b59] transition-colors">
            Events
          </a>
          <a href="#contact" onClick={(e) => handleLink(e, '#contact')} className="hover:text-[#0a4b59] transition-colors">
            Contact
          </a>
        </nav>

        <p className="text-xs text-[#6b848e]">
          &copy; {new Date().getFullYear()} AureliaMed Specialist Center
        </p>
      </div>
    </footer>
  );
}
