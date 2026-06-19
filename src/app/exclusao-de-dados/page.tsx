import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal-page-layout";

const CONTACT_EMAIL = "contato@figosoftwares.com.br";

export const metadata: Metadata = {
  title: "Exclusão de Dados do Usuário | FIGO",
  description:
    "Instruções para solicitar a exclusão de dados pessoais armazenados pela FIGO.",
};

const sections = [
  {
    title: "1. Como solicitar a exclusão",
    content: (
      <>
        <p>
          O usuário pode solicitar a exclusão dos dados enviando um e-mail para
          o contato oficial:{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <p>Para facilitar a análise, envie no e-mail:</p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Nome completo;</li>
          <li>E-mail usado no cadastro;</li>
          <li>Telefone, se aplicável;</li>
          <li>Solicitação clara de exclusão dos dados.</li>
        </ul>
      </>
    ),
  },
  {
    title: "2. Prazo para atendimento",
    content: (
      <p>
        A solicitação será analisada e processada em prazo razoável, conforme a
        legislação aplicável.
      </p>
    ),
  },
  {
    title: "3. Dados que podem ser mantidos",
    content: (
      <p>
        Alguns dados podem ser mantidos quando necessário para cumprimento de
        obrigações legais, fiscais, regulatórias, prevenção de fraudes,
        segurança ou exercício regular de direitos.
      </p>
    ),
  },
  {
    title: "4. Login com Meta, Facebook ou Instagram",
    content: (
      <p>
        Se o usuário utilizou login ou integração com Meta, Facebook ou
        Instagram, ele também pode remover o acesso diretamente nas
        configurações da conta da respectiva plataforma.
      </p>
    ),
  },
  {
    title: "5. Confirmação da exclusão",
    content: (
      <p>
        Após o processamento da solicitação, poderemos enviar uma confirmação ao
        usuário pelo e-mail informado.
      </p>
    ),
  },
  {
    title: "6. Contato",
    content: (
      <p>
        E-mail:{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    ),
  },
];

export default function DataDeletionPage() {
  return (
    <LegalPageLayout
      title="Exclusão de Dados do Usuário"
      description="Esta página explica como o usuário pode solicitar a exclusão dos seus dados pessoais armazenados em nosso sistema."
    >
      {sections.map((section) => (
        <section key={section.title} className="space-y-3">
          <h2 className="text-xl font-semibold text-foreground">
            {section.title}
          </h2>
          <div className="space-y-3">{section.content}</div>
        </section>
      ))}
    </LegalPageLayout>
  );
}
