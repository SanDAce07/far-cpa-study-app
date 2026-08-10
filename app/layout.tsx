import type { Metadata } from "next";
import type { Viewport } from "next";
import { AppShell } from "@/components/AppShell";
import { Providers } from "@/app/providers";
import "./globals.css";

export const metadata: Metadata = {
  applicationName: "FAR Study Desk",
  title: {
    default: "FAR Study Desk",
    template: "%s | FAR Study Desk",
  },
  description:
    "A browser-based CPA FAR study tool with blueprint-aligned guides, MCQs, task simulations, formula drills, exam rehearsal, and progress tracking.",
  keywords: [
    "CPA FAR",
    "CPA study",
    "FAR practice questions",
    "FAR simulations",
    "accounting exam prep",
  ],
  authors: [{ name: "FAR Study Desk" }],
  creator: "FAR Study Desk",
  metadataBase: new URL("https://far-study-desk.local"),
  openGraph: {
    title: "FAR Study Desk",
    description:
      "Blueprint-aligned FAR guides, MCQs, simulations, formula drills, exam rehearsal, and local progress tracking.",
    siteName: "FAR Study Desk",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FAR Study Desk",
    description:
      "A focused CPA FAR study workspace with practice, simulations, and readiness tracking.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#12675f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" data-scroll-behavior="smooth">
      <body className="min-h-full">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
