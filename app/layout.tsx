import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShipYard — Everyday essentials, well made",
  description: "Explore useful gear for life on the move.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
