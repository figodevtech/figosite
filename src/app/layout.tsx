import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://figosoftwares.com.br"),
  title: {
    default: "FIGO Softwares | Sistemas que movem negócios",
    template: "%s | FIGO Softwares",
  },
  description:
    "Sistemas sob medida, produtos digitais, dashboards e experiências web desenvolvidos para operações que querem crescer.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    title: "FIGO Softwares | Sistemas que movem negócios",
    description:
      "Criamos produtos digitais que organizam operações, simplificam decisões e acompanham o crescimento do seu negócio.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}</body>
    </html>
  );
}
