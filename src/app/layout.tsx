import type { Metadata } from "next";
import "./globals.css";
import "./site-interactions.css";
import { FloatingWhatsApp } from "@/components/site/floating-whatsapp";

export const metadata: Metadata = {
  metadataBase: new URL("https://figosoftwares.com.br"),
  title: {
    default: "FIGO Softwares | Desenvolvimento de sistemas sob medida",
    template: "%s | FIGO Softwares",
  },
  description:
    "Desenvolvimento de sistemas, ERPs, dashboards e experiências web sob medida para empresas que querem organizar a operação e crescer.",
  applicationName: "FIGO Softwares",
  authors: [{ name: "FIGO Softwares", url: "https://figosoftwares.com.br" }],
  creator: "FIGO Softwares",
  publisher: "FIGO Softwares",
  category: "Tecnologia e desenvolvimento de software",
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
    title: "FIGO Softwares | Desenvolvimento de sistemas sob medida",
    description:
      "Criamos sistemas, ERPs, dashboards e produtos digitais que organizam operações e acompanham o crescimento do seu negócio.",
    url: "https://figosoftwares.com.br",
    siteName: "FIGO Softwares",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/figo-logo.png",
        width: 1024,
        height: 1024,
        alt: "FIGO Softwares",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FIGO Softwares | Desenvolvimento de sistemas sob medida",
    description: "Sistemas, ERPs, dashboards e produtos digitais desenvolvidos para empresas que querem crescer.",
    images: ["/figo-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased">{children}<FloatingWhatsApp /></body>
    </html>
  );
}
