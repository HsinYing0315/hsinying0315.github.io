import About from "./About";
import Experience from "./Experience";
import Publications from "./Publications";
import Projects from "./Projects";
import Leadership from "./Leadership";
import Education from "./Education";
import Skills from "./Skills";
import Contact from "./Contact";

export const sections = [
  { id: "about", label: "About", title: "About", Content: About },
  {
    id: "experience",
    label: "Work",
    title: "Work Experience",
    Content: Experience,
  },
  {
    id: "publications",
    label: "Publications",
    title: "Publications",
    Content: Publications,
  },
  {
    id: "projects",
    label: "Projects",
    title: "What I’ve Built",
    Content: Projects,
  },
  {
    id: "leadership",
    label: "Leadership",
    title: "Leadership & Mentoring",
    Content: Leadership,
  },
  {
    id: "education",
    label: "Education",
    title: "Education",
    Content: Education,
  },
  {
    id: "skills",
    label: "Skills",
    title: "Skills & credentials",
    Content: Skills,
  },
  { id: "contact", label: "Contact", title: "Contact", Content: Contact },
] as const;

export type SectionId = (typeof sections)[number]["id"];
