import Image from "next/image";
import Link from "next/link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/solutions/atlas/contact-form";
import { FeaturesShowcase } from "@/components/solutions/atlas/features-showcase";
import { Reveal as ScrollReveal } from "@/components/motion/reveal";
import { BarChart3, Car, CheckCircle2, Headset, Settings2, ShieldCheck, Smartphone, Wrench } from "lucide-react";

const workflow = [
  "O cliente chega ou solicita um agendamento",
  "A recepção registra veículo, demanda e observações",
  "A equipe monta orçamento, ordens de serviço, pedidos de venda, administra serviços e produtos",
  "O cliente aprova com mais clareza",
  "A execução avança com status e responsáveis",
  "Estoque, financeiro e histórico são atualizados",
];

const capabilityTerms = [
  "Ordens de serviço",
  "Estoque de peças",
  "Financeiro integrado",
  "Fiscal",
  "Agendamentos",
  "Marketplaces",
  "Acompanhamento em tempo real",
  "Checklists personalizados",
];

const highlights = [
  {
    icon: ShieldCheck,
    title: "Profissionalismo simplificado",
    text: "Uma plataforma completa, mas pensada para a rotina real da oficina. A equipe ganha processo sem complicar o atendimento.",
  },
  {
    icon: Headset,
    title: "Suporte próximo",
    text: "A Figo acompanha implantação, treinamento e dúvidas do dia a dia para o sistema não virar apenas mais uma ferramenta parada.",
  },
  {
    icon: BarChart3,
    title: "Controle para crescer",
    text: "Dashboards, relatórios e histórico operacional ajudam o gestor a enxergar gargalos, vendas, estoque e produtividade.",
  },
];

const clients = [
  {
    name: "Alpha Garage",
    logo: "/images/solutions/atlas/clients/alpha-garage.png",
  },
  {
    name: "Demir Diesel",
    logo: "/images/solutions/atlas/clients/demir-diesel.png",
  },
  {
    name: "Garage Premium",
    logo: "/images/solutions/atlas/clients/garage-premium.png",
  },
];

const supportItems = [
  "Implantação assistida para configurar empresa, usuários, permissões e cadastros principais.",
  "Treinamento para recepção, operação, financeiro e gestão.",
  "Orientação para usar ordens, estoque, pagamentos, relatórios e rotinas fiscais.",
  "Suporte para dúvidas do dia a dia e evolução contínua da solução.",
];

const audiences = [
  {
    icon: Car,
    title: "Oficinas mecânicas",
    text: "Controle atendimento, orçamento, O.S., estoque e pagamento em uma rotina única.",
  },
  {
    icon: Wrench,
    title: "Auto centers",
    text: "Organize alto volume de serviços, produtos, vendas e movimentações.",
  },
  {
    icon: Settings2,
    title: "Elétrica e injeção",
    text: "Registre diagnóstico, execução, responsáveis, anexos e histórico técnico.",
  },
  {
    icon: Smartphone,
    title: "Gestão remota",
    text: "Acompanhe informações importantes da oficina mesmo fora do balcão.",
  },
];

const routineChanges = [
  {
    title: "Cadastro completo",
    text: "Clientes, veículos, placas, contatos, histórico e observações ficam acessíveis para toda a equipe autorizada.",
  },
  {
    title: "Checklists personalizados",
    text: "Configure checagens para veículos, peças, máquinas ou equipamentos e registre os itens verificados antes de iniciar o reparo.",
  },
  {
    title: "Histórico do veículo",
    text: "Cada manutenção deixa rastro: serviços feitos, peças utilizadas, valores, aprovações e notas relacionadas.",
  },
  {
    title: "Agendamento integrado",
    text: "Organize a agenda para evitar conflitos, atrasos e perda de solicitações recebidas pelo atendimento.",
  },
  {
    title: "Comissões e responsáveis",
    text: "Acompanhe realizadores, setores e comissões com mais clareza para fechar o mês com menos conferência manual.",
  },
  {
    title: "Estoque sob controle",
    text: "Evite falta ou excesso de peças acompanhando entradas, saídas, estoque mínimo e consumo por ordem.",
  },
];

