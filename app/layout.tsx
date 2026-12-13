import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

// The title and description that browsers and search engines see.
export const metadata: Metadata = {
  title: "IFRS 18 Readiness",
  description:
    "A practice site to help a finance team in Pakistan prepare for the move from IAS 1 to IFRS 18.",
};

// Makes the site fit the width of a phone screen.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// This wraps every page: the header on top, the page in the middle, the footer below.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>
          <div className="container">{children}</div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
