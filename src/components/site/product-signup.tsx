import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

export function ProductSignup({name,title,price,unit,image,alt,back,accent,benefits,children}:{
  name:string;title:string;price:string;unit:string;image:string;alt:string;back:string;accent:"violet"|"sage";benefits:string[];children:ReactNode
}){
  return <main className={`product-site product-${accent} min-h-screen`}>
    <header className="product-nav"><div className="product-nav-inner">
      <Link href="/" className="flex items-center gap-2 font-black tracking-widest"><Image src="/figo-logo.png" width={40} height={40} alt=""/>FIGO</Link>
      <Link href={back} className="product-nav-back"><ArrowLeft size={16}/> Voltar para {name}</Link>
    </div></header>
    <div className="product-container py-8 sm:py-14">
      <Reveal><div className="product-signup-grid">
        <section className="product-signup-aside">
          <div className="p-7 sm:p-10">
            <p className="product-plan-kicker">{name}</p>
            <h1 className="font-black text-4xl leading-tight tracking-tight">{title}</h1>
            <p className="mt-6 flex flex-wrap items-baseline gap-2"><strong className="text-5xl font-black tracking-tight">{price}</strong><span className="text-sm text-white/80">/{unit} por mês</span></p>
            <ul className="mt-6 space-y-3 text-sm">{benefits.map(benefit=><li key={benefit} className="flex items-center gap-2"><Check size={17} className="shrink-0 text-white/80"/>{benefit}</li>)}</ul>
          </div>
          <div className="product-signup-photo"><Image src={image} alt={alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover"/></div>
        </section>
        <section className="product-signup-form">{children}</section>
      </div></Reveal>
    </div>
  </main>;
}
