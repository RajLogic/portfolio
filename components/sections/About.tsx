import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/lib/content/site";

const quickFacts = [
  { label: "Based in", value: "Melbourne, Australia" },
  { label: "Focus", value: "Cloud Systems | Infrastructure" },
  { label: "Currently", value: "Student | RMIT" },
  { label: "Open to", value: "Internships" },
];

export function About() {
  return (
    <section id="about" className="relative bg-surface/40 py-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">About</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:text-4xl">
            Build it, Break it, Fix it, Repeat.
          </h2>
          <div className="mt-6 space-y-4 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
            <p>
              I am a student at RMIT University, studying a Bachelor of Information Technology. I have a passion for building reliable and scalable systems, and I enjoy exploring the intricacies of distributed computing and cloud infrastructure.
            </p>
            <p>
              My interests lie in the intersection of software engineering and systems architecture, where I can leverage my skills to design and implement robust solutions that meet the demands of modern applications.
            </p>
            <p>
              Outside of my studies, I enjoy tinkering and building new projects such as my own homelab, where i experiment with different technologies and architectures. 
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-sm">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">Quick facts</p>
            <dl className="mt-5 space-y-4">
              {quickFacts.map((fact) => (
                <div key={fact.label} className="flex items-start justify-between gap-4 border-b border-border/60 pb-4 last:border-0 last:pb-0">
                  <dt className="font-mono text-xs uppercase tracking-wider text-muted">{fact.label}</dt>
                  <dd className="text-right font-body text-sm text-foreground">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
