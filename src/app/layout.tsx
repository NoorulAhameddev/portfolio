import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noorul Ahamed (Zed) | Full-Stack Developer",
  description: "Noorul Ahamed (Zed) - B.Tech Information Technology student at PSVPEC, Anna University. Full-stack developer building projects with Next.js, React, Node.js, and TypeScript.",
  keywords: [
    "Noorul Ahamed",
    "Zed",
    "Full-Stack Developer",
    "Next.js",
    "React",
    "Node.js",
    "TypeScript",
    "B.Tech IT",
    "PSVPEC",
    "Anna University"
  ],
  authors: [{ name: "Noorul Ahamed" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="min-h-screen antialiased bg-[#0a0906] text-[#faf7f3]">
        {children}
      </body>
    </html>
  );
}
