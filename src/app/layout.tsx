import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--geist",
  weight: "400 600",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-500.ttf",
  variable: "--space-grotesk",
  weight: "500",
  display: "swap",
});

export const metadata: Metadata = {
  title: "London airport transfers | Hailway demo",
  description:
    "Preview a sample London airport transfer with Hailway. This demonstration does not accept bookings.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${geist.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