const beforeAfter = {
  before: [
    "Informações de clientes e veículos espalhadas em cadernos, planilhas e mensagens.",
    "Orçamentos sem histórico claro de aprovação, desconto e alterações.",
    "Agendamentos propensos a conflitos e esquecimentos.",
    "Comissões e responsáveis conferidos manualmente no fechamento.",
    "Controle de estoque impreciso, gerando falta ou compra desnecessária.",
    "Financeiro separado da execução, dificultando saber o que já foi pago.",
  ],
  after: [
    "Dados de clientes, veículos, O.S. e histórico centralizados.",
    "Orçamentos e aprovações com registro organizado para consulta posterior.",
    "Agenda conectada ao atendimento da oficina.",
    "Responsáveis, setores e comissões acompanhados dentro do processo.",
    "Movimentações de estoque ligadas ao uso real das peças.",
    "Pagamentos, caixa e relatórios conectados à operação.",
  ],
};

const faqs = [
  {
    question: "A solução funciona em celular?",
    answer:
      "Sim. A plataforma é web e responsiva, podendo ser acessada pelo computador, tablet ou celular com internet.",
  },
  {
    question: "A Figo ajuda na configuração inicial?",
    answer:
      "Sim. O suporte acompanha a implantação para configurar empresa, usuários, perfis, produtos, serviços, financeiro e principais rotinas.",
  },
  {
    question: "O cliente consegue aprovar orçamento online?",
    answer:
      "Sim. A oficina pode trabalhar com link de aprovação para facilitar a decisão do cliente e manter o registro do retorno.",
  },
  {
    question: "Consigo controlar estoque de peças?",
    answer:
      "Sim. É possível cadastrar produtos, registrar entradas, acompanhar estoque mínimo e baixar itens usados nas ordens de serviço.",
  },
  {
    question: "Dá para limitar o acesso dos funcionários?",
    answer: "Sim. Perfis e permissões ajudam a liberar somente as áreas necessárias para cada função da equipe.",
  },
  {
    question: "Preciso manter um servidor ou computador ligado na oficina?",
    answer:
      "Não. O Atlas funciona pela web e pode ser acessado diretamente pelo navegador. Para usar o sistema fora da empresa, não é necessário entrar remotamente em um computador da oficina.",
  },
  {
    question: "As informações ficam salvas na nuvem?",
    answer:
      "Sim. As informações ficam centralizadas em ambiente online. O acesso é feito por usuários autenticados e pode ser limitado com perfis e permissões para cada função da equipe.",
  },
];

const atlasSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": "https://atlas.figosoftwares.com.br/#software",
  name: "Atlas ERP",
  url: "https://atlas.figosoftwares.com.br",
  image: "https://atlas.figosoftwares.com.br/images/solutions/atlas/screens/dashboard.png",
  description:
    "Sistema ERP para oficinas mecânicas e auto centers com ordens de serviço, estoque, financeiro, fiscal, clientes e veículos.",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Sistema ERP para oficinas mecânicas",
  operatingSystem: "Web",
  browserRequirements: "Requer navegador com acesso à internet",
  inLanguage: "pt-BR",
  provider: {
    "@type": "Organization",
    "@id": "https://figosoftwares.com.br/#organization",
    name: "FIGO Softwares",
    url: "https://figosoftwares.com.br",
  },
};

