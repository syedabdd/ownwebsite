import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import CustomCursor from "./components/layout/cursor";
import Providers from "./components/ui/providers";
import ScrollProgress from "./components/ui/scroll-progress";
import Preloader from "./components/ui/preloader";
import CommandPalette from "./components/ui/command-palette";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Syed Abdullah – Full Stack Developer",
  description: "Results-driven Full Stack Developer specializing in MERN stack, React.js, Next.js. Building scalable, high-performance web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body id="top" className={bricolageGrotesque.className}>
        {/* Without JavaScript the intro screen would never lift */}
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <Providers>
          <Preloader />
          <div className="grain no-print" aria-hidden />
          <ScrollProgress />
          <CustomCursor />
          <CommandPalette />
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
