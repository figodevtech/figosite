"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  BarChart3,
  CalendarCheck,
  Car,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  ClipboardCheck,
  CreditCard,
  FileCheck2,
  ListChecks,
  LockKeyhole,
  Monitor,
  PackageCheck,
  ShoppingBag,
  UsersRound,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: BarChart3,
    title: "Dashboards",
    label: "Indicadores",
    text: "Veja indicadores de ordens, clientes, vendas, estoque, comissoes e financeiro sem depender de planilhas.",
    image: "/images/solutions/atlas/screens/dashboard.png",
    bullets: ["KPIs de operacao e financeiro", "Leitura rapida de desempenho", "Dados para decisao do gestor"],
  },
  {
    icon: UsersRound,
    title: "Clientes",
    label: "Cadastro e historico",
    text: "Cadastre clientes, contatos, historico de atendimentos e dados importantes para a proxima visita.",
    image: "/images/solutions/atlas/screens/clientes.png",
    bullets: ["Historico por cliente", "Dados de contato sempre acessiveis", "Base pronta para retorno e fidelizacao"],
  },
  {
    icon: Car,
    title: "Veiculos",
    label: "Frota e vinculos",
    text: "Consulte placas, modelos, ano, proprietario e historico de atendimento de cada veiculo.",
    image: "/images/solutions/atlas/screens/veiculos.png",
    bullets: ["Vinculo com proprietario", "Consulta rapida por placa", "Historico do veiculo centralizado"],
  },
  {
    icon: ClipboardCheck,
    title: "Ordens de servico",
    label: "Atendimento e execucao",
    text: "Controle abertura, orcamento, aprovacao, execucao, responsaveis, servicos, pecas, anexos e conclusao da O.S.",
    image: "/images/solutions/atlas/screens/ordens-servico.png",
    bullets: ["Status da O.S. em tempo real", "Servicos e produtos no mesmo fluxo", "Anexos e observacoes centralizados"],
  },
  {
    icon: ListChecks,
    title: "Checklists personalizados",
    label: "Veículos, peças e equipamentos",
    text: "Crie modelos de checagem adaptados ao seu processo para inspecionar veículos, peças, máquinas ou equipamentos recebidos para reparo.",
    image: "/images/solutions/atlas/screens/checklists-personalizados.png",
    bullets: ["Modelos configuráveis por categoria", "Itens definidos para cada tipo de inspeção", "Mais segurança na entrada e na entrega"],
  },
  {
    icon: CalendarCheck,
    title: "Agendamentos",
    label: "Agenda conectada",
    text: "Receba solicitacoes, aprove horarios e transforme agenda em atendimento com processo definido.",
    image: "/images/solutions/atlas/screens/agendamentos.png",
    bullets: ["Solicitacoes registradas", "Aprovacao de horarios", "Agenda conectada ao atendimento"],
  },
  {
    icon: ShoppingBag,
    title: "Integração com Shopee e Mercado Livre",
    label: "Marketplaces conectados",
    text: "Centralize no Atlas a operação dos seus canais de venda, conectando produtos, anúncios, pedidos e atendimento dos marketplaces.",
    image: "/images/solutions/atlas/screens/marketplace.png",
    bullets: ["Produtos e anúncios vinculados ao ERP", "Pedidos e estoque no mesmo fluxo", "Atendimento e desempenho centralizados"],
  },
  {
    icon: Monitor,
    title: "Acompanhamento de OS",
    label: "Execução em tempo real",
    text: "Acompanhe as ordens em execução, os serviços concluídos e o tempo de cada atendimento em uma tela operacional dedicada.",
    image: "/images/solutions/atlas/screens/acompanhamento.png",
    bullets: ["Status das ordens em tempo real", "Visão separada por setor", "Mais transparência durante a execução"],
  },
  {
    icon: CircleDollarSign,
    title: "Acompanhamento financeiro",
    label: "Cobranças em tempo real",
    text: "Visualize valores em aberto, pagamentos recebidos e o andamento das cobranças sem precisar consultar cada ordem individualmente.",
    image: "/images/solutions/atlas/screens/acompanhamento-financeiro.png",
    bullets: ["Total em aberto e recebido", "Progresso de pagamento por ordem", "Visão rápida para recepção e financeiro"],
  },
  {
    icon: PackageCheck,
    title: "Estoque de pecas",
    label: "Produtos e consumo",
    text: "Acompanhe produtos, fornecedores, entradas, saidas, estoque minimo e itens consumidos em cada atendimento.",
    image: "/images/solutions/atlas/screens/estoque-produtos.png",
    bullets: ["Controle de entradas e saidas", "Estoque minimo e itens criticos", "Baixa ligada a execucao da oficina"],
  },
  {
    icon: CreditCard,
    title: "Financeiro",
    label: "Caixa e pagamentos",
    text: "Organize pagamentos, contas, categorias, bancos, fluxo de caixa e relatorios para decisoes mais seguras.",
    image: "/images/solutions/atlas/screens/fluxo-de-caixa.png",
    bullets: ["Pagamentos por ordem ou venda", "Fluxo de caixa por categoria", "Visao clara de contas e recebimentos"],
  },
  {
    icon: FileCheck2,
    title: "Fiscal",
    label: "Notas e documentos",
    text: "Estruture os dados para rotinas fiscais, notas de servico, notas de produto e configuracoes da empresa.",
    image: "/images/solutions/atlas/screens/fiscal.png",
    bullets: ["Dados fiscais organizados", "Rotina de notas mais previsivel", "Menos retrabalho no fechamento"],
  },
  {
    icon: LockKeyhole,
    title: "Perfis e permissoes",
    label: "Acesso seguro",
    text: "Separe acessos por funcao para recepcao, mecanicos, financeiro, gerencia e administracao.",
    image: "/images/solutions/atlas/screens/perfis-permissoes.png",
    bullets: ["Perfis por funcao", "Protecao de dados sensiveis", "Equipe focada no que precisa acessar"],
  },
];

