import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Atlas | Gestão completa para oficinas",
  description:
    "Sistema da Figo Softwares para gerenciar ordens de serviço, estoque, financeiro, fiscal, clientes e veículos.",
  alternates: {
    canonical: "https://atlas.figosoftwares.com.br",
  },
};

export default function AtlasLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
