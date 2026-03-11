import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Magic School - IA para Educadores",
  description: "Plataforma de inteligencia artificial para crear contenido educativo. Planes de lección, evaluaciones, rúbricas y más.",
  keywords: ["Magic School", "IA", "Educación", "Planes de lección", "Evaluaciones", "Rúbricas", "Next.js", "TypeScript"],
  authors: [{ name: "Magic School Clone" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Magic School - IA para Educadores",
    description: "Plataforma de IA para crear contenido educativo",
    url: "https://magic-school.ai",
    siteName: "Magic School",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Magic School - IA para Educadores",
    description: "Plataforma de IA para crear contenido educativo",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
