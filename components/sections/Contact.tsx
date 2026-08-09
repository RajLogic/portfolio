import { Mail } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { site, socialLinks } from "@/lib/content/site";

export function Contact() {
  return (
    <section id="contact" className="relative py-24">
      <div className="absolute -bottom-20 left-1/2 h-[500px] w-[800px] -translate-x-1/2 bg-radial-glow" />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Contact</p>
          <h2 className="mt-3 font-heading text-2xl font-semibold tracking-tight md:text-4xl">
            Have something worth building?
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted md:text-base">
            I am always open to new opportunities and collaborations. Whether you have a project in mind, need assistance with your infrastructure, or just want to chat about technology, feel free to reach out. Let&apos;s build something amazing together!
          </p>

          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-flex items-center gap-2 font-mono text-sm text-primary transition-colors duration-200 hover:text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <Mail size={16} />
            {site.email}
          </a>

          <div className="mt-8 flex items-center gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted transition-all duration-200 hover:border-primary hover:text-primary hover:shadow-glow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface/60 p-6 backdrop-blur-sm md:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
