import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/header";
import Footer from "./components/layout/footer";
import CustomCursor from "./components/layout/cursor";
import Providers from "./components/ui/providers";
import ScrollProgress from "./components/ui/scroll-progress";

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
        <Providers>
          <ScrollProgress />
          <CustomCursor />
          <Header />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
