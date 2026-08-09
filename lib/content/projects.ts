import type { Project } from "@/lib/types";

export const projects: Project[] = [
  {
    slug: "canvas-assessment-server",
    title: "Canvas Assessment Server",
    role: "Solo Builder",
    description:
      "A application that allows students to effectivly visualize upcoming assignments and view thier results though a single frendly interface. Its built using HTML, CSS, and JavaScript, and is designed to be easy to use and accessible to all students. The application is hosted on Vercel and availbale for RMIT and Swinburne students to use.",
    stack: ["HTML", "CSS", "JavaScript", "Vercel"],
    year: "2026",
    featured: true,
    liveUrl: "https://finalreckoning.vercel.app/",
    repoUrl: "https://github.com/RajLogic/Canvas-Assessment-Server",
  },
  {
    slug: "MockSprint-Team36",
    title: "MockSprint-Team36",
    role: "UX Designer",
    description:
      "A Webapplication that allows users to view the team members and their respective roles in the project. The application is built using Figma, HTML, CSS, and JavaScript, and is designed to be easy to use and accessible to all users. The application is hosted on Vercel and is available for users to view.",
    stack: ["Figma", "HTML", "CSS", "JavaScript"],
    year: "2026",
    repoUrl: "https://github.com/RajLogic/MockSprint-Team36",
  },
  {
    slug: "notes-app",
    title: "Notes App",
    role: "Solo Builder",
    description:
      "An application hosted on vercel that allows users to create, edit, and delete notes. This was built to learn the basics of HTML,CSS, JS and Database management. ",
    stack: ["HTML", "CSS", "JavaScript", "Vercel", "NeonDB"],
    year: "2025",
    liveUrl: "https://rajlogic-notes.vercel.app/",
  },

  
];
