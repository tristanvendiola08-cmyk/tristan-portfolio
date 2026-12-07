import './globals.css';
import { Bricolage_Grotesque, Source_Sans_3 } from 'next/font/google';

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-display' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'Tristan Vendiola | IT student and game developer',
  description:
    'Personal website of Tristan Vendiola: IT student, game developer, store manager and emergency responder.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
