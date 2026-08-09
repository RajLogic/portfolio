"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/content/site";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="mx-auto max-w-7xl px-6">
        <div className="glass border-b border-white/5 bg-grid-pattern rounded-b-2xl px-4 sm:px-6">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#top"
              className="font-heading text-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md"
            >
              <span className="fire-gradient-text">RSP</span>
            </a>

            <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-muted">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors duration-200 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="hidden md:flex items-center gap-4">
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-muted">
                <span className="relative flex h-2 w-2">
                  <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {site.availability}
              </span>
              <Button href="#contact" size="sm">
                Get in touch
              </Button>
            </div>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="md:hidden flex h-11 w-11 items-center justify-center rounded-lg text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

          {open && (
            <div className="md:hidden pb-6 pt-2">
              <ul className="flex flex-col gap-1 font-mono text-sm uppercase tracking-widest text-muted">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-3 py-3 min-h-[44px] transition-colors duration-200 hover:bg-white/5 hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 px-3">
                <Button href="#contact" size="sm" className="w-full" onClick={() => setOpen(false)}>
                  Get in touch
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
