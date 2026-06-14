import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/lib/auth-context';
import { Toaster } from 'react-hot-toast';

export const metadata: Metadata = {
  title: 'VitalPath AI — Health Intelligence System',
  description: 'Upload medical reports. Validate health goals. Discover your future health path. Powered by Gemini AI.',
  keywords: ['health', 'AI', 'medical reports', 'nutrition', 'VitalPath'],
  icons: {
    icon: '/favicon.svg',
  },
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
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Share+Tech+Mono&family=Orbitron:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0A0F] text-[#C8C8FF] min-h-screen">
        <AuthProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: '#1A1A2E',
                color: '#00FF88',
                border: '1px solid #00FF8844',
                fontFamily: 'Share Tech Mono, monospace',
                fontSize: '13px',
              },
              success: {
                iconTheme: { primary: '#00FF88', secondary: '#0A0A0F' },
              },
              error: {
                iconTheme: { primary: '#FF0044', secondary: '#0A0A0F' },
                style: {
                  color: '#FF0044',
                  borderColor: '#FF004444',
                },
              },
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
