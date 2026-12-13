import { demo } from "@/lib/demo";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { BookingProvider } from "@/features/booking/session";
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
  title: {
    default: `${demo.city} airport transfers | ${demo.name} demo`,
    template: `%s | Hailway ${demo.city} demo`,
  },
  description: `Compare sample fares in ${demo.currency} from ${demo.airport} with ${demo.name}. No real bookings or payments.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={demo.locale}
      className={`${geist.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col wrap-anywhere">
        <SiteHeader />
        <main
          id="main"
          tabIndex={-1}
          className="@container flex-1 scroll-mt-3 focus-visible:-outline-offset-4"
        >
          <BookingProvider>{children}</BookingProvider>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
