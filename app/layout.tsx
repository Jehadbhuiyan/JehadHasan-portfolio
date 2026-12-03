import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jehad Bhuiyan | Full Stack Developer",
  description: "Portfolio of Jehad Bhuiyan — Full Stack Developer building modern, responsive and scalable web applications.",
  openGraph: {
    title: "Jehad Bhuiyan | Full Stack Developer",
    description: "Building thoughtful digital experiences with modern web technologies.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
