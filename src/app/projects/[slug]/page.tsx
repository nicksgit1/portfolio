import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StackList } from "@/components/StackList";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const linkEntries: [label: string, href: string | undefined][] = [
    ["Live site", project.links.live],
    ["Source code", project.links.repo],
    ["API source", project.links.api],
    ["App Store", project.links.ios],
    ["Google Play", project.links.android],
  ];
  const visibleLinks = linkEntries.filter((entry): entry is [string, string] =>
    Boolean(entry[1]),
  );

  const sections = [
    { heading: "Problem", body: project.caseStudy.problem },
    { heading: "Approach", body: project.caseStudy.approach },
    { heading: "Result", body: project.caseStudy.result },
  ];

  return (
    <article>
      <h1
        className="reveal font-display text-3xl font-bold"
        style={{ "--reveal-delay": "0ms" } as CSSProperties}
      >
        {project.title}
      </h1>
      <p
        className="reveal mt-4 max-w-prose text-lg text-muted"
        style={{ "--reveal-delay": "90ms" } as CSSProperties}
      >
        {project.summary}
      </p>

      <div
        className="reveal mt-6"
        style={{ "--reveal-delay": "180ms" } as CSSProperties}
      >
        <StackList stack={project.stack} />
      </div>

      {visibleLinks.length > 0 && (
        <p
          className="reveal mt-4 flex flex-wrap gap-6"
          style={{ "--reveal-delay": "270ms" } as CSSProperties}
        >
          {visibleLinks.map(([label, href]) => (
            <a key={label} href={href} className="neon-link">
              {label}
            </a>
          ))}
        </p>
      )}

      <div className="mt-10 space-y-8">
        {sections.map(({ heading, body }, i) => (
          <section
            key={heading}
            aria-labelledby={`${heading.toLowerCase()}-h`}
            className="reveal"
            style={{ "--reveal-delay": `${360 + i * 90}ms` } as CSSProperties}
          >
            <h2
              id={`${heading.toLowerCase()}-h`}
              className="font-display text-xl font-semibold"
            >
              {heading}
            </h2>
            <p className="mt-3 max-w-prose leading-relaxed">{body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
