import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Bot,
  Check,
  Code2,
  Database,
  Gauge,
  Instagram,
  Layers3,
  Mail,
  MapPin,
  MessagesSquare,
  Phone,
  Rocket,
  ShieldCheck,
  Sparkles,
  Workflow,
  Wrench,
  Zap,
} from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ProjectsCarousel } from "@/components/site/projects-carousel";
import { FigoContactForm } from "@/components/site/contact-form";
import { SiteHeader } from "@/components/site/site-header";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Blocks,
    number: "01",
    title: "Sistemas sob medida",
    description:
      "Plataformas criadas em torno da sua operação, conectando equipes, processos e dados em um só lugar.",
    tags: ["ERP", "SaaS", "Portais"],
  },
  {
    icon: Gauge,
    number: "02",
    title: "Dashboards inteligentes",
    description:
      "Indicadores claros e informações em tempo real para transformar a rotina em decisões mais seguras.",
    tags: ["Analytics", "BI", "Automação"],
  },
  {
    icon: Code2,
    number: "03",
    title: "Experiências digitais",
    description:
      "Sites e landing pages rápidos, responsivos e desenhados para comunicar valor e gerar oportunidades.",
    tags: ["Web", "UX/UI", "Performance"],
  },
];

const projects = [
  {
    title: "Atlas",
    company: "Gestão para oficinas",
    description:
      "Uma operação completa, da entrada do veículo ao financeiro, com ordens de serviço, estoque, clientes e indicadores.",
    image: "/images/solutions/atlas/screens/dashboard.png",
    href: "https://atlas.figosoftwares.com.br",
    accent: "violet",
    tags: ["Produto FIGO", "ERP", "Em evolução"],
    benefits: [
      "Centralização da operação da oficina",
      "Mais controle de estoque e financeiro",
      "Histórico completo de clientes e veículos",
    ],
  },
  {
    title: "ERP Concessionária",
    company: "Catálogo e gestão para lojas de veículos",
    description: "Organize os veículos da loja, prepare anúncios e acompanhe clientes, vendas e financeiro em um só sistema.",
    image: "/images/solutions/concessionaria/loja.jpg",
    href: "/solucoes/concessionaria",
    accent: "violet",
    tags: ["Produto FIGO", "Catálogo", "Em desenvolvimento"],
    benefits: [
      "Cadastro de veículos com fotos e vídeos",
      "Organização de clientes e vendas",
      "Acompanhamento do fluxo de caixa",
    ],
  },
  {
    title: "BarberApp",
    company: "Gestão para barbearias",
    description: "Agenda, clientes, equipe, serviços e financeiro em um único painel.",
    image: "/images/solutions/barberapp/barbershop.webp",
    href: "/solucoes/barberapp",
    accent: "amber",
    tags: ["Produto FIGO", "SaaS", "R$ 99/mês"],
    benefits: ["Agenda sem horários sobrepostos","Gestão por barbearia","Cobrança pelo Asaas"],
  },
  {
    title: "ANE",
    company: "Águas do Nordeste",
    description:
      "Presença digital desenvolvida para apresentar serviços, fortalecer a marca e facilitar o contato com novos clientes.",
    image: "/ane-main-page.png",
    href: "https://ane.com.br",
    accent: "cyan",
    tags: ["Landing page", "Institucional", "Responsivo"],
    benefits: [
      "Apresentação profissional da empresa",
      "Acesso rápido aos serviços",
      "Experiência otimizada para celular",
    ],
  },
];

const process = [
  {
    icon: MessagesSquare,
    title: "Imersão",
    text: "Entendemos a operação, os desafios e o resultado que o produto precisa entregar.",
  },
  {
    icon: Workflow,
    title: "Arquitetura",
    text: "Transformamos necessidades em fluxos claros, interface e uma base técnica preparada para crescer.",
  },
  {
    icon: Rocket,
    title: "Construção",
    text: "Desenvolvemos em ciclos curtos, validando decisões e tornando a evolução visível.",
  },
  {
    icon: Zap,
    title: "Evolução",
    text: "Publicamos, acompanhamos o uso e continuamos melhorando o produto com o negócio.",
  },
];

