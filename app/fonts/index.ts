import localFont from 'next/font/local';
import { Frank_Ruhl_Libre, IBM_Plex_Sans_Hebrew } from 'next/font/google';

const serif = Frank_Ruhl_Libre({ subsets: ['hebrew', 'latin'], weight: ['500', '800'], variable: '--sk-serif', display: 'swap' });
const sans = IBM_Plex_Sans_Hebrew({ subsets: ['hebrew', 'latin'], weight: ['400', '600'], variable: '--sk-sans', display: 'swap' });
const hand = localFont({ src: './gveret-levin-hebrew.woff2', weight: '400', variable: '--sk-hand', display: 'swap', preload: false });

/** CSS variables for the site's three typefaces. */
export const siteFonts = `${serif.variable} ${sans.variable} ${hand.variable}`;
