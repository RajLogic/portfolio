import { Layers, Server, ShieldCheck, Wrench } from "lucide-react";
import type { SkillCategory } from "@/lib/types";

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    icon: Layers,
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    name: "Backend",
    icon: Server,
    skills: ["Node.js", "Rust", "Go", "PostgreSQL"],
  },
  {
    name: "Infra & Security",
    icon: ShieldCheck,
    skills: ["AWS", "Docker", "Terraform", "HSM signing", "Zero-trust networking"],
  },
  {
    name: "Tooling",
    icon: Wrench,
    skills: ["GitHub Actions"],
  },
  {
    name: "Certification & Learning",
    icon: Wrench,
    skills: ["Enterprise Design Thinking Practitioner", "Project Management Fundamentals", "GitHub Foundations Part 1 of 2"],
  }
];
