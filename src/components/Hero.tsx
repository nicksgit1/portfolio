import type { CSSProperties } from "react";
import Image from "next/image";
import { site } from "@/content/site";
import avatar from "@/assets/avatar2.jpg";

/*
 * Several interior letters of the wordmark flicker like a faulty neon tube
 * as the sign powers on. Each key is an index into site.name (tuned to the
 * current name — re-pick if it changes); each value is that letter's
 * --flicker-delay, staggering when its tube catches. Only these letters
 * get their own <span>: the wrapper breaks the cursive glyph joins, so we
 * keep it to as few letters as the effect needs.
 */
const FLICKER_LETTERS: Record<number, string> = {
  1: "0.2s",
  6: "0.4s",
  11: "0.65s",
  12: "0.65s",
};

/**
 * Home-page hero: an open centered layout (see hero.css) — the
 * portrait blended into the night sky, the name as a neon-script h1,
 * and the tagline running the content width.
 */
export function Hero() {
  // The tagline names the employer once; link that word out to the company.
  const [beforeCompany, afterCompany] = site.tagline.split(site.company);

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
          {Array.from(site.name).map((char, i) =>
            FLICKER_LETTERS[i] ? (
              <span
                key={i}
                className="wordmark-flicker"
                style={
                  { "--flicker-delay": FLICKER_LETTERS[i] } as CSSProperties
                }
              >
                {char}
              </span>
            ) : (
              char
            ),
          )}
        </h1>
        <p
          className="reveal text-base text-muted"
          style={{ "--reveal-delay": "180ms" } as CSSProperties}
        >
          {beforeCompany}
          <a
            href={site.companyUrl}
            className="neon-link"
            target="_blank"
            rel="noreferrer"
          >
            {site.company}
          </a>
          {afterCompany}
        </p>
      </div>
    </section>
  );
}
