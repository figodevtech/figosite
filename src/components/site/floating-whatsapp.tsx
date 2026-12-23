"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const product = pathname.startsWith("/solucoes/concessionaria")
    ? "ERP Concessionária"
    : pathname.startsWith("/solucoes/barberapp")
      ? "BarberApp"
      : null;
  const message = product ? `Olá! Gostaria de conhecer o ${product}.` : "Olá! Gostaria de conhecer as soluções da FIGO Softwares.";
  return <a href={`https://wa.me/5583991778096?text=${encodeURIComponent(message)}`}
    target="_blank" rel="noopener noreferrer" className="figo-whatsapp" title="Falar com a FIGO pelo WhatsApp" aria-label="Falar com a FIGO pelo WhatsApp">
    <Image src="/icons/whatsapp.svg" alt="" width={30} height={30}/>
  </a>;
}
