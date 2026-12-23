import {trialDays} from "@/lib/product-trial"
﻿import type { Metadata } from "next";
import { CalendarDays, Clock, Globe2, LayoutDashboard, MapPin, ReceiptText, Scissors, ShieldCheck, UserRound, Users, Wallet } from "lucide-react";
import { ProductLanding, type ProductLandingData } from "@/components/site/product-landing";

const title = "BarberApp | Gestão para barbearias";
const description = "Agenda, clientes, serviços, equipe e financeiro da sua barbearia em uma plataforma da FIGO Softwares.";
const image = "/images/solutions/barberapp/barbershop.webp";
export const metadata: Metadata = {
  title, description,
  alternates:{ canonical:"/solucoes/barberapp" },
  openGraph:{title,description,url:"/solucoes/barberapp",images:[{url:image,width:1536,height:1024}]},
  twitter:{card:"summary_large_image",title,description,images:[image]},
};

const product: ProductLandingData = {
  name:"BarberApp",
  tagline:"Sua agenda em ordem.",
  highlight:"Seu negócio em evolução.",
  description:"Organize seus horários, serviços, equipe, clientes e financeiro em um painel criado especialmente para a rotina da barbearia.",
  audience:"barbearia",
  accent:"sage",
  icon:Scissors,
  image,
  imageAlt:"Barbeiro atendendo um cliente em uma barbearia contemporânea",
  imageLabel:"Mais tempo para o atendimento",
  highlights:["Agenda sem sobreposição","Controle da equipe","Assinatura por barbearia"],
  previewTitle:"Agenda de hoje",
  previewRows:[
    {label:"09:00",value:"Corte masculino",status:"Concluído"},
    {label:"10:30",value:"Barba",status:"Agendado"},
    {label:"13:00",value:"Corte + barba",status:"Agendado"},
  ],
  featuresHeading:"Tudo o que sua barbearia precisa para se organizar.",
  featuresIntro:"Do próximo horário ao fechamento do mês, acompanhe o trabalho da equipe e mantenha as informações em dia.",
  features:[
    {icon:CalendarDays,title:"Agenda de atendimentos",text:"Organize horários por profissional e acompanhe os compromissos agendados."},
    {icon:Clock,title:"Controle de disponibilidade",text:"Defina horários de funcionamento e duração dos serviços, evitando sobreposição de agendamentos."},
    {icon:Scissors,title:"Catálogo de serviços",text:"Cadastre cortes, barbas e outros serviços com preço e duração próprios."},
    {icon:Users,title:"Cadastro de clientes",text:"Mantenha os contatos dos clientes organizados para agilizar novos atendimentos."},
    {icon:UserRound,title:"Profissionais e comissão",text:"Gerencie profissionais ativos e defina os percentuais de comissão."},
    {icon:ReceiptText,title:"Registro de atendimentos",text:"Registre conclusão, cancelamento ou ausência, além da forma de pagamento."},
    {icon:Wallet,title:"Financeiro da barbearia",text:"Acompanhe receitas de serviços concluídos, despesas e saldo operacional do mês."},
    {icon:LayoutDashboard,title:"Visão geral",text:"Consulte os agendamentos, atendimentos concluídos e indicadores financeiros."},
    {icon:Globe2,title:"Página pública",text:"Apresente os serviços e preços da barbearia, com contato para agendamento pelo WhatsApp."},
    {icon:MapPin,title:"Configuração da barbearia",text:"Edite nome, endereço, telefone e horários de funcionamento."},
    {icon:ShieldCheck,title:"Usuários e permissões",text:"Conceda acessos de proprietário, gerente, recepção e barbeiro conforme a função."},
    {icon:ReceiptText,title:"Minha assinatura",text:"Consulte sua mensalidade e cobranças gerenciadas pela Central FIGO."},
  ],
  workflow:[
    {title:"Solicite seu cadastro",text:"Informe os dados da barbearia e o contato do responsável."},
    {title:"Ative seu acesso",text:"Confirme seu e-mail, crie sua senha e acesse o painel."},
    {title:"Monte sua agenda",text:"Adicione profissionais, serviços, valores e horários de funcionamento."},
    {title:"Acompanhe a rotina",text:"Agende clientes, registre os atendimentos e acompanhe receitas e despesas."},
  ],
  price:"R$ 99",
  unit:"Por barbearia",
  signupHref:"/solucoes/barberapp/cadastro",
  signupLabel:"Cadastrar minha barbearia",
  planItems:["Agenda e cadastro de clientes","Profissionais, serviços e preços","Financeiro e indicadores","Página pública com WhatsApp"],
  faq:[
    ["O agendamento evita horários duplicados?","Sim. O painel verifica a duração do serviço e impede agendamentos sobrepostos para o mesmo profissional."],
    ["Cada profissional pode ter acesso?","Sim. O proprietário pode vincular usuários da equipe e definir o perfil de acesso de cada pessoa."],
    ["Meus clientes podem agendar pelo site?","A página pública permite que seus clientes consultem serviços, horários disponíveis e façam agendamentos pela internet."],
    ["O plano é cobrado por profissional?","O plano custa R$ 99 por barbearia/mês, com cobrança gerenciada pela FIGO via Asaas."],
    ["Como começo a usar?","Preencha o formulário, confirme seu e-mail e siga as etapas para ativar sua assinatura. A mensalidade é gerenciada pela Central FIGO pelo Asaas."],
  ],
};

export default async function Page(){
 const days=await trialDays("BARBERAPP")
 return <ProductLanding data={{...product,signupLabel:days&&days>0?`Experimente ${days} dias grátis`:product.signupLabel,planItems:days&&days>0?[`${days} dias grátis no primeiro cadastro`,...product.planItems] :product.planItems}}/>
}
