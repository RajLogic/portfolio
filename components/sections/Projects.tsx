import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/content/projects";

export function Projects() {
  return (
    <section id="projects" className="relative bg-surface/40 py-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Projects</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:text-4xl">
            Projects Ive been working on
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal
              key={project.slug}
              delay={i * 0.05}
              className={project.featured ? "md:col-span-2" : undefined}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
