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
  title: 'inboxAssist - Your Personal Email Assistant',
  description:
    'Your personal email assistant that saves time, reduces stress, and keeps you organized. Focus on what matters most with an assistant handling your inbox.',
  keywords: 'email assistant, AI email, inbox management, Gmail assistant, Outlook assistant, Telegram bot',
  robots: 'index, follow',
  openGraph: {
    title: 'inboxAssist - Your Intelligent Email Assistant',
    description:
      'Your intelligent email assistant that saves time, reduces stress, and keeps you effortlessly organized — so you can focus on what truly matters.',
    url: 'https://www.inboxassist.me',
    siteName: 'inboxAssist',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'inboxAssist - Your Intelligent Email Assistant',
    description:
      'Your intelligent email assistant that saves time, reduces stress, and keeps you effortlessly organized — so you can focus on what truly matters.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <script
            defer
            data-domain="inboxassist.me"
            src="https://analytics.wepco.se/js/script.hash.tagged-events.js"
          ></script>
      </body>
    </html>
  );
}
