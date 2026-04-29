
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ParticleBackground from "../components/ParticleBackground";
import AmbientBackdrop from "../components/AmbientBackdrop";
import { LanguageProvider } from "../contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://qualinex.vercel.app"),
  title: "Qualinex AI Quality Labs | AI Testing and QA Automation",
  description:
    "Qualinex AI Quality Labs delivers premium QA automation, AI testing, and release intelligence for high-growth software teams.",
  keywords: [
    "freelance software engineer",
    "web developer",
    "automation testing",
    "QA consultant",
    "performance optimization",
    "Next.js portfolio",
    "React expert",
    "Tailwind CSS",
    "Framer Motion",
    "Three.js",
    "@react-three/fiber",
    "Vercel ready",
    "hire software engineer",
  ],
  authors: [{ name: "Pankaj Trigunait", url: "https://www.linkedin.com/in/pankajtrigunait/" }],
  creator: "Pankaj Trigunait",
  openGraph: {
    title: "Qualinex AI Quality Labs | AI Testing and QA Automation",
    description:
      "Qualinex AI Quality Labs delivers premium QA automation, AI testing, and release intelligence for high-growth software teams.",
    url: "https://yourdomain.com/",
    siteName: "Qualinex AI Quality Labs",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Pankaj Trigunait Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qualinex AI Quality Labs | AI Testing and QA Automation",
    description:
      "Qualinex AI Quality Labs delivers premium QA automation, AI testing, and release intelligence for high-growth software teams.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-clip bg-gradient-to-br from-[#0f1729] via-[#1e293b] to-[#0d1b2f]">
        <AmbientBackdrop />
        <ParticleBackground />
        <LanguageProvider>
          <Header />
          <main className="relative z-20 flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
