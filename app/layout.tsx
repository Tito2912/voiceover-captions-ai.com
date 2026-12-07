import type { Metadata } from 'next';
import './globals.css';
import { CookieBanner } from '@/components/CookieBanner';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

const SITE_URL = 'https://voiceover-captions-ai.com';
const BRAND = 'Voiceover Captions AI';
const OG_IMAGE = '/images/voiceover-captions-ai-logo.png';

export const metadata: Metadata = {
  title: {
    default: BRAND,
    template: `%s | ${BRAND}`,
  },
  description: 'Independent guides to AI voiceovers, dubbing and captions: ElevenLabs workflows, caption tools, transcription settings and checklists.',
  icons: { icon: '/favicon.ico' },
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/', languages: { en: '/', 'x-default': '/' } },
  openGraph: {
    type: 'website',
    title: BRAND,
    description: 'Independent guides to AI voiceovers, dubbing and captions: ElevenLabs workflows, caption tools, transcription settings and checklists.',
    url: SITE_URL,
    images: [{ url: OG_IMAGE }],
  },
  twitter: {
    card: 'summary_large_image',
    title: BRAND,
    description: 'Independent guides to AI voiceovers, dubbing and captions: ElevenLabs workflows, caption tools, transcription settings and checklists.',
    images: [OG_IMAGE],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="container">{children}</main>
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  );
}
