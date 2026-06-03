import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Nihal Sharma | Software Engineer & The Vibe Coder",
  description: "Explore my interactive software engineering portfolio. Featuring full-stack development, cloud architecture, and data analytics projects built with React, Next.js, and Tailwind CSS.",
  openGraph: {
    title: "Nihal Sharma | Software Engineer & The Vibe Coder",
    description: "Explore my interactive software engineering portfolio. Featuring full-stack development, cloud architecture, and data analytics projects built with React, Next.js, and Tailwind CSS.",
    type: "website",
    // Replace this string with your exact production URL
    url: "https://your-production-url.vercel.app", 
    images: [
      {
        // This tells LinkedIn to grab the image you put in the public folder
        url: "/portfolio-preview.png", 
        width: 1200,
        height: 630,
        alt: "Nihal Sharma Interactive Portfolio",
      },
    ],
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
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
