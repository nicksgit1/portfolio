import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ProjectFilter } from "@/components/ProjectFilter";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Case studies of selected projects.",
};

export default function ProjectsPage() {
  return (
    <div>
      <h1
        className="reveal font-display text-3xl font-bold"
        style={{ "--reveal-delay": "0ms" } as CSSProperties}
      >
        Projects
      </h1>
      <p
        className="reveal mt-4 max-w-prose text-muted"
        style={{ "--reveal-delay": "90ms" } as CSSProperties}
      >
        Each project is written up as a short case study: the problem, the
        approach, and what came of it.
      </p>
      {/* The filter bar + grid are interactive, so they live in a client
          component; this page stays a Server Component. Revealed as a single
          unit so toggling a filter never replays the entrance. */}
      <div
        className="reveal"
        style={{ "--reveal-delay": "180ms" } as CSSProperties}
      >
        <ProjectFilter projects={projects} />
      </div>
    </div>
  );
}
