import Link from "next/link";
import type { ReactNode } from "react";

type LegalPageLayoutProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function LegalPageLayout({
  title,
  description,
  children,
}: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen bg-muted-foreground/5 px-4 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          Voltar para o início
        </Link>

        <article className="mt-8 rounded-lg border bg-background px-5 py-8 shadow-sm sm:px-8 sm:py-10">
          <header className="mb-8 border-b pb-6">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {title}
            </h1>
            {description ? (
              <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
                {description}
              </p>
            ) : null}
          </header>

          <div className="space-y-8 text-base leading-7 text-muted-foreground">
            {children}
          </div>
        </article>
      </div>
    </main>
  );
}
