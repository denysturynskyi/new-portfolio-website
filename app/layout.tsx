import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Denys Turynskyi — Product Designer',
  description: 'Ukrainian Product Designer based in Croatia. Selected works and experience.',
};

/* A tab that a phone brings back from its memory can hold the page of an older version of the site,
   whose style files are gone after a new release: the visitor sees bare text. Then the page is loaded
   anew, once a minute at most, so it can't loop. */
const FRESH_SCRIPT = `addEventListener('load',function(){try{
if(getComputedStyle(document.documentElement).getPropertyValue('--font-body')&&(!document.querySelector('.v5')||getComputedStyle(document.querySelector('.v5')).getPropertyValue('--white')))return;
var k='fresh-at',t=+sessionStorage.getItem(k)||0;if(Date.now()-t<60000)return;sessionStorage.setItem(k,Date.now());location.reload()}catch(e){}})`;

/* The site is light only, also when the phone or computer is in the dark theme. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light" />
        <script dangerouslySetInnerHTML={{ __html: FRESH_SCRIPT }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
