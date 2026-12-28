import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Denys Turynskyi — Product Designer',
  description: 'Ukrainian Product Designer based in Croatia. Selected works and experience.',
};

/* A phone can hold a page of an older version of the site, or remember that a file of it was missing.
   Without its styles the page is bare text, without one of its scripts it does not start at all. Then the
   page's files are asked for anew, past the phone's memory, and the page is loaded again. Once a minute
   at most, so it can't loop. app/global-error.tsx calls it too; the framework's own error screen is told by
   an <html> that lost its data-theme. */
const HEAL_SCRIPT = `(function(){
var busy=false,own=/\\/_next\\/static\\//;
window.__heal=function(){if(busy)return true;try{
var k='heal-at',t=+sessionStorage.getItem(k)||0;if(Date.now()-t<60000)return false;sessionStorage.setItem(k,Date.now())}catch(e){return false}
busy=true;var go=function(){location.reload()},urls={};
document.querySelectorAll('script[src],link[href]').forEach(function(n){var u=n.src||n.href;if(own.test(u))urls[u]=1});
performance.getEntriesByType('resource').forEach(function(r){if(own.test(r.name))urls[r.name]=1});
setTimeout(go,4000);Promise.all(Object.keys(urls).map(function(u){return fetch(u,{cache:'reload'}).catch(function(){})})).then(go);return true};
addEventListener('error',function(e){var n=e.target;if(n&&n.tagName&&own.test(n.src||n.href||''))window.__heal()},true);
var html=document.documentElement;new MutationObserver(function(){if(!html.hasAttribute('data-theme'))window.__heal()}).observe(html,{attributes:true});
addEventListener('load',function(){try{
if(getComputedStyle(document.documentElement).getPropertyValue('--font-body')&&(!document.querySelector('.v5')||getComputedStyle(document.querySelector('.v5')).getPropertyValue('--white')))return;
window.__heal()}catch(e){}})})()`;

/* The site is light only, also when the phone or computer is in the dark theme. */
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light" />
        <script dangerouslySetInnerHTML={{ __html: HEAL_SCRIPT }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
