import "./globals.css";
import Header from "@/components/header";

export const metadata = {
  title: "SocialGradeup | Digital Marketing & Web Solutions",
  description:
    "SocialGradeup is a digital marketing agency offering social media management, branding, video production, and web development services.",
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
