import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card
      variant={project.featured ? "featured" : "default"}
      padding="lg"
      className={
        project.featured
          ? "md:col-span-2 md:scale-[1.02]"
          : "opacity-90 hover:opacity-100 hover:-translate-y-1"
      }
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h3 className="font-heading text-xl font-semibold tracking-tight md:text-2xl">
              {project.title}
            </h3>
            {project.featured && <Badge variant="gold">Featured</Badge>}
          </div>
          <p className="mt-1 font-mono text-xs uppercase tracking-widest text-muted">
            {project.role} · {project.year}
          </p>
        </div>

        <div className="flex items-center gap-3">
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} source code on GitHub`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Github size={18} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} live`}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowUpRight size={18} />
            </a>
          )}
        </div>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
        {project.description}
      </p>

      {project.metric && (
        <p className="mt-4 font-mono text-sm text-primary">
          {project.metric.label}: <span className="text-tertiary">{project.metric.value}</span>
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <Badge key={tech} size="sm">
            {tech}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
