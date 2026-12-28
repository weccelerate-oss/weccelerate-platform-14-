import localFont from 'next/font/local';
import { Caveat, Frank_Ruhl_Libre, IBM_Plex_Sans_Hebrew, Noto_Sans_Hebrew } from 'next/font/google';

const serif = Frank_Ruhl_Libre({ subsets: ['hebrew', 'latin'], weight: ['500', '800'], variable: '--sk-serif', display: 'swap', preload: false });
const sans = IBM_Plex_Sans_Hebrew({ subsets: ['hebrew', 'latin'], weight: ['400', '600'], variable: '--sk-sans', display: 'swap' });
const hand = localFont({ src: './gveret-levin-hebrew.woff2', weight: '400', variable: '--sk-hand', display: 'swap', preload: false });
// Gveret Levin has no Latin letters; Caveat is the handwriting of the English pages.
const handEn = Caveat({ subsets: ['latin'], weight: '600', variable: '--sk-hand-en', display: 'swap', preload: false });

/** CSS variables for the site's typefaces. */
export const siteFonts = `${serif.variable} ${sans.variable} ${hand.variable} ${handEn.variable}`;

/** Condensed headline face of the public site (Pomo design). Loaded by app/sites/main/layout.tsx only. */
export const display = Noto_Sans_Hebrew({ subsets: ['hebrew', 'latin'], axes: ['wdth'], variable: '--pm-disp', display: 'swap' });
