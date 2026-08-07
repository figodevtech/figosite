import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://atlas.figosoftwares.com.br"),
  title: "Sistema ERP para oficinas mecânicas | Atlas",
  description:
    "Sistema ERP para oficinas mecânicas e auto centers. Gerencie ordens de serviço, estoque de peças, financeiro, fiscal, clientes e veículos com o Atlas.",
  applicationName: "Atlas ERP",
  authors: [{ name: "FIGO Softwares", url: "https://figosoftwares.com.br" }],
  creator: "FIGO Softwares",
  publisher: "FIGO Softwares",
  category: "Sistema ERP para oficinas",
  alternates: {
    canonical: "https://atlas.figosoftwares.com.br",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Atlas | Sistema ERP completo para oficinas mecânicas",
    description:
      "Ordens de serviço, estoque, financeiro, fiscal, clientes e veículos em uma única plataforma para sua oficina.",
    url: "https://atlas.figosoftwares.com.br",
    siteName: "Atlas ERP",
    type: "website",
    locale: "pt_BR",
    images: [
      {
        url: "/images/solutions/atlas/hero-oficinas-desktop.png",
        width: 1672,
        height: 941,
        alt: "Atlas ERP para gestão de oficinas mecânicas",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlas | Sistema ERP completo para oficinas mecânicas",
    description: "Gerencie ordens de serviço, estoque, financeiro e toda a operação da oficina em um só lugar.",
    images: ["/images/solutions/atlas/hero-oficinas-desktop.png"],
  },
};

export default function AtlasLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
