import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowDown, ArrowLeft, ArrowRight, Check, ChevronDown, CircleCheck, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { FigoContactForm } from "@/components/site/contact-form";

export type ProductFeature = { icon: LucideIcon; title: string; text: string };
export type ProductLandingData = {
  name: string;
  tagline: string;
  highlight: string;
  description: string;
  audience: string;
  accent: "violet" | "sage";
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  imageLabel: string;
  highlights: string[];
  previewTitle: string;
  previewRows: { label: string; value: string; status: string }[];
  featuresHeading: string;
  featuresIntro: string;
  features: ProductFeature[];
  workflow: { title: string; text: string }[];
  price: string;
  unit: string;
  signupHref: string;
  signupLabel: string;
  planItems: string[];
  faq: [string, string][];
};

export function ProductLanding({ data }: { data: ProductLandingData }) {
  const Icon = data.icon;
  const contactUrl = "https://wa.me/5583991778096?text=" + encodeURIComponent("Olá! Gostaria de conhecer o " + data.name + ".");
  return (
    <div className={`product-site product-${data.accent}`}>
      <header className="product-nav">
        <div className="product-nav-inner">
          <Link href="/" className="flex items-center gap-2 font-black tracking-widest" aria-label="FIGO Softwares, início">
            <Image src="/figo-logo.png" width={40} height={40} alt="" /> FIGO
          </Link>
          <nav aria-label="Navegação da solução" className="hidden items-center gap-7 text-sm font-semibold lg:flex">
            <a href="#recursos">Funcionalidades</a><a href="#como-funciona">Como funciona</a><a href="#plano">Plano</a><a href="#perguntas">Dúvidas</a>
          </nav>
          <Link href="/#projetos" className="product-nav-back"><ArrowLeft size={16}/> <span>Ver soluções</span></Link>
        </div>
      </header>

      <main>
        <section className="product-hero">
          <div className="product-aura product-aura-one" aria-hidden="true"/>
          <div className="product-aura product-aura-two" aria-hidden="true"/>
          <div className="product-container product-hero-layout">
            <div className="min-w-0">
              <Reveal><div className="product-eyebrow"><Icon size={16}/>{data.name}</div></Reveal>
              <Reveal delay={70}><h1 className="product-h1">{data.tagline}<span>{data.highlight}</span></h1></Reveal>
              <Reveal delay={140}><p className="product-lead">{data.description}</p></Reveal>
              <Reveal delay={210}><div className="product-actions">
                <Link href={data.signupHref} className="product-btn product-btn-primary">{data.signupLabel}<ArrowRight size={18}/></Link>
                <a href="#recursos" className="product-btn product-btn-outline">Explorar recursos<ArrowDown size={16}/></a>
              </div></Reveal>
              <Reveal delay={280}><p className="mt-4 text-sm font-semibold" style={{color:"var(--product-accent)"}}>{data.price} / mês · {data.unit.toLowerCase()}</p><div className="product-benefits">{data.highlights.map(label=><span key={label}><Check size={14}/>{label}</span>)}</div></Reveal>
            </div>
            <Reveal direction="right" delay={150} className="product-visual min-w-0">
              <div className="product-photo">
                <Image src={data.image} alt={data.imageAlt} fill priority sizes="(min-width:1024px) 52vw, 90vw" className="object-cover"/>
                <div className="product-photo-caption"><Icon size={18}/><strong>{data.imageLabel}</strong></div>
              </div>
              <div className="product-preview" aria-label="Exemplo ilustrativo do painel de gestão">
                <div className="product-preview-head"><span className="product-preview-icon"><Icon size={19}/></span><div><p>{data.previewTitle}</p><small>Exemplo do painel</small></div><span className="product-preview-dot"/></div>
                {data.previewRows.map(row=><div className="product-preview-row" key={row.label}><div><span>{row.label}</span><strong>{row.value}</strong></div><span className="product-preview-status">{row.status}</span></div>)}
              </div>
              <div className="product-float-card"><ShieldCheck size={20}/><div>Gestão integrada<small>Acesso por empresa</small></div></div>
            </Reveal>
          </div>
        </section>

        <section id="recursos" className="product-section product-feature-section">
          <div className="product-container">
            <Reveal className="product-section-heading"><p className="product-kicker">Funcionalidades</p><h2>{data.featuresHeading}</h2><p>{data.featuresIntro}</p></Reveal>
            <div className="product-feature-grid">{data.features.map(({icon:FeatureIcon,title,text},index)=>
              <Reveal key={title} delay={(index%3)*75} className="product-feature-wrap"><article className="product-feature-card"><div className="product-feature-icon"><FeatureIcon size={25} strokeWidth={1.7}/></div><h3>{title}</h3><p>{text}</p></article></Reveal>
            )}</div>
          </div>
        </section>

        <section id="como-funciona" className="product-section product-workflow-section">
          <div className="product-container">
            <Reveal className="product-section-heading"><p className="product-kicker">Como funciona</p><h2>Do cadastro à rotina.</h2><p>Um fluxo pensado para começar e acompanhar a evolução do negócio.</p></Reveal>
            <div className="product-workflow-grid">{data.workflow.map((step,index)=><Reveal key={step.title} delay={index*90}><article className="product-workflow-card"><span className="product-step-number">{String(index+1).padStart(2,"0")}</span><h3>{step.title}</h3><p>{step.text}</p></article></Reveal>)}</div>
          </div>
        </section>

        <section id="plano" className="product-section">
          <div className="product-container">
            <Reveal><div className="product-plan">
              <div><span className="product-plan-kicker"><Sparkles size={16}/> Assinatura mensal</span><h2>Um plano para sua {data.audience}.</h2><p>Os recursos essenciais para organizar a operação, com cobrança mensal pelo Asaas.</p><ul>{data.planItems.map(item=><li key={item}><CircleCheck size={18}/>{item}</li>)}</ul></div>
              <div className="product-plan-price"><p>Mensalidade</p><div><strong>{data.price}</strong><span>/ mês</span></div><small>{data.unit}</small><Link href={data.signupHref} className="product-btn product-btn-white">{data.signupLabel}<ArrowRight size={18}/></Link><a href={contactUrl} target="_blank" rel="noreferrer" className="product-plan-contact">Conversar com a FIGO</a></div>
            </div></Reveal>
          </div>
        </section>

        <section id="perguntas" className="product-section product-faq-section">
          <div className="product-container product-faq-layout">
            <Reveal><p className="product-kicker">Dúvidas frequentes</p><h2 className="product-section-title">Tudo o que você precisa saber.</h2><p className="product-lead text-base">Entenda como a plataforma funciona antes de começar.</p></Reveal>
            <div className="product-faq-list">{data.faq.map(([question,answer],index)=><Reveal key={question} delay={index*40}><details><summary>{question}<ChevronDown size={18}/></summary><p>{answer}</p></details></Reveal>)}</div>
          </div>
        </section>

        <section id="contato" className="product-section product-contact-section">
          <div className="product-container grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <Reveal><p className="product-kicker">Fale com a FIGO</p><h2 className="product-section-title">Vamos conversar sobre seu negócio?</h2><p className="product-lead">Tire dúvidas sobre o {data.name} e conheça os recursos da solução.</p><a className="product-btn product-btn-primary mt-6" href={contactUrl} target="_blank" rel="noreferrer">Falar pelo WhatsApp<ArrowRight size={18}/></a></Reveal>
            <Reveal direction="right"><FigoContactForm origem={data.name} heading="Tenho interesse na solução"/></Reveal>
          </div>
        </section>
      </main>
      <footer className="product-footer"><div className="product-container flex flex-wrap items-center justify-between gap-4"><Link href="/" className="flex items-center gap-2 font-bold"><Globe2 size={17}/> FIGO Softwares</Link><p className="text-sm">Tecnologia para o seu negócio.</p><Link href="/politica-de-privacidade" className="text-sm hover:underline">Privacidade</Link></div></footer>
    </div>
  );
}
