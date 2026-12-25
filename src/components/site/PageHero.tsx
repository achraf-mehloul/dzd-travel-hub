import type { ReactNode } from "react";

export const field = "block rounded-xl border border-border bg-background/40 px-4 py-2.5";
export const control = "mt-0.5 w-full bg-transparent text-sm outline-hidden [&>option]:bg-card";
export const chip = (on: boolean) =>
  `rounded-full px-4 py-2 text-sm transition-colors ${
    on ? "bg-primary font-bold text-primary-foreground" : "bg-secondary text-foreground/80 hover:text-foreground"
  }`;

export function PageHero(props: { image: string; alt: string; eyebrow: string; title: ReactNode; text: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={props.image} alt={props.alt} fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/60 via-background/30 to-background" />
      <div className="mx-auto max-w-7xl px-5 pt-32 pb-10 lg:px-8 lg:pt-40">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-primary">
          <span className="h-px w-10 bg-primary" /> {props.eyebrow}
        </p>
        <h1 className="mt-5 font-display text-5xl leading-[1.05] font-medium sm:text-6xl">{props.title}</h1>
        <p className="mt-5 max-w-md text-lg text-foreground/85">{props.text}</p>
        {props.children}
      </div>
    </section>
  );
}

export function head(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

/** Keeps only non-empty string search params among the given keys. */
export function pickSearch<K extends string>(search: Record<string, unknown>, keys: readonly K[]): Partial<Record<K, string>> {
  const out: Partial<Record<K, string>> = {};
  for (const key of keys) {
    const v = search[key];
    if (typeof v === "string" && v) out[key] = v;
  }
  return out;
}
