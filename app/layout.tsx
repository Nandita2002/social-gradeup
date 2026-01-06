import "./globals.css";
import Header from "@/components/header";

import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://socialgradeup.com"),

  title: {
    default: "SocialGradeup — Free Online Tools & Digital Growth Solutions",
    template: "%s | SocialGradeup",
  },

  description:
    "SocialGradeup builds free online tools like QR Code Generator, Certificate Generator, and provides scalable digital growth solutions. No signup. Free forever.",

  keywords: [
    "QR Code Generator",
    "Free QR Code Generator",
    "Online QR Generator",
    "Digital Growth Agency",
    "Free Online Tools",
    "Certificate Generator",
    "Web Development Services",
    "Social Media Marketing",
  ],

  authors: [{ name: "SocialGradeup" }],
  creator: "SocialGradeup",

  openGraph: {
    title: "SocialGradeup — Free Online Tools & Digital Growth Solutions",
    description:
      "Use free online tools like QR Code Generator & Certificate Generator. Built for everyone. No signup. No cost.",
    url: "https://socialgradeup.com",
    siteName: "SocialGradeup",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SocialGradeup – Free Online Tools",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "SocialGradeup — Free Online Tools",
    description:
      "Free QR Code Generator & online tools. No signup. Built for everyone.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://socialgradeup.com",
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900 antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
