"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

const links = [
  ["Soluções", "#solucoes"],
  ["Projetos", "#projetos"],
  ["Processo", "#processo"],
  ["Contato", "#contato"],
];

export function SiteHeader({ whatsappUrl }: { whatsappUrl: string }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <header className="figo-nav fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <div ref={navRef} className="nav-shell relative mx-auto flex h-16 max-w-[86rem] items-center justify-between rounded-2xl px-4 sm:px-6">
        <Link href="#inicio" className="group flex min-w-0 items-center gap-3" aria-label="Figo Softwares — início" onClick={() => setOpen(false)}>
          <span className="relative grid size-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-violet-50 shadow-[0_7px_20px_rgba(76,29,149,0.1)]">
            <Image src="/figo-logo.png" alt="" width={40} height={40} className="size-9 object-contain" priority />
            <span className="absolute inset-0 bg-violet-400/10 opacity-0 transition group-hover:opacity-100" />
          </span>
          <span className="hidden sm:block">
            <span className="block text-sm font-black tracking-[0.22em]">FIGO</span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.3em] text-white/42">Softwares</span>
          </span>
        </Link>

        <nav className="nav-menu hidden items-center gap-1 rounded-full p-1 text-sm font-semibold md:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="nav-link">{label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="nav-cta hidden h-10 rounded-full border-0 px-5 font-bold text-white sm:inline-flex">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <span className="hidden lg:inline">Iniciar um projeto</span>
              <span className="lg:hidden">Contato</span>
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="mobile-menu-button md:hidden"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="mobile-nav-panel md:hidden">
            <nav className="grid gap-1">
              {links.map(([label, href]) => (
                <Link key={href} href={href} onClick={() => setOpen(false)} className="mobile-nav-link">
                  {label}
                  <ArrowUpRight className="size-4" />
                </Link>
              ))}
            </nav>
            <Button asChild className="nav-cta mt-3 h-11 w-full rounded-xl border-0 font-bold text-white sm:hidden">
              <a href={whatsappUrl} target="_blank" rel="noreferrer">Iniciar um projeto <ArrowUpRight className="size-4" /></a>
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
