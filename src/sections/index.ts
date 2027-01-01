import About from "./About";
import Education from "./Education";
import Research from "./Research";
import Publications from "./Publications";
import Experience from "./Experience";
import Leadership from "./Leadership";
import Projects from "./Projects";
import CourseProjects from "./CourseProjects";
import Skills from "./Skills";
import Contact from "./Contact";

// Sections without a label stay under the preceding navigation link.
export const sections = [
  { id: "about", label: "About", title: "About", Content: About },
  { id: "education", title: "Education", Content: Education },
  {
    id: "research",
    label: "Research",
    title: "Research Experience",
    Content: Research,
  },
  {
    id: "publications",
    label: "Publications",
    title: "Publications & Presentations",
    Content: Publications,
  },
  {
    id: "experience",
    label: "Experience",
    title: "Industry Experience",
    Content: Experience,
  },
  { id: "leadership", title: "Campus Leadership", Content: Leadership },
  {
    id: "projects",
    label: "Projects",
    title: "Selected Projects",
    Content: Projects,
  },
  {
    id: "coursework",
    title: "Course Projects",
    Content: CourseProjects,
  },
  { id: "skills", title: "Skills & Training", Content: Skills },
  { id: "contact", label: "Contact", title: "Contact", Content: Contact },
] as const;

export const navigation = sections.filter((section) => "label" in section);
export type NavId = (typeof navigation)[number]["id"];
