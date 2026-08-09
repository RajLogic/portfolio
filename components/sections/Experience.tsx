import { Reveal } from "@/components/ui/Reveal";
import { experience } from "@/lib/content/experience";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Experience</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:text-4xl">
            A chain of roles, each block building on the last.
          </h2>
        </Reveal>

        <ol className="relative mt-14 space-y-10 border-l border-border pl-8 md:pl-10">
          {experience.map((entry, i) => (
            <Reveal key={entry.id} delay={i * 0.05}>
              <li className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[41px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-primary bg-background shadow-glow-sm md:-left-[49px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-heading text-lg font-semibold tracking-tight md:text-xl">
                    {entry.role} <span className="text-muted font-normal">· {entry.organization}</span>
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-widest text-primary">
                    {entry.start} — {entry.end}
                  </span>
                </div>

                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
                  {entry.summary}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {entry.highlights.map((point) => (
                    <li key={point} className="flex gap-2 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-secondary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
