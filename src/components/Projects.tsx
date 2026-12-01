"use client";

import { ArrowUpRight } from "lucide-react";
import { useT } from "@/i18n/useT";
import { Reveal } from "./ui/Reveal";
import { Section } from "./ui/Section";

export function Projects() {
  const { t, r } = useT();
  return (
    <Section id="projects" n="06" title={t.sections.projects}>
      <Reveal>
        {r.projects.map((p, i) => (
          <a
            key={p.url}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`group grid gap-2 py-6 md:grid-cols-[9rem_1fr] md:gap-8 ${i > 0 ? "border-t border-border" : ""}`}
          >
            <p className="font-mono text-xs text-muted md:pt-1">{p.stack}</p>
            <div>
              <h3 className="flex items-center gap-1 font-serif text-xl leading-tight transition group-hover:text-accent">
                {p.name}
                <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed">{p.desc}</p>
              <p className="mt-1 font-mono text-xs text-muted underline underline-offset-4">{p.url.replace("https://", "")}</p>
            </div>
          </a>
        ))}
      </Reveal>
    </Section>
  );
}
