import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RAM Transportation LLC | Non-Emergency Medical Transport | Circleville, OH',
  description:
    'RAM Transportation LLC provides safe, reliable non-emergency medical transportation, school shuttles, and airport transfers across Ohio. Serving Circleville, Pickaway County, and beyond. Call 740-412-0620.',
  keywords:
    'NEMT, non-emergency medical transport, Circleville Ohio, Pickaway County, medical transportation, school shuttle, airport transfer, wheelchair transport',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "'Inter', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