export default function Home() {
  return (
    <main className="atlas-landing min-h-screen overflow-hidden bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(atlasSchema) }}
      />
      <section id="inicio" className="atlas-hero-section relative overflow-hidden">
        <div className="atlas-hero-grid-bg" />
        <div className="atlas-hero-aurora atlas-hero-aurora-one" />
        <div className="atlas-hero-aurora atlas-hero-aurora-two" />
        <div className="atlas-hero-orbit atlas-hero-orbit-one" />
        <div className="atlas-hero-orbit atlas-hero-orbit-two" />
        <div className="atlas-hero-bottom-fade" />

        <div className="atlas-hero-layout relative z-10 mx-auto grid w-full max-w-[100rem] items-center gap-12 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.86fr_1.14fr] lg:gap-8 lg:px-10 lg:py-18 xl:px-14">
          <ScrollReveal className="w-full max-w-2xl">
            <div className="mb-10 flex items-center gap-4">
              <Image
                src="/images/solutions/atlas/figo-icon.png"
                alt="Logo Figo Softwares"
                width={56}
                height={56}
                className="size-14 rounded-lg object-contain"
                priority
              />
              <div>
                <div className="text-base font-bold text-white">Figo Softwares</div>
                <div className="text-sm font-medium text-violet-100/75">Tecnologia para gestão de oficinas</div>
              </div>
            </div>
            <h1 className="mt-6 text-4xl font-extrabold tracking-normal text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Gestão completa para oficinas que querem mais controle.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-8 text-violet-100/82">
              Centralize ordens de serviço, clientes, veículos, estoque, financeiro, fiscal e agendamentos em uma
              solução da Figo Softwares.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-white text-[#211236] hover:bg-violet-100">
                <Link href="#contato">Agendar demonstração</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-0 bg-white/10 text-white shadow-[0_12px_32px_rgba(0,0,0,0.2)] hover:bg-white/18 hover:text-white"
              >
                <Link href="#modulos">Ver funcionalidades</Link>
              </Button>
            </div>

          </ScrollReveal>

          <ScrollReveal direction="right" delay={160} className="atlas-hero-visual-wrap">
            <div className="atlas-hero-product" aria-label="Telas reais do sistema Atlas">
              <div className="atlas-hero-screen-glow" />

              <div className="atlas-product-window atlas-product-window-main">
                <div className="atlas-product-window-bar">
                  <span /><span /><span />
                  <strong>Ordens de serviço</strong>
                </div>
                <div className="atlas-product-window-screen">
                  <Image
                    src="/images/solutions/atlas/screens/ordens-servico.png"
                    alt="Tela real de ordens de serviço do Atlas"
                    fill
                    priority
                    sizes="(min-width: 1024px) 48vw, 92vw"
                    quality={90}
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="atlas-product-window atlas-product-window-stock">
                <div className="atlas-product-window-bar atlas-product-window-bar-compact">
                  <span /><span /><span />
                  <strong>Estoque</strong>
                </div>
                <div className="atlas-product-window-screen">
                  <Image
                    src="/images/solutions/atlas/screens/estoque-produtos.png"
                    alt="Tela real de controle de estoque do Atlas"
                    fill
                    sizes="(min-width: 1024px) 26vw, 56vw"
                    quality={88}
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="atlas-product-window atlas-product-window-finance">
                <div className="atlas-product-window-bar atlas-product-window-bar-compact">
                  <span /><span /><span />
                  <strong>Financeiro</strong>
                </div>
                <div className="atlas-product-window-screen">
                  <Image
                    src="/images/solutions/atlas/screens/fluxo-de-caixa.png"
                    alt="Tela real do fluxo de caixa do Atlas"
                    fill
                    sizes="(min-width: 1024px) 22vw, 48vw"
                    quality={88}
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <div className="atlas-product-chip atlas-product-chip-live"><span /> Operação em tempo real</div>
            </div>

            <div className="atlas-hero-metrics">
              {[
                ["360°", "Operação integrada"],
                ["Cloud", "Acesso em qualquer lugar"],
                ["Suporte", "Implantação acompanhada"],
              ].map(([value, label], index) => (
                <div key={value} className="atlas-hero-metric" style={{ animationDelay: `${index * -1.4}s` }}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="atlas-capabilities-marquee relative z-10" aria-label="Funcionalidades do Atlas">
        <div className="atlas-capabilities-track">
          {[...capabilityTerms, ...capabilityTerms].map((item, index) => (
            <span key={`${item}-${index}`} aria-hidden={index >= capabilityTerms.length}>
              <span className="atlas-capability-star">✦</span>
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="section-y soft-section">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-3">
            {highlights.map((highlight, index) => (
              <ScrollReveal key={highlight.title} delay={index * 90}>
                <Card className="modern-card h-full border-primary/15">
                  <CardHeader>
                    <span className="modern-icon grid size-12 place-items-center rounded-lg bg-primary/10 text-primary">
                      <highlight.icon className="size-5" />
                    </span>
                    <CardTitle className="text-2xl">{highlight.title}</CardTitle>
                    <CardDescription className="text-base leading-7">{highlight.text}</CardDescription>
                  </CardHeader>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="problema" className="section-y bg-background">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <ScrollReveal>
            <Badge variant="secondary">Por que contratar</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Abandone o antigo modo manual, assuma uma operação automática.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={120} className="grid gap-5 text-lg leading-8 text-muted-foreground">
            <p>
              Em muitas oficinas, a operação fica espalhada entre caderno, WhatsApp, planilha e memória da equipe. Isso
              atrasa orçamento, dificulta cobrança, causa perda de peças, deixa clientes sem retorno e tira visibilidade
              do dono.
            </p>
            <p>
              A solução da Figo organiza esse fluxo de ponta a ponta. Cada atendimento vira uma ordem rastreável, cada
              produto pode ser controlado, cada pagamento entra no financeiro e cada gestor enxerga indicadores para
              tomar decisão.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-y lavender-section">
        <div className="container-page">
          <ScrollReveal className="max-w-3xl">
            <Badge variant="outline">Na prática</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Fluxo claro para atendimento, execução e cobrança.
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workflow.map((step, index) => (
              <ScrollReveal key={step} delay={index * 70}>
                <Card className="modern-card h-full">
                  <CardHeader>
                    <Badge className="mb-3">0{index + 1}</Badge>
                    <CardTitle className="text-xl">{step}</CardTitle>
                  </CardHeader>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="modulos" className="section-y">
        <div className="container-page">
          <ScrollReveal className="mx-auto max-w-3xl text-left sm:text-center">
            <Badge variant="secondary">Funcionalidades</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Conheça nossos módulos.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              A plataforma reúne os módulos essenciais para a rotina: clientes, veículos, ordens, estoque, financeiro,
              fiscal, agendamentos, checklists personalizados, marketplaces, acompanhamento de OS, acompanhamento financeiro,
              usuários e permissões.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <FeaturesShowcase />
          </ScrollReveal>
        </div>
      </section>

      <section className="section-y lavender-section">
        <div className="container-page">
          <ScrollReveal className="mx-auto max-w-3xl text-left sm:text-center">
            <Badge variant="secondary">Clientes</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">Oficinas parceiras</h2>
          </ScrollReveal>

          <div className="mx-auto mt-12 grid max-w-5xl justify-center gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clients.map((client, index) => (
              <ScrollReveal key={client.name} delay={(index % 6) * 60}>
                <div className="client-logo-card">
                  <Image
                    src={client.logo}
                    alt={`Logo ${client.name}`}
                    width={320}
                    height={120}
                    className="h-20 w-full object-contain px-4"
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y soft-section">
        <div className="container-page">
          <ScrollReveal className="mx-auto max-w-3xl text-left sm:text-center">
            <Badge variant="outline">Evolução da operação</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              O que muda com uma gestão integrada.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <ScrollReveal>
              <Card className="modern-card comparison-card comparison-card-fragmented h-full">
                <CardHeader>
                  <Badge variant="secondary" className="w-fit">Sem integração</Badge>
                  <CardTitle className="text-2xl">Como costuma ser sem um sistema ERP</CardTitle>
                  <CardDescription>Os pontos de atrito que aparecem quando a operação depende de controles diferentes.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-4">
                    {beforeAfter.before.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <span className="mt-2 size-2 shrink-0 rounded-full bg-destructive" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <Card className="modern-card comparison-card comparison-card-atlas h-full">
                <CardHeader>
                  <Badge className="w-fit">Com o Atlas</Badge>
                  <CardTitle className="text-2xl">Como fica com o Atlas</CardTitle>
                  <CardDescription>Mais rastreabilidade para atender, executar, cobrar e decidir.</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="grid gap-4">
                    {beforeAfter.after.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-y figo-panel">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal>
            <Image
                  src="/images/solutions/atlas/figo-logo.png"
              alt="Logo Figo"
              width={96}
              height={96}
              className="mb-6 size-24 rounded-2xl object-cover shadow-2xl shadow-primary/20"
            />
            <Badge className="bg-primary text-primary-foreground">Gestão completa</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal text-foreground sm:text-5xl">
              Da recepção ao caixa, a informação segue o mesmo caminho.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Quando os módulos trabalham juntos, a oficina reduz retrabalho. O serviço aprovado vira execução, a peça
              usada impacta o estoque, o pagamento alimenta o financeiro e o histórico fica pronto para o próximo
              atendimento.
            </p>
          </ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Menos perda", "Peças, valores e etapas deixam de ficar soltos."],
              ["Mais velocidade", "Orçamentos e aprovações ficam mais fáceis de acompanhar."],
              ["Mais controle", "Gestores enxergam operação, financeiro e produtividade."],
              ["Mais confiança", "Cliente recebe atendimento com histórico e clareza."],
            ].map(([title, text], index) => (
              <ScrollReveal key={title} delay={index * 80}>
                <Card className="modern-card h-full">
                  <CardHeader>
                    <span className="modern-icon grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                      <CheckCircle2 className="size-5" />
                    </span>
                    <CardTitle>{title}</CardTitle>
                    <CardDescription>{text}</CardDescription>
                  </CardHeader>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-background">
        <div className="container-page">
          <ScrollReveal className="mx-auto max-w-3xl text-left sm:text-center">
            <Badge variant="secondary">O que muda na rotina</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Mais organização nos pontos que mais geram retrabalho.
            </h2>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {routineChanges.map((change, index) => (
              <ScrollReveal key={change.title} delay={(index % 3) * 80}>
                <Card className="modern-card h-full">
                  <CardHeader>
                    <Badge className="w-fit">0{index + 1}</Badge>
                    <CardTitle className="text-xl">{change.title}</CardTitle>
                    <CardDescription className="leading-6">{change.text}</CardDescription>
                  </CardHeader>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="suporte" className="section-y">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal>
            <Badge variant="outline" className="border-primary/30 text-primary">
              Suporte Figo Softwares
            </Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Implantação e suporte para a equipe usar a solução de verdade.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              A Figo apoia a implantação para adaptar cadastros, permissões e rotina ao processo real da empresa, além
              de orientar o time depois da entrada em operação.
            </p>
          </ScrollReveal>
          <div className="grid gap-4">
            {supportItems.map((item, index) => (
              <ScrollReveal key={item} delay={index * 80}>
                <Card className="modern-card support-card py-5">
                  <CardContent className="flex gap-4">
                    <span className="modern-icon mt-0 grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                      <Headset className="size-5" />
                    </span>
                    <p className="text-muted-foreground">{item}</p>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y lavender-section">
        <div className="container-page">
          <ScrollReveal className="max-w-3xl">
            <Badge variant="secondary">Para quem é</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Ideal para oficinas que querem crescer com processo.
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {audiences.map((audience, index) => (
              <ScrollReveal key={audience.title} delay={index * 80}>
                <Card className="modern-card h-full">
                  <CardHeader>
                    <span className="modern-icon grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
                      <audience.icon className="size-5" />
                    </span>
                    <CardTitle>{audience.title}</CardTitle>
                    <CardDescription>{audience.text}</CardDescription>
                  </CardHeader>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-[#151022] text-white">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <ScrollReveal>
            <Image
                  src="/images/solutions/atlas/figo-icon.png"
              alt="Símbolo da Figo Softwares"
              width={120}
              height={120}
              className="size-24 rounded-lg object-contain"
            />
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <Badge className="bg-white text-[#151022]">Sobre a Figo</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Tecnologia aplicada ao processo real da oficina.
            </h2>
            <p className="mt-5 text-lg leading-8 text-violet-100/80">
              A Figo Softwares desenvolve soluções para simplificar rotinas operacionais e dar mais controle ao gestor.
              A proposta para oficinas é entregar uma plataforma prática, acompanhada por suporte e preparada para
              evoluir com a necessidade do negócio.
            </p>
            <Button asChild size="lg" className="mt-8 bg-white text-[#151022] hover:bg-violet-100">
              <Link href="#contato">Solicitar demonstração</Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <section id="faq" className="section-y soft-section">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <ScrollReveal>
            <Badge variant="outline">Dúvidas frequentes</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">Antes de pedir a demonstração.</h2>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <Accordion type="single" collapsible defaultValue="item-0" className="atlas-faq rounded-2xl px-3 sm:px-6">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`}>
                  <AccordionTrigger className="text-base font-bold">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      <section id="contato" className="section-y bg-primary/10">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal>
            <Badge className="bg-primary text-primary-foreground">Demonstração</Badge>
            <h2 className="mt-4 text-3xl font-extrabold tracking-normal sm:text-5xl">
              Veja a solução da Figo aplicada à rotina da sua oficina.
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Troque os contatos do formulário pelos canais oficiais da Figo Softwares. Esta seção está preparada para
              captar interessados e explicar o próximo passo.
            </p>
            <div className="mt-8 grid gap-3">
              <div className="flex items-center gap-3 text-sm font-semibold">
                <ShieldCheck className="size-5 text-primary" />
                Demonstração focada nos módulos que sua oficina mais precisa.
              </div>
              <div className="flex items-center gap-3 text-sm font-semibold">
                <Headset className="size-5 text-primary" />
                Atendimento consultivo para entender o processo atual.
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <ContactForm />
          </ScrollReveal>
        </div>
      </section>

      <footer className="bg-[#151022] py-8 text-white shadow-[0_-18px_52px_rgba(31,17,58,0.16)]">
        <div className="container-page flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Image
                src="/images/solutions/atlas/figo-icon.png"
              alt="Logo Figo Softwares"
              width={36}
              height={36}
              className="size-9 rounded-md object-contain"
            />
            <div>
              <div className="font-bold">Figo Softwares</div>
              <div className="text-sm text-violet-100/70">Solução para gerenciamento de oficinas.</div>
            </div>
          </div>
          <Link href="#inicio" className="text-sm font-semibold text-violet-100">
            Voltar ao topo
          </Link>
        </div>
      </footer>
    </main>
  );
}
