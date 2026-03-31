import type {Metadata} from 'next';
import { Inter, Manrope } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'Junaid Peters | Cloud Engineer Portfolio',
  description: 'Cloud Engineer | AWS & Azure Enthusiast. Building scalable, secure, and efficient cloud solutions that drive business growth.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} dark`}>
      <body className="bg-surface text-on-surface font-body selection:bg-tertiary/30 selection:text-tertiary overflow-x-hidden" suppressHydrationWarning>{children}</body>
    </html>
  );
}
