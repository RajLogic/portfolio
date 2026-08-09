import { Github, Linkedin, Mail } from "lucide-react";
import type { SocialLink, StatChip } from "@/lib/types";

export const site = {
  name: "Rajvansh Singh Padda",
  role: "Full Stack Developer | Cloud Enthusiast",
  tagline: "Build it, Break it, Fix it, Repeat.",
  location: "Melbourne, Australia",
  availability: "Available internships | Open to collaborations",
  email: "rajvansh.padda@gmail.com",
};

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/RajLogic", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/rajvansh-singh-padda", icon: Linkedin },
  { label: "Email", href: "mailto:rajvansh.padda@gmail.com", icon: Mail },
];

export const statChips: StatChip[] = [
  { label: "Years of experience", value: "1" },
  { label: "Expected graduation", value: "2026" },
];
