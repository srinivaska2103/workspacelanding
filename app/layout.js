import { GeistSans } from 'geist/font/sans';
import { site } from '../config/site';
import './globals.css';

export const metadata = {
  title: site.title,
  description: site.description,
  ...(site.url ? { metadataBase: new URL(site.url), alternates: { canonical: '/' } } : {}),
  openGraph: { type: 'website', siteName: 'Freelance Workspace', title: site.title, description: site.description },
  twitter: { card: 'summary', title: site.title, description: site.description },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body>
        <noscript><style>{'[data-reveal] { opacity: 1 !important; transform: none !important; }'}</style></noscript>
        <a className="skip-link" href="#main">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
