import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
    initialScale: 1,
    width: 'device-width'
}

export const metadata: Metadata = {
  title: 'inboxAssist - AI Email Assistant for Busy Professionals',
  description: 'Your frictionless email assistant that saves you time while keeping you in control. Focus on what truly matters while the assistant handles the grunt work',
  icons: { icon: "/favicon.ico" },
  keywords: 'email assistant, AI email, inbox management, Gmail assistant, Outlook assistant, Telegram bot',
  robots: 'index, follow',
  alternates: {
    canonical: "https://inboxassist.dlby.me"
  },
  openGraph: {
    title: 'inboxAssist - AI Email Assistant for Busy Professionals',
    description: 'Your frictionless email assistant that saves you time while keeping you in control. Focus on what truly matters while the assistant handles the grunt work',
    url: 'https://www.inboxassist.dlby.me',
    siteName: 'inboxAssist',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'inboxAssist - AI Email Assistant for Busy Professionals',
    description: 'Your frictionless email assistant that saves you time while keeping you in control. Focus on what truly matters while the assistant handles the grunt work',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <script
            defer
            data-domain="inboxassist.dlby.me"
            src="https://analytics.dlby.me/js/script.hash.tagged-events.js"
          ></script>
      </body>
    </html>
  );
}
