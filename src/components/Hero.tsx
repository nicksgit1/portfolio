import type { CSSProperties } from "react";
import Image from "next/image";
import { site } from "@/content/site";
import avatar from "@/assets/avatar2.jpg";

/**
 * Home-page hero: an open centered layout (see hero.css) — the
 * portrait blended into the night sky, the name as a neon-script h1,
 * and the tagline running the content width.
 */
export function Hero() {
  return (
    <section aria-labelledby="intro-heading">
      <div className="hero-card">
        <div
          className="hero-avatar reveal"
          style={{ "--reveal-delay": "0ms" } as CSSProperties}
        >
          <Image
            src={avatar}
            alt={`Cartoon portrait of ${site.name}`}
            width={400}
            height={400}
            priority
          />
        </div>
        <h1
          id="intro-heading"
          className="neon-script reveal text-5xl leading-tight sm:text-6xl"
          style={{ "--reveal-delay": "90ms" } as CSSProperties}
        >
          {site.name}
        </h1>
        <p
          className="reveal text-base text-muted"
          style={{ "--reveal-delay": "180ms" } as CSSProperties}
        >
          {site.tagline}
        </p>
      </div>
    </section>
  );
}
