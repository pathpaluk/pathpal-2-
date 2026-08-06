import './globals.css';
import { Manrope, DM_Sans } from 'next/font/google';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-display' });
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'PathPal — Opportunities for every path',
  description: 'Discover apprenticeships, internships, jobs, scholarships, work experience, courses and events for people aged 16+.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${dmSans.variable}`}>{children}</body>
    </html>
  );
}
