"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Scissors } from "lucide-react";
import { useRef, useState } from "react";

type Project = {
  title: string;
  company: string;
  description: string;
  image: string;
  href: string;
  accent: string;
  tags: string[];
  benefits: string[];
};

export function ProjectsCarousel({ projects }: { projects: Project[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;

    const normalizedIndex = (index + projects.length) % projects.length;
    const card = track.children.item(normalizedIndex) as HTMLElement | null;
    if (card) {
      const left =
        card.getBoundingClientRect().left -
        track.getBoundingClientRect().left +
        track.scrollLeft;
      track.scrollTo({
        left,
        behavior: "smooth",
      });
    }
    setActiveIndex(normalizedIndex);
  }

  function handleScroll() {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    const trackLeft = track.getBoundingClientRect().left;
    const closest = cards.reduce(
      (result, card, index) => {
        const distance = Math.abs(card.getBoundingClientRect().left - trackLeft);
        return distance < result.distance ? { index, distance } : result;
      },
      { index: 0, distance: Number.POSITIVE_INFINITY },
    );

    setActiveIndex(closest.index);
  }

  return (
    <div className="projects-carousel mt-14">
      <div className="projects-carousel-stage">
      <div className="projects-carousel-controls">
        <button
          type="button"
          onClick={() => goTo(activeIndex - 1)}
          className="carousel-arrow carousel-arrow-prev"
          aria-label="Projeto anterior"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => goTo(activeIndex + 1)}
          className="carousel-arrow carousel-arrow-next"
          aria-label="Próximo projeto"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>

      <div ref={trackRef} onScroll={handleScroll} className="projects-carousel-track">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.href}
            target={project.href.startsWith("/") ? undefined : "_blank"}
            rel={project.href.startsWith("/") ? undefined : "noreferrer"}
            className={`project-card project-${project.accent} group block`}
          >
            <div className="project-visual">
              <div className="project-browser">
                <div className="console-bar">
                  <span className="bg-white/20" />
                  <span className="bg-white/12" />
                  <span className="bg-white/8" />
                </div>
                <div className="relative aspect-[16/9] overflow-hidden">
                  {project.image ? <Image
                    src={project.image}
                    alt={`Prévia do projeto ${project.title}`}
                    fill
                    sizes="(min-width: 768px) 46vw, 86vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.035]"
                  /> : <div className="absolute inset-0 grid place-content-center gap-2 bg-[#213b2e] text-center text-white"><Scissors className="mx-auto size-12"/><strong className="text-3xl">{project.title}</strong><span className="text-sm text-green-100">Agenda · Equipe · Financeiro</span></div>}
                </div>
              </div>
              <span className="project-open">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
            <div className="project-content p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="project-kicker text-xs font-bold uppercase tracking-[0.16em] text-white/36">
                    {project.company}
                  </p>
                  <h3 className="mt-2 text-2xl font-black tracking-[-0.04em]">{project.title}</h3>
                </div>
                <ArrowUpRight className="size-6 text-white/25 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-violet-700" />
              </div>
              <p className="card-description mt-4 max-w-xl leading-7 text-white/48">{project.description}</p>
              <div className="mt-5 grid gap-2.5">
                {project.benefits.map((benefit) => (
                  <span key={benefit} className="project-benefit">
                    <CheckCircle2 className="size-4 shrink-0" />
                    {benefit}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>
            </div>
          </a>
        ))}
      </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2" aria-label="Navegação dos projetos">
        {projects.map((project, index) => (
          <button
            key={project.title}
            type="button"
            onClick={() => goTo(index)}
            className={`carousel-dot ${activeIndex === index ? "is-active" : ""}`}
            aria-label={`Ver projeto ${project.title}`}
            aria-current={activeIndex === index ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
