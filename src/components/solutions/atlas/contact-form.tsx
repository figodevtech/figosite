"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const availabilityLabels: Record<string, string> = {
  semana: "Tenho disponibilidade esta semana",
  proxima: "Prefiro agendar para a próxima semana",
  informacoes: "Quero primeiro receber mais informações",
};

const teamLabels: Record<string, string> = {
  "1-5": "1 a 5 pessoas",
  "6-15": "6 a 15 pessoas",
  "16-30": "16 a 30 pessoas",
  "31-plus": "Mais de 30 pessoas",
};

export function ContactForm() {
  const [availability, setAvailability] = useState("semana");
  const [team, setTeam] = useState("1-5");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("loading");
    setMessage("");

    const formData = new FormData(form);

    const payload = {
      nome: String(formData.get("nome") || ""),
      oficina: String(formData.get("oficina") || ""),
      whatsapp: String(formData.get("whatsapp") || ""),
      mensagem: String(formData.get("mensagem") || ""),
      disponibilidade: availabilityLabels[availability],
      equipe: teamLabels[team],
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Não foi possível enviar o formulário.");
      }

      form.reset();
      setAvailability("semana");
      setTeam("1-5");
      setStatus("success");
      setMessage("Recebemos sua solicitação. A Figo Softwares vai retornar em breve.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Não foi possível enviar o formulário.");
    }
  }

  return (
    <Card className="atlas-contact-card">
      <CardHeader>
        <CardTitle className="text-2xl">Solicitar contato</CardTitle>
        <CardDescription>
          Preencha os dados para a Figo Softwares retornar com uma apresentação.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form className="atlas-contact-form grid gap-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-semibold" htmlFor="nome">
                Nome
              </label>
              <Input id="nome" name="nome" placeholder="Seu nome" required />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold" htmlFor="oficina">
                Oficina
              </label>
              <Input id="oficina" name="oficina" placeholder="Nome da oficina" required />
            </div>
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-semibold" htmlFor="whatsapp">
              WhatsApp
            </label>
            <Input id="whatsapp" name="whatsapp" placeholder="(00) 00000-0000" required />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-semibold" htmlFor="mensagem">
              Principal necessidade
            </label>
            <Textarea
              id="mensagem"
              name="mensagem"
              placeholder="Ex: organizar ordens de serviço, controlar estoque, melhorar financeiro..."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-semibold" htmlFor="disponibilidade">
                Disponibilidade
              </label>
              <Select value={availability} onValueChange={setAvailability}>
                <SelectTrigger id="disponibilidade">
                  <SelectValue placeholder="Selecione uma opção" />
                </SelectTrigger>
                <SelectContent className="border-0 shadow-2xl">
                  <SelectItem value="semana">Tenho disponibilidade esta semana</SelectItem>
                  <SelectItem value="proxima">Prefiro agendar para a próxima semana</SelectItem>
                  <SelectItem value="informacoes">Quero primeiro receber mais informações</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold" htmlFor="equipe">
                Tamanho da equipe
              </label>
              <Select value={team} onValueChange={setTeam}>
                <SelectTrigger id="equipe">
                  <SelectValue placeholder="Selecione uma opção" />
                </SelectTrigger>
                <SelectContent className="border-0 shadow-2xl">
                  <SelectItem value="1-5">1 a 5 pessoas</SelectItem>
                  <SelectItem value="6-15">6 a 15 pessoas</SelectItem>
                  <SelectItem value="16-30">16 a 30 pessoas</SelectItem>
                  <SelectItem value="31-plus">Mais de 30 pessoas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button type="submit" size="lg" className="mt-2" disabled={status === "loading"}>
            {status === "loading" ? "Enviando..." : "Enviar interesse"}
          </Button>
          <p
            className={
              status === "error"
                ? "text-sm font-medium text-destructive"
                : "text-sm font-medium text-primary"
            }
            role="status"
          >
            {message}
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
