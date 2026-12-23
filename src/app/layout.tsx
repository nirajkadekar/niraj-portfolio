import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Niraj Kadekar – Developer, analyst, marketer",
  description:
    "Portfolio of Niraj Kadekar, a Computer Science & IT graduate from Pune who builds software, measures results and grows brands.",
  openGraph: {
    title: "Niraj Kadekar – Portfolio",
    description: "Projects in software, analytics and digital marketing.",
    images: ["/images/niraj.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
