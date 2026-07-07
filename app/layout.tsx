import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Revenue Insights",
  description: "A revenue dashboard built with Next.js, TypeScript, Tailwind, and Recharts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-surface text-slate-100">{children}</body>
    </html>
  );
}
