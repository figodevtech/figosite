import {trialDays} from "@/lib/product-trial"
﻿import type { Metadata } from "next";
import { CalendarClock, CarFront, ChartNoAxesCombined, ClipboardList, Globe2, Images, LayoutDashboard, Paintbrush, ReceiptText, ShieldCheck, Users, Wallet } from "lucide-react";
import { ProductLanding, type ProductLandingData } from "@/components/site/product-landing";
import { price } from "./plan";

const title = "ERP Concessionária | Catálogo e gestão de veículos";
const description = "Catálogo digital, estoque, clientes, vendas e financeiro em uma única plataforma para lojistas e revendedores.";
const image = "/images/solutions/concessionaria/loja.jpg";

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: "/solucoes/concessionaria" },
  openGraph: { title, description, url: "/solucoes/concessionaria", images: [{ url: image, width: 1536, height: 1024 }] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

const product: ProductLandingData = {
  name: "ERP Concessionária",
  tagline: "Da primeira visita",
  highlight: "à próxima venda.",
  description: "Apresente seu estoque em um catálogo digital personalizado e controle veículos, clientes, vendas e financeiro em uma única plataforma.",
  audience: "loja",
  accent: "violet",
  icon: CarFront,
  image,
  imageAlt: "Atendimento de um cliente em uma loja de veículos",
  imageLabel: "Sua loja mais conectada",
  highlights: ["Catálogo exclusivo", "Gestão de estoque", "Assinatura por loja"],
  previewTitle: "Visão geral da loja",
  previewRows: [
    {label:"Estoque",value:"Veículos disponíveis",status:"Na vitrine"},
    {label:"Negociação",value:"Reserva de veículo",status:"Em andamento"},
    {label:"Financeiro",value:"Venda registrada",status:"Organizado"},
  ],
  featuresHeading: "Uma operação completa, da vitrine ao financeiro.",
  featuresIntro: "Conheça os recursos que ajudam sua equipe a organizar o estoque, atender melhor e acompanhar os resultados.",
  features: [
    {icon:CarFront,title:"Gestão de estoque",text:"Cadastre veículos, versões, características, preços e situação de disponibilidade."},
    {icon:Images,title:"Fotos e vídeos",text:"Destaque os veículos com galerias de fotos, banners e vídeos de apresentação."},
    {icon:Globe2,title:"Catálogo digital",text:"Uma página pública com filtros, busca de veículos e contato pelo WhatsApp."},
    {icon:Paintbrush,title:"Identidade da loja",text:"Personalize o logo, as cores, o nome e os contatos do catálogo pelo ERP."},
    {icon:Users,title:"Cadastro de clientes",text:"Centralize informações de clientes para facilitar o atendimento e as negociações."},
    {icon:ClipboardList,title:"Vendas e pagamentos",text:"Registre vendas, acompanhe pagamentos e atualize a situação do veículo."},
    {icon:CalendarClock,title:"Reserva de veículos",text:"Reserve veículos temporariamente para organizar as negociações entre vendedores."},
    {icon:Wallet,title:"Controle financeiro",text:"Organize receitas, despesas, contas bancárias e movimentações financeiras."},
    {icon:LayoutDashboard,title:"Indicadores do estoque",text:"Visualize veículos disponíveis, vendidos, em pagamento e tempo de estoque."},
    {icon:ChartNoAxesCombined,title:"Desempenho do catálogo",text:"Acompanhe visitas aos veículos, cliques no WhatsApp e os mais procurados."},
    {icon:ShieldCheck,title:"Perfis de acesso",text:"Defina permissões por função e acompanhe alterações importantes no sistema."},
    {icon:ReceiptText,title:"Minha assinatura",text:"Consulte sua mensalidade e as cobranças gerenciadas pela Central FIGO."},
  ],
  workflow: [
    {title:"Cadastre sua loja",text:"Informe os dados da empresa e escolha um identificador para o endereço da loja."},
    {title:"Confirme a assinatura",text:"Confirme seu e-mail e siga as etapas de ativação. A mensalidade será cobrada pelo Asaas."},
    {title:"Configure sua vitrine",text:"Acesse o painel, adicione veículos, logo e as informações de contato."},
    {title:"Gerencie as vendas",text:"Compartilhe o catálogo e acompanhe as negociações, o estoque e financeiro."},
  ],
  price,
  unit:"Por loja",
  signupHref:"/solucoes/concessionaria/cadastro",
  signupLabel:"Cadastrar minha loja",
  planItems:["Catálogo digital personalizado","Estoque, clientes e gestão de vendas","Financeiro e indicadores","Perfis e permissões de acesso"],
  faq:[
    ["Preciso contratar um site separado?","O plano inclui o catálogo público integrado ao ERP. Você pode utilizar o endereço da sua loja na FIGO ou configurar um domínio personalizado."],
    ["Posso alterar logo, cores e contatos?","Sim. A identidade visual e as informações de contato são gerenciadas nas configurações do catálogo."],
    ["Como os clientes encontram os veículos?","Eles acessam o catálogo, filtram o estoque disponível e podem abrir os detalhes ou conversar com a loja via WhatsApp."],
    ["Como funciona a cobrança?","A mensalidade de R$ 199 por loja é gerenciada pela Central FIGO, com pagamento pelo Asaas."],
    ["Como recebo meu acesso?","Confirme o cadastro por e-mail, configure sua assinatura e crie a senha para entrar no painel."],
  ],
};

export default async function Page(){
 const days=await trialDays("CONCESSIONARIA")
 return <ProductLanding data={{...product,signupLabel:days&&days>0?`Experimente ${days} dias grátis`:product.signupLabel,planItems:days&&days>0?[`${days} dias grátis no primeiro cadastro`,...product.planItems] :product.planItems}}/>
}
