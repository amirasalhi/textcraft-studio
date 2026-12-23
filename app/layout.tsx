import type { Metadata } from 'next';
import './globals.css';
import { SiteHeader, SiteFooter } from '@/components/site-shell';
export const metadata: Metadata = {
 title: { default: 'TextCraft — Free Online Text Tools', template: '%s | TextCraft' },
 description: 'A thoughtful collection of free, fast and private online text tools. Count, clean, compare and transform text in seconds.',
 metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com'),
 applicationName: 'TextCraft',
 keywords: ['free text tools','word counter','character counter','text formatter','slug generator'],
 openGraph: { title: 'TextCraft — Make every word work harder', description: 'Free, fast and private tools for better writing.', type: 'website' }
};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><SiteHeader />{children}<SiteFooter /></body></html>; }
