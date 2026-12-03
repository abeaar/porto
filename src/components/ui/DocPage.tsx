import Link from "next/link";
import type { ReactNode } from "react";

interface DocPageProps {
  eyebrow: string;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}

interface DocSectionProps {
  title: string;
  children: ReactNode;
}

/** A plain text page, such as an app's privacy policy or support page. */
export default function DocPage({
  eyebrow,
  title,
  intro,
  children,
}: DocPageProps) {
  return (
    <main className="bg-background text-foreground">
      <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:py-24">
        <div className="flex items-center justify-between gap-6 border-b border-current pb-4 text-xs uppercase tracking-widest">
          <Link href="/">&larr; Home</Link>
          <span>{eyebrow}</span>
        </div>
        <h1 className="mt-12 font-display text-5xl leading-none tracking-tight sm:text-6xl">
          {title}
        </h1>
        <div className="mt-8 text-base leading-relaxed">{intro}</div>
        {children}
      </div>
    </main>
  );
}

export function DocSection({ title, children }: DocSectionProps) {
  return (
    <section className="mt-12 border-t border-current pt-6">
      <h2 className="font-display text-2xl leading-tight">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed [&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}
