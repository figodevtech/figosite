"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function FigoContactForm({ origem = "Site institucional", heading = "Envie sua ideia" }: { origem?: string; heading?: string } = {}) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: String(formData.get("nome") || ""),
          empresa: String(formData.get("empresa") || ""),
          email: String(formData.get("email") || ""),
          whatsapp: String(formData.get("whatsapp") || ""),
          mensagem: String(formData.get("mensagem") || ""),
          origem,
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível enviar sua mensagem.");

      form.reset();
      setStatus("success");
      setMessage("Mensagem enviada. A FIGO entrará em contato em breve.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Não foi possível enviar sua mensagem.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="figo-contact-form">
      <div className="mb-6 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl bg-violet-100 text-violet-700">
          <Mail className="size-5" />
        </span>
        <div>
          <h3 className="font-black text-[#1d1528]">{heading}</h3>
          <p className="text-sm text-[#554866]">Retornaremos pelo e-mail ou WhatsApp.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="contact-field">
          <span>Seu nome *</span>
          <Input name="nome" placeholder="Como podemos chamar você?" required />
        </label>
        <label className="contact-field">
          <span>Empresa</span>
          <Input name="empresa" placeholder="Nome da sua empresa" />
        </label>
        <label className="contact-field">
          <span>E-mail *</span>
          <Input name="email" type="email" placeholder="voce@empresa.com" required />
        </label>
        <label className="contact-field">
          <span>WhatsApp</span>
          <Input name="whatsapp" inputMode="tel" placeholder="(83) 99999-9999" />
        </label>
      </div>

      <label className="contact-field mt-4">
        <span>Sobre o que vamos conversar? *</span>
        <Textarea
          name="mensagem"
          placeholder="Conte brevemente o desafio, sistema ou ideia que você quer desenvolver."
          className="min-h-28 resize-none"
          required
        />
      </label>

      <Button type="submit" size="lg" className="mt-5 h-12 w-full rounded-xl font-bold" disabled={status === "loading"}>
        {status === "loading" ? "Enviando..." : "Enviar mensagem"}
        {status !== "loading" && <ArrowRight className="size-4" />}
      </Button>

      {message && (
        <p className={`mt-4 flex items-start gap-2 text-sm font-semibold ${status === "error" ? "text-red-600" : "text-emerald-700"}`} role="status">
          {status === "success" && <CheckCircle2 className="mt-0.5 size-4 shrink-0" />}
          {message}
        </p>
      )}
    </form>
  );
}
