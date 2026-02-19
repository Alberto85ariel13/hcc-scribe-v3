import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HCC Scribe | Primavera Care",
  description: "AI Ambient Scribe that codes HCCs in real time — by Primavera Care",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
