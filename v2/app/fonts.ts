import localFont from "next/font/local";

// Geist 1.10.0 (SIL Open Font License, see fonts/GEIST-LICENSE.txt), served from this site.
export const sans = localFont({ src: "./fonts/Geist-Variable.woff2", variable: "--font-sans", weight: "100 900", display: "swap" });
export const mono = localFont({ src: "./fonts/GeistMono-Variable.woff2", variable: "--font-mono", weight: "100 900", display: "swap", preload: false });
