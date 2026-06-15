import type { CSSProperties } from "react";
import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1
        className="reveal font-display text-3xl font-bold"
        style={{ "--reveal-delay": "0ms" } as CSSProperties}
      >
        Page not found
      </h1>
      <p
        className="reveal mt-4 max-w-prose text-muted"
        style={{ "--reveal-delay": "90ms" } as CSSProperties}
      >
        That page doesn&apos;t exist (or moved).
      </p>
      <p
        className="reveal mt-6"
        style={{ "--reveal-delay": "180ms" } as CSSProperties}
      >
        <Link href="/" className="neon-link">
          Back to home
        </Link>
      </p>
    </div>
  );
}
