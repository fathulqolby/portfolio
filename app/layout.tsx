import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" });
const sans = Geist({ subsets: ["latin"], variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live address (e.g. on Vercel) so share previews use absolute image URLs.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Fathul Qolby — AI Developer & Vibe Coder",
  description:
    "Portofolio Fathul Qolby, mahasiswa Teknik Informatika Universitas Muhammadiyah Malang yang berfokus pada pengembangan AI dan vibe coding.",
  openGraph: {
    title: "Fathul Qolby — AI Developer & Vibe Coder",
    description: "Mengubah ide menjadi produk digital bersama AI.",
    images: ["/img/fathul-cutout.png"],
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0C0D10" },
    { media: "(prefers-color-scheme: light)", color: "#F3F1EC" },
  ],
};

// Applies a saved theme before first paint so the page never flashes the wrong colours.
const themeScript = `try{var t=localStorage.getItem('fq-theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
