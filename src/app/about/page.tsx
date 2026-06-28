import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, engineering leader and full-stack developer.`,
};

export default function AboutPage() {
  return (
    <article>
      <h1
        className="reveal font-display text-3xl font-bold"
        style={{ "--reveal-delay": "0ms" } as CSSProperties}
      >
        About
      </h1>
      <div
        className="reveal mt-6 max-w-prose space-y-4 leading-relaxed"
        style={{ "--reveal-delay": "90ms" } as CSSProperties}
      >
        <p>
          I&apos;m Nick Summers: an engineering leader and full-stack developer.
          I graduated from Michigan State University in 2017 with a dual major
          in Computer Science and Media &amp; Information, and using the
          experience and knowledge I gained during my time there, I&apos;ve been
          lucky enough to have built a career working on products that
          (hopefully) make a difference.
        </p>
        <p>
          I believe the best engineering leaders stay close to the work and
          people they lead. I still write and review code across our suite,
          still uplift and mentor and unblocking those around me, and still hold
          the same goal I had since starting out so many years ago: clean, fast,
          human-benefiting code. Software that makes people&apos;s lives better
          is the most direct way I&apos;ve found to make the world a better
          place, one line at a time.
        </p>
        <p>
          I&apos;m looking for engineering management and director roles, and
          I&apos;m open to senior hands-on positions on teams doing work that
          matters. If you have a project in mind that you think I&apos;d be a
          good fit for, feel free to reach out!
        </p>
      </div>
      <h2
        className="reveal mt-10 font-display text-xl font-semibold"
        style={{ "--reveal-delay": "180ms" } as CSSProperties}
      >
        Get in touch
      </h2>
      <p
        className="reveal mt-3 max-w-prose"
        style={{ "--reveal-delay": "270ms" } as CSSProperties}
      >
        The fastest way to reach me is email:{" "}
        <a href={`mailto:${site.email}`} className="neon-link">
          {site.email}
        </a>
      </p>
    </article>
  );
}
