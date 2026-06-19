import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/legal-page-layout";

const CONTACT_EMAIL = "contato@figosoftwares.com.br";

export const metadata: Metadata = {
  title: "Política de Privacidade | FIGO",
  description:
    "Política de Privacidade da FIGO com informações sobre coleta, uso, armazenamento, compartilhamento e exclusão de dados pessoais.",
};

const sections = [
  {
    title: "1. Informações que coletamos",
    content: (
      <>
        <p>
          Podemos coletar dados fornecidos pelo próprio usuário, como nome,
          e-mail, telefone, dados de login, informações de perfil e dados
          necessários para o funcionamento do sistema.
        </p>
        <p>
          Também podemos coletar informações técnicas, como endereço IP,
          navegador, dispositivo, páginas acessadas e registros de uso.
        </p>
      </>
    ),
  },
  {
    title: "2. Como usamos as informações",
    content: (
      <>
        <p>Os dados podem ser usados para:</p>
        <ul className="mt-3 list-disc space-y-2 pl-6">
          <li>Identificar e autenticar usuários;</li>
          <li>Fornecer acesso às funcionalidades do sistema;</li>
          <li>Melhorar a experiência do usuário;</li>
          <li>Entrar em contato quando necessário;</li>
          <li>Cumprir obrigações legais e regulatórias;</li>
          <li>
            Integrar funcionalidades com serviços de terceiros, como Meta,
            Facebook, Instagram ou WhatsApp, quando autorizado pelo usuário.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "3. Compartilhamento de dados",
    content: (
      <p>
        Não vendemos dados pessoais dos usuários. Os dados podem ser
        compartilhados apenas quando necessário para funcionamento do serviço,
        cumprimento de lei, ordem judicial, segurança, prevenção de fraudes ou
        integração com serviços autorizados pelo usuário.
      </p>
    ),
  },
  {
    title: "4. Armazenamento e segurança",
    content: (
      <p>
        Adotamos medidas técnicas e organizacionais para proteger os dados
        contra acesso não autorizado, perda, alteração ou divulgação indevida.
      </p>
    ),
  },
  {
    title: "5. Cookies e tecnologias semelhantes",
    content: (
      <p>
        O site pode usar cookies ou tecnologias semelhantes para melhorar a
        navegação, autenticação, análise de uso e funcionamento de recursos.
      </p>
    ),
  },
  {
    title: "6. Serviços de terceiros",
    content: (
      <p>
        O sistema pode utilizar integrações com plataformas externas, como
        Meta, Facebook, Instagram, WhatsApp, Google, provedores de hospedagem,
        banco de dados, autenticação e armazenamento. O uso desses serviços
        pode estar sujeito às políticas próprias de cada plataforma.
      </p>
    ),
  },
  {
    title: "7. Direitos do usuário",
    content: (
      <p>
        O usuário pode solicitar acesso, correção, atualização ou exclusão dos
        seus dados pessoais, conforme a legislação aplicável.
      </p>
    ),
  },
  {
    title: "8. Exclusão de dados",
    content: (
      <p>
        O usuário pode solicitar a exclusão dos seus dados acessando a página{" "}
        <a
          href="/exclusao-de-dados"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          /exclusao-de-dados
        </a>{" "}
        ou entrando em contato pelo e-mail de suporte.
      </p>
    ),
  },
  {
    title: "9. Alterações nesta política",
    content: (
      <p>
        Esta política pode ser atualizada periodicamente, e a versão mais
        recente estará sempre disponível nesta página.
      </p>
    ),
  },
  {
    title: "10. Contato",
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

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      title="Política de Privacidade"
      description="Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos as informações dos usuários ao utilizar nosso site, sistema ou aplicativo."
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
