import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mariah.exe - Portfolio",
  description:
    "Mariah Anderson, Senior Technical Account Manager at OpenLoop Health and former product engineer. Explore client onboarding, checkout, product experiments, AI adoption and UX design.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
