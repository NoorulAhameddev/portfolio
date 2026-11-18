import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Noorul Ahamed | Senior AI Systems & Autonomous Agent Architect",
  description: "Senior Autonomous Generalist, AI Systems Architect, and Full-Stack Engineer. Builder of GravityClaw, free-ai-gateway, Proxima, and Aegis-Ai.",
  keywords: [
    "Noorul Ahamed",
    "AI Systems Architect",
    "Autonomous Agents",
    "GravityClaw",
    "free-ai-gateway",
    "Proxima",
    "Systems Engineer",
    "Next.js",
    "Rust",
    "DirectX"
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