const whatsappUrl =
  "https://wa.me/5583991778096?text=Olá!%20Quero%20conversar%20sobre%20um%20projeto%20digital.";

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://figosoftwares.com.br/#organization",
      name: "FIGO Softwares",
      url: "https://figosoftwares.com.br",
      logo: "https://figosoftwares.com.br/figo-logo.png",
      email: "contato@figosoftwares.com.br",
      telephone: "+55-83-99177-8096",
      address: {
        "@type": "PostalAddress",
        addressLocality: "João Pessoa",
        addressRegion: "PB",
        addressCountry: "BR",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+55-83-99177-8096",
        contactType: "sales",
        availableLanguage: "Portuguese",
      },
      sameAs: ["https://www.instagram.com/figosoftwares/"],
    },
    {
      "@type": "WebSite",
      "@id": "https://figosoftwares.com.br/#website",
      url: "https://figosoftwares.com.br",
      name: "FIGO Softwares",
      inLanguage: "pt-BR",
      publisher: { "@id": "https://figosoftwares.com.br/#organization" },
    },
  ],
};

export default function Portfolio() {
  return (
    <main className="figo-home min-h-screen overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />
      <SiteHeader whatsappUrl={whatsappUrl} />

      <section id="inicio" className="hero-grid relative flex min-h-[88vh] items-center pt-20">
        <div className="hero-aurora hero-aurora-one" />
        <div className="hero-aurora hero-aurora-two" />
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />
        <div className="scan-line" />

        <div className="hero-layout relative z-10 mx-auto grid w-full max-w-[90rem] items-center gap-10 px-5 py-12 sm:px-8 sm:py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-16">
          <div className="hero-copy max-w-3xl">
            <Reveal>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-violet-100/90 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-violet-700 shadow-[0_8px_24px_rgba(109,40,217,0.14)]">
                <Sparkles className="size-3.5" />
                Tecnologia com propósito
              </div>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="text-balance text-[2.65rem] font-black leading-[0.96] tracking-[-0.05em] sm:text-6xl lg:text-7xl xl:text-[5.6rem]">
                Ideias que viram
                <span className="hero-gradient block">sistemas vivos.</span>
              </h1>
            </Reveal>

            <Reveal delay={180}>
              <p className="hero-description mt-7 max-w-xl text-lg leading-8 text-white/58 sm:text-xl">
                Criamos produtos digitais que organizam operações, simplificam decisões e acompanham o crescimento do seu negócio.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-13 rounded-full bg-violet-500 px-7 font-bold shadow-[0_0_40px_rgba(139,92,246,0.28)] hover:bg-violet-400">
                  <Link href="#projetos">
                    Explorar projetos
                    <ArrowDown className="size-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-13 rounded-full border-0 bg-white/80 px-7 font-bold text-slate-800 shadow-[0_10px_30px_rgba(68,46,100,0.12)] hover:bg-white hover:text-violet-700">
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    Falar com a FIGO
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={340}>
              <div className="hero-benefits mt-12 flex flex-wrap gap-2.5 text-xs font-bold uppercase tracking-[0.12em]">
                <span className="flex items-center gap-2"><Check className="size-3.5 text-violet-700" /> Software sob medida</span>
                <span className="flex items-center gap-2"><Check className="size-3.5 text-violet-700" /> Experiência responsiva</span>
                <span className="flex items-center gap-2"><Check className="size-3.5 text-violet-700" /> Evolução contínua</span>
              </div>
            </Reveal>
          </div>

          <Reveal direction="right" delay={180} className="relative mx-auto w-full max-w-3xl lg:ml-auto">
            <div className="hero-console hero-console-desktop relative aspect-[1.12/1]">
              <div className="console-halo" />
              <div className="console-window console-window-main">
                <div className="console-bar">
                  <span className="bg-[#ff5f57]" /><span className="bg-[#febc2e]" /><span className="bg-[#28c840]" />
                  <div className="ml-3 h-2 w-28 rounded-full bg-white/8" />
                </div>
                <div className="console-main-screen relative aspect-[8/5] overflow-hidden">
                  <Image src="/images/solutions/atlas/screens/estoque-produtos.png" alt="Controle de estoque e produtos do sistema Atlas" fill sizes="(min-width: 1024px) 52vw, 100vw" unoptimized className="product-screenshot object-cover object-top" priority />
                </div>
              </div>
              <div className="console-window console-window-side">
                <Image src="/images/solutions/atlas/screens/acompanhamento-financeiro.png" alt="Acompanhamento financeiro do sistema Atlas" fill sizes="(min-width: 1280px) 470px, 42vw" unoptimized className="product-screenshot object-cover object-left-top" />
              </div>
              <div className="floating-status floating-status-one">
                <span className="status-pulse" />
                Estoque em tempo real
              </div>
              <div className="floating-status floating-status-two">
                <Bot className="size-4 text-violet-300" />
                Financeiro integrado
              </div>
              <div className="code-chip code-chip-one">{"{ operação: integrada }"}</div>
              <div className="code-chip code-chip-two">controlar / decidir / crescer</div>
            </div>

            <div className="mobile-product-showcase">
              <div className="mobile-product-head">
                <div className="flex items-center gap-2">
                  <span className="status-pulse" />
                  <span>Produto digital em evolução</span>
                </div>
                <span className="mobile-product-code">FIGO / 01</span>
              </div>
              <div className="mobile-product-screen">
                  <Image
                    src="/images/solutions/atlas/screens/estoque-produtos.png"
                    alt="Controle de estoque e produtos do sistema Atlas"
                    fill
                    sizes="(max-width: 767px) 92vw, 1px"
                    unoptimized
                    className="mobile-screen-slide mobile-screen-primary object-cover object-top"
                    priority
                  />
                  <Image
                    src="/images/solutions/atlas/screens/acompanhamento-financeiro.png"
                    alt="Acompanhamento financeiro do sistema Atlas"
                    fill
                    sizes="(max-width: 767px) 92vw, 1px"
                    unoptimized
                    className="mobile-screen-slide mobile-screen-secondary object-cover object-top"
                  />
                  <span className="mobile-screen-scan" />
                  <span className="mobile-screen-label">Estoque + financeiro</span>
              </div>
              <div className="mobile-product-benefits">
                <span><Gauge className="size-4" /> Gestão visual</span>
                <span><Zap className="size-4" /> Processos ágeis</span>
                <span><ShieldCheck className="size-4" /> Base segura</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="tech-marquee bg-white/70">
        <div className="marquee-track">
          {["MAIS CONTROLE", "MENOS RETRABALHO", "PROCESSOS INTEGRADOS", "DECISÕES COM DADOS", "ATENDIMENTO ÁGIL", "GESTÃO EM TEMPO REAL", "MAIS PRODUTIVIDADE", "CRESCIMENTO ORGANIZADO", "MAIS CONTROLE", "MENOS RETRABALHO", "PROCESSOS INTEGRADOS", "DECISÕES COM DADOS", "ATENDIMENTO ÁGIL", "GESTÃO EM TEMPO REAL", "MAIS PRODUTIVIDADE", "CRESCIMENTO ORGANIZADO"].map((item, index) => (
            <span key={`${item}-${index}`}><span className="text-violet-500">✦</span>{item}</span>
          ))}
        </div>
      </div>

      <section id="solucoes" className="relative py-24 sm:py-32">
        <div className="section-glow section-glow-right" />
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
          <Reveal className="max-w-3xl">
            <p className="eyebrow"><span>01</span> O que construímos</p>
            <h2 className="section-title">Tecnologia que trabalha junto com o negócio.</h2>
            <p className="section-copy">Do primeiro fluxo à operação completa, combinamos produto, design e engenharia para criar soluções que fazem sentido no dia a dia.</p>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.title} delay={index * 100}>
                <SpotlightCard className="service-card group h-full">
                  <div className="relative z-10 flex h-full flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between">
                      <span className="service-icon"><service.icon className="size-6" /></span>
                      <span className="font-mono text-xs text-white/22">/{service.number}</span>
                    </div>
                    <h3 className="mt-10 text-2xl font-bold tracking-[-0.03em]">{service.title}</h3>
                    <p className="card-description mt-4 flex-1 leading-7 text-white/48">{service.description}</p>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {service.tags.map((tag) => <span key={tag} className="tech-tag">{tag}</span>)}
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="projetos" className="relative bg-[#f0edf7] py-24 shadow-[inset_0_20px_50px_rgba(68,46,100,0.035),inset_0_-20px_50px_rgba(68,46,100,0.035)] sm:py-28">
        <div className="section-glow section-glow-left" />
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <Reveal>
              <p className="eyebrow"><span>02</span> Produtos & projetos</p>
              <h2 className="section-title">Construído para ser usado. Preparado para evoluir.</h2>
            </Reveal>
            <Reveal delay={100} className="lg:justify-self-end lg:text-right">
              <p className="max-w-xl text-lg leading-8 text-white/48">Soluções próprias e experiências digitais desenvolvidas para operações reais.</p>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <ProjectsCarousel projects={projects} />
          </Reveal>
        </div>
      </section>

      <section id="processo" className="relative py-24 sm:py-32">
        <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center"><span>03</span> Como fazemos</p>
            <h2 className="section-title">Clareza em cada etapa. Movimento o tempo todo.</h2>
          </Reveal>

          <div className="process-line relative mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {process.map((step, index) => (
              <Reveal key={step.title} delay={index * 90}>
                <div className="process-card group h-full">
                  <div className="process-number">0{index + 1}</div>
                  <step.icon className="mt-14 size-6 text-violet-700 transition duration-500 group-hover:rotate-6 group-hover:scale-110" />
                  <h3 className="mt-5 text-xl font-bold">{step.title}</h3>
                  <p className="card-description mt-3 text-sm leading-6 text-white/45">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <div className="value-panel grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:p-14">
              <div>
                <span className="service-icon"><ShieldCheck className="size-6" /></span>
                <h3 className="mt-7 text-3xl font-black tracking-[-0.04em] sm:text-4xl">Uma parceria além da entrega.</h3>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  [Database, "Base escalável", "Tecnologia preparada para novas integrações, usuários e funcionalidades."],
                  [Layers3, "Produto consistente", "Interface, regras e arquitetura pensadas como um único ecossistema."],
                  [BarChart3, "Decisões visíveis", "Dados importantes apresentados com contexto para facilitar a gestão."],
                  [Wrench, "Evolução próxima", "Acompanhamento técnico para o software continuar aderente à operação."],
                ].map(([Icon, title, text]) => {
                  const ItemIcon = Icon as typeof Database;
                  return (
                    <div key={title as string} className="rounded-2xl bg-white/55 p-5 shadow-[0_12px_34px_rgba(55,35,82,0.09)]">
                      <ItemIcon className="size-5 text-violet-700" />
                      <h4 className="mt-4 font-bold">{title as string}</h4>
                      <p className="mt-2 text-sm leading-6 text-white/42">{text as string}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="contato" className="px-5 pb-6 sm:px-8 sm:pb-8">
        <Reveal>
          <div className="contact-panel relative mx-auto max-w-[90rem] overflow-hidden rounded-[2rem] px-6 py-12 sm:px-10 sm:py-16 lg:px-14">
            <div className="contact-grid" />
            <div className="contact-orb contact-orb-one" /><div className="contact-orb contact-orb-two" />
            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <div>
                <p className="eyebrow text-violet-100"><Sparkles className="size-4" /> Próximo projeto</p>
                <h2 className="mt-6 text-balance text-4xl font-black leading-none tracking-[-0.055em] sm:text-5xl lg:text-6xl">Vamos construir algo que mova seu negócio?</h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-violet-100/65">Conte o que precisa funcionar melhor. A gente transforma o desafio em uma experiência digital clara, rápida e pronta para crescer.</p>
                <Button asChild size="lg" className="mt-8 h-13 rounded-full bg-white px-7 font-bold text-[#171020] hover:bg-violet-100">
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">Prefiro conversar no WhatsApp <ArrowUpRight className="size-4" /></a>
                </Button>
              </div>
              <FigoContactForm />
            </div>
          </div>
        </Reveal>
      </section>

      <footer className="mx-auto max-w-[94rem] px-5 py-8 sm:px-8 sm:py-10">
        <div className="footer-shell">
          <div className="grid gap-10 p-7 sm:grid-cols-2 sm:p-10 lg:grid-cols-[1.25fr_0.65fr_0.75fr_1fr] lg:gap-8 lg:p-12">
            <div className="sm:col-span-2 lg:col-span-1">
              <Link href="#inicio" className="flex w-fit items-center gap-3">
                <span className="grid size-12 place-items-center rounded-2xl bg-white shadow-[0_10px_28px_rgba(76,29,149,0.13)]">
                  <Image src="/figo-logo.png" alt="Logo FIGO" width={44} height={44} className="size-11 object-contain" />
                </span>
                <div>
                  <span className="block font-black tracking-[0.2em] text-[#21162f]">FIGO</span>
                  <span className="text-xs font-semibold text-violet-700">Softwares</span>
                </div>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-6 text-[#493b58]">Sistemas, produtos digitais e experiências web para empresas que querem organizar processos, ganhar eficiência e crescer.</p>
              <div className="mt-6 flex gap-2">
                <a href="https://www.instagram.com/figosoftwares/" target="_blank" rel="noreferrer" className="social-pill" aria-label="Instagram da FIGO"><Instagram className="size-4" /></a>
              </div>
            </div>

            <div>
              <h3 className="footer-title">Navegação</h3>
              <nav className="mt-5 grid gap-3">
                <Link href="#solucoes" className="footer-nav-link">Soluções</Link>
                <Link href="#projetos" className="footer-nav-link">Projetos</Link>
                <Link href="#processo" className="footer-nav-link">Processo</Link>
                <Link href="#contato" className="footer-nav-link">Contato</Link>
              </nav>
            </div>

            <div>
              <h3 className="footer-title">Soluções</h3>
              <div className="mt-5 grid gap-3">
                <a href="https://atlas.figosoftwares.com.br" target="_blank" rel="noreferrer" className="footer-nav-link inline-flex items-center gap-1.5">Atlas <ArrowUpRight className="size-3.5" /></a>
                <Link href="/solucoes/concessionaria" className="footer-nav-link">ERP Concessionária</Link>
                <Link href="/solucoes/barberapp" className="footer-nav-link">BarberApp</Link>
                <span className="text-sm leading-6 text-[#5d506b]">ERP completo para gestão de oficinas.</span>
              </div>
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="footer-title">Fale com a FIGO</h3>
              <div className="mt-5 grid gap-3 text-sm">
                <a href="mailto:contato@figosoftwares.com.br" className="footer-link"><Mail className="size-4" /> contato@figosoftwares.com.br</a>
                <a href="tel:+5583991778096" className="footer-link"><Phone className="size-4" /> +55 (83) 9 9177-8096</a>
                <span className="footer-link"><MapPin className="size-4" /> João Pessoa, PB</span>
              </div>
              <Button asChild className="mt-6 h-10 rounded-full border-0 px-5 font-bold shadow-[0_10px_25px_rgba(109,40,217,0.18)]">
                <a href={whatsappUrl} target="_blank" rel="noreferrer">Conversar agora <ArrowUpRight className="size-4" /></a>
              </Button>
            </div>
          </div>

          <div className="footer-bottom flex flex-col gap-4 px-7 py-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-12">
            <p>© {new Date().getFullYear()} FIGO Softwares. Todos os direitos reservados.</p>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <Link href="/politica-de-privacidade">Política de privacidade</Link>
              <Link href="/exclusao-de-dados">Exclusão de dados</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
