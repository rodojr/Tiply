import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tiply | Support creators",
  description: "A simple home for creator profiles and community support.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
