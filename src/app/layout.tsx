import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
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
  title: "MeetFlow AI — Your AI Meeting Copilot",
  description: "Auto-transcribe meetings, extract action items, assign owners, and send follow-ups. The smartest way to run meetings with AI.",
  keywords: ["AI meeting copilot", "meeting transcription", "action items", "meeting notes", "Zoom AI", "Teams AI", "productivity"],
  authors: [{ name: "MeetFlow AI" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "MeetFlow AI — Your AI Meeting Copilot",
    description: "Auto-transcribe meetings, extract action items, and send follow-ups with AI.",
    url: "https://meetflow.ai",
    siteName: "MeetFlow AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MeetFlow AI — Your AI Meeting Copilot",
    description: "Auto-transcribe meetings, extract action items, and send follow-ups with AI.",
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
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
