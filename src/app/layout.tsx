import type { Metadata, Viewport } from "next";
import { site } from "../landing/content/site";
import "./globals.css";

export const metadata: Metadata = {
  title: `${site.name} | Frozen Food & Paket Stok Harian`,
  description: site.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="antialiased min-h-screen max-w-[100vw] overflow-x-clip bg-white text-[#123C70]">{children}</body>
    </html>
  );
}
