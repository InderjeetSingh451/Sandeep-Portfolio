import { Plus_Jakarta_Sans, Unbounded } from "next/font/google";
import { business } from "@/data/business";
import "lenis/dist/lenis.css";
import "./globals.css";

const display = Unbounded({ variable: "--font-display", subsets: ["latin"] });
const text = Plus_Jakarta_Sans({ variable: "--font-text", subsets: ["latin"] });

const title = `${business.name} | Electrician in ${business.city}, ${business.state}`;
const description = `Electrician in ${business.city}, ${business.state} for wiring, fans, lights, MCB, inverter, geyser, AC points, motors, CCTV and solar. Call ${business.phone}, ${business.hours}.`;

// Set SITE_URL on the host once there is a real address, so shared links show the picture.
const siteUrl = process.env.SITE_URL || process.env.RENDER_EXTERNAL_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#071030" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