export function FeaturesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = features[activeIndex];
  const [carouselIndex, setCarouselIndex] = useState(activeIndex);
  const [dialogOpen, setDialogOpen] = useState(false);
  const swipeStartX = useRef<number | null>(null);
  const preventDialogOpen = useRef(false);

  useEffect(() => {
    const preloadTimer = window.setTimeout(() => {
      features.forEach((feature) => {
        const image = new window.Image();
        image.src = feature.image;
      });
    }, 700);

    return () => window.clearTimeout(preloadTimer);
  }, []);

  const showPreviousFeature = () => {
    setActiveIndex((current) => (current === 0 ? features.length - 1 : current - 1));
  };

  const showNextFeature = () => {
    setActiveIndex((current) => (current === features.length - 1 ? 0 : current + 1));
  };

  const handlePreviewPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    swipeStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePreviewPointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (swipeStartX.current === null) return;

    const distance = event.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (Math.abs(distance) < 48) return;

    preventDialogOpen.current = true;
    if (distance > 0) showPreviousFeature();
    else showNextFeature();
  };

  return (
    <div className="mt-12">
      <div className="features-shell">
        <div className="features-mobile-select">
          <Select value={String(activeIndex)} onValueChange={(value) => setActiveIndex(Number(value))}>
            <SelectTrigger className="h-14 rounded-2xl border-0 bg-white/12 px-4 text-left text-white shadow-[0_10px_28px_rgba(24,12,57,0.18)] focus-visible:ring-white/25">
              <SelectValue aria-label={active.title}>
                <span className="flex min-w-0 items-center gap-3">
                  <span className="feature-tab-icon">
                    <active.icon className="size-4" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block truncate text-sm font-bold">{active.title}</span>
                    <span className="mt-1 block truncate text-xs text-white/70">{active.label}</span>
                  </span>
                </span>
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-0 shadow-2xl">
              {features.map((feature, index) => (
                <SelectItem key={feature.title} value={String(index)} className="py-3">
                  <span className="flex flex-col gap-1 leading-tight">
                    <span className="font-semibold">{feature.title}</span>
                    <span className="text-xs text-muted-foreground">{feature.label}</span>
                  </span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="features-sidebar">
          {features.map((feature, index) => (
            <button
              key={feature.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn("feature-tab group", activeIndex === index && "is-active")}
            >
              <span className="feature-tab-icon">
                <feature.icon className="size-4" />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-sm font-bold">{feature.title}</span>
                <span className="mt-1 block text-xs opacity-70">{feature.label}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="feature-preview-card">
          <div className="grid gap-6 lg:grid-cols-[minmax(340px,0.72fr)_minmax(0,1.28fr)]">
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div key={active.title} className="feature-copy-content">
                <div className="feature-module-nav">
                  <span>Módulo {String(activeIndex + 1).padStart(2, "0")} / {String(features.length).padStart(2, "0")}</span>
                  <div className="flex gap-2">
                    <button type="button" onClick={showPreviousFeature} className="feature-nav-button" aria-label="Módulo anterior">
                      <ChevronLeft className="size-4" />
                    </button>
                    <button type="button" onClick={showNextFeature} className="feature-nav-button" aria-label="Próximo módulo">
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                </div>
                <Badge className="mb-4">{active.label}</Badge>
                <h3 className="text-3xl font-extrabold tracking-normal text-foreground sm:text-4xl">{active.title}</h3>
                <p className="mt-4 text-base leading-7 text-muted-foreground">{active.text}</p>
                <div className="mt-7 grid gap-3">
                  {active.bullets.map((bullet, index) => (
                    <div
                      key={bullet}
                      className="feature-benefit rounded-2xl bg-primary/5 px-4 py-3 text-sm font-semibold text-foreground"
                      style={{ animationDelay: `${100 + index * 70}ms` }}
                    >
                      <span className="feature-benefit-dot" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="feature-device-wrap">
              <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogTrigger asChild>
                  <button
                    type="button"
                    className="feature-device group text-left"
                    onPointerDown={handlePreviewPointerDown}
                    onPointerUp={handlePreviewPointerUp}
                    onPointerCancel={() => { swipeStartX.current = null; }}
                    onClick={(event) => {
                      if (preventDialogOpen.current) {
                        event.preventDefault();
                        preventDialogOpen.current = false;
                        return;
                      }
                      setCarouselIndex(activeIndex);
                    }}
                    aria-label="Arraste para navegar pelos módulos ou toque para abrir a galeria"
                  >
                    <div className="feature-device-top">
                      <span />
                      <span />
                      <span />
                    </div>
                    <div className="feature-device-screen">
                      <FeatureScreen
                        key={active.image}
                        src={active.image}
                        alt={`Previa visual de ${active.title}`}
                        sizes="(min-width: 1280px) 52vw, (min-width: 901px) 48vw, 92vw"
                        className="feature-screen-image object-cover object-top transition duration-500 group-hover:scale-[1.01]"
                        priority={activeIndex === 0}
                      />
                      <div className="absolute inset-0 opacity-0 transition group-hover:opacity-100">
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/92 px-4 py-2 text-sm font-bold text-[#20123a] shadow-xl">
                          Abrir galeria
                        </div>
                      </div>
                    </div>
                  </button>
                </DialogTrigger>
                <FeatureCarousel activeIndex={carouselIndex} setActiveIndex={setCarouselIndex} />
              </Dialog>
              <div className="feature-floating-card">
                <active.icon className="size-5 text-primary" />
                <span>{active.label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCarousel({
  activeIndex,
  setActiveIndex,
}: {
  activeIndex: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
}) {
  const feature = features[activeIndex];
  const Icon = feature.icon;
  const swipeStartX = useRef<number | null>(null);

  const goToPrevious = () => {
    setActiveIndex((current) => (current === 0 ? features.length - 1 : current - 1));
  };

  const goToNext = () => {
    setActiveIndex((current) => (current === features.length - 1 ? 0 : current + 1));
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    swipeStartX.current = event.clientX;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartX.current === null) return;

    const distance = event.clientX - swipeStartX.current;
    swipeStartX.current = null;

    if (Math.abs(distance) < 48) return;
    if (distance > 0) goToPrevious();
    else goToNext();
  };

  return (
    <DialogContent showCloseButton={false} className="max-h-[96vh] w-[calc(100vw-1rem)] max-w-[min(98vw,1680px)] overflow-hidden rounded-2xl border-0 sm:w-[calc(100vw-2rem)] sm:rounded-3xl">
      <DialogClose asChild>
        <button
          type="button"
          className="absolute right-3 top-3 z-30 grid size-11 touch-manipulation place-items-center rounded-full bg-white text-[#20123a] shadow-xl transition hover:scale-105 sm:right-4 sm:top-4"
          aria-label="Fechar galeria"
        >
          <X className="size-5" />
        </button>
      </DialogClose>
      <div className="grid max-h-[96vh] overflow-y-auto lg:grid-cols-[minmax(0,1.45fr)_minmax(380px,0.55fr)]">
        <div className="bg-[#151022] p-4 sm:p-6">
          <div
            className="feature-carousel-image relative aspect-[8/5] overflow-hidden rounded-xl bg-[#f5f3fb] sm:rounded-2xl"
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => { swipeStartX.current = null; }}
          >
            <FeatureScreen
              key={feature.image}
              src={feature.image}
              alt={`Imagem ampliada de ${feature.title}`}
              sizes="(min-width: 1024px) 68vw, 100vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#151022]/35 to-transparent" />
            <button
              type="button"
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#20123a] shadow-xl transition hover:bg-white sm:left-4 sm:size-11"
              aria-label="Imagem anterior"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-[#20123a] shadow-xl transition hover:bg-white sm:right-4 sm:size-11"
              aria-label="Proxima imagem"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {features.map((item, index) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver ${item.title}`}
                className={cn(
                  "h-2.5 rounded-full transition-all",
                  activeIndex === index ? "w-8 bg-white" : "w-2.5 bg-white/35 hover:bg-white/65",
                )}
              />
            ))}
          </div>
        </div>
        <div className="relative z-10 bg-background p-5 sm:p-7 lg:p-9">
          <DialogHeader>
            <Badge className="mb-3 w-fit">{feature.label}</Badge>
            <DialogTitle className="flex items-center gap-3 text-xl sm:text-2xl">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary sm:size-10">
                <Icon className="size-5" />
              </span>
              {feature.title}
            </DialogTitle>
            <DialogDescription>{feature.text}</DialogDescription>
          </DialogHeader>

          <div className="mt-8 grid gap-3">
            {feature.bullets.map((bullet) => (
              <div
                key={bullet}
                className="rounded-2xl border-0 bg-primary/5 px-4 py-3 text-sm font-medium text-foreground shadow-[0_8px_24px_rgba(72,43,130,0.07)]"
              >
                {bullet}
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border-0 bg-secondary/70 p-4 text-sm font-semibold text-muted-foreground shadow-[0_10px_28px_rgba(48,31,87,0.08)]">
            Use as setas ou os indicadores abaixo da imagem para navegar por todas as telas.
          </div>
        </div>
      </div>
    </DialogContent>
  );
}

function FeatureScreen({
  src,
  alt,
  sizes,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <div className={cn("feature-image-loader", loaded && "is-loaded")} aria-hidden={loaded}>
        <span className="feature-loader-mark" />
        <span>Carregando visualização...</span>
      </div>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        unoptimized
        priority={priority}
        draggable={false}
        onLoad={() => setLoaded(true)}
        className={cn(className, "feature-loaded-image", loaded && "is-loaded")}
      />
    </>
  );
}
