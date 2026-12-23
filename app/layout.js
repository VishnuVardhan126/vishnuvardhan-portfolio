import './globals.css';
import Effects from './Effects';
import { readContent } from '../lib/content';

const SITE = 'https://vishnuvardhan-portfolio-three.vercel.app';

export const metadata = {
  metadataBase: new URL(SITE),
  title: { default: 'Vishnu Vardhan — GTM Engineer', template: '%s — Vishnu Vardhan' },
  description:
    'GTM engineer who builds systems that find the right buyers: ICP, buying signals, lead scoring and outreach with Clay, HubSpot, Apollo and n8n.',
  openGraph: {
    title: 'Vishnu Vardhan — I build systems that find the right buyers.',
    description: 'GTM Engineer · Outbound & RevOps systems · Also a creator',
    images: ['/og.jpg'],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', images: ['/og.jpg'] },
  verification: { google: 'E1L27HX6FjgN2lTa4bSrZM87tB3EtprKgNMW2DUT_Dk' },
};

export const viewport = { themeColor: '#F4F1EB' };

export default function RootLayout({ children }) {
  const chrome = readContent('chrome');
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: chrome }} />
        {children}
        <Effects />
      </body>
    </html>
  );
}
