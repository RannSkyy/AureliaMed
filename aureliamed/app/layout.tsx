import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AureliaMed — Clinic Directory, Specialist Booking & Live Queue Portal',
  description:
    'Modern digital hospital clinic directory, specialist appointment booking, and live queue pass portal.',
  openGraph: {
    title: 'AureliaMed — Clinic Directory, Specialist Booking & Live Queue Portal',
    description:
      'Modern digital hospital clinic directory, specialist appointment booking, and live queue pass portal.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AureliaMed — Clinic Directory, Specialist Booking & Live Queue Portal',
    description:
      'Modern digital hospital clinic directory, specialist appointment booking, and live queue pass portal.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#f4f8fa] text-[#0f242c] antialiased">
        {children}
      </body>
    </html>
  );
}
