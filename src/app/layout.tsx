import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { FloatingWhatsApp } from '@/components/FloatingWhatsApp';
import { JsonLd } from '@/components/JsonLd';
import { GoogleIntegration } from '@/components/GoogleIntegration';
import {
  SITE_URL,
  getOrganizationSchema,
  getLocalBusinessSchema,
  getWebSiteSchema,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: {
    default: 'Universal Fusing Systems (UFS) | PVC ID Card Fusing Machine Manufacturer India',
    template: '%s | Universal Fusing Systems (UFS)',
  },
  description:
    'Universal Fusing Systems (UFS) is an Indian manufacturer of heavy-duty PVC ID card fusing machines and automatic motorized ID card cutters in Dhayari, Pune. Established in 2010.',
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: '/images/logo-uf.webp',
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-white text-navy flex min-h-dvh flex-col">
        <JsonLd
          data={[
            getOrganizationSchema(),
            getLocalBusinessSchema(),
            getWebSiteSchema(),
          ]}
        />
        <Navbar />
        <div className="relative z-10 flex-1 bg-white">{children}</div>
        <Footer />
        <FloatingWhatsApp />
        <GoogleIntegration />
      </body>
    </html>
  );
}
