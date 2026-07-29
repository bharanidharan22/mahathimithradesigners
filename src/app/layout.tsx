import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mahathi Mithra Arts & Crafts | Premium Machine Embroidery & Designer Aari Works",
  description: "Bringing your fabric to life with premium machine embroidery, designer aari works, custom blouse designs, bridal embroidery, logo embroidery, and more. Get AI-assisted design suggestions and instant price estimates.",
  keywords: [
    "machine embroidery",
    "aari work",
    "embroidery design",
    "bridal embroidery",
    "custom blouse design",
    "logo embroidery",
    "name embroidery",
    "zardosi work",
    "stone work embroidery",
    "saree embroidery",
    "lehenga design",
    "wedding embroidery",
    "Mahathi Mithra",
  ],
  authors: [{ name: "Mahathi Mithra Arts & Crafts" }],
  openGraph: {
    title: "Mahathi Mithra Arts & Crafts | Digital Design Studio",
    description: "Premium Machine Embroidery & Designer Aari Works. Browse designs, get AI suggestions, and order custom embroidery.",
    type: "website",
    locale: "en_IN",
    siteName: "Mahathi Mithra Arts & Crafts",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahathi Mithra Arts & Crafts",
    description: "Premium Machine Embroidery & Designer Aari Works",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/images/favicon.jpg" />
        <link rel="apple-touch-icon" href="/images/favicon.jpg" />
      </head>
      <body className="bg-[#0B0B0D] text-white font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
