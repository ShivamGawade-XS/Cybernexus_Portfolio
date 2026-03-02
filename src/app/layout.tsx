// Developed by Shivam Gawade
import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Shivam Gawade | CyberNexus Portfolio',
  description: 'CyberNexus - Personal portfolio of Shivam Gawade, Electronics & Computer Engineering Student and Tech Community Founder.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground relative">
        <div className="crt-overlay" />
        <div className="scanline" />
        {children}
      </body>
    </html>
  );
}
