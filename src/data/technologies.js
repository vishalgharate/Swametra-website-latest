import {
  SiReact, SiJavascript, SiHtml5, SiCss, SiTailwindcss, SiNodedotjs, SiExpress, SiPython,
  SiPostgresql, SiMongodb, SiMysql, SiAndroid, SiGit, SiGithub, SiDocker,
} from "react-icons/si";
import { FaAws, FaCloud, FaJava } from "react-icons/fa6";

const tech = (name, icon, color) => ({ name, icon, color });

export const technologyGroups = [
  {
    title: "Frontend",
    items: [
      tech("React.js", SiReact, "#61dafb"),
      tech("JavaScript", SiJavascript, "#f7df1e"),
      tech("HTML", SiHtml5, "#e34f26"),
      tech("CSS", SiCss, "#2d8ceb"),
      tech("Tailwind CSS", SiTailwindcss, "#38bdf8"),
    ],
  },
  {
    title: "Backend",
    items: [
      tech("Node.js", SiNodedotjs, "#6cc24a"),
      tech("Express.js", SiExpress, "#ffffff"),
      tech("Java", FaJava, "#f89820"),
      tech("Python", SiPython, "#ffd343"),
    ],
  },
  {
    title: "Database",
    items: [
      tech("PostgreSQL", SiPostgresql, "#7aa7d9"),
      tech("MongoDB", SiMongodb, "#47a248"),
      tech("MySQL", SiMysql, "#5d9ec7"),
    ],
  },
  {
    title: "Cloud & Hosting",
    items: [tech("AWS", FaAws, "#ff9900"), tech("Cloud Computing", FaCloud, "#7cc4ff")],
  },
  {
    title: "Mobile Development",
    items: [tech("React Native", SiReact, "#61dafb"), tech("Android", SiAndroid, "#3ddc84")],
  },
  {
    title: "Tools & DevOps",
    items: [tech("Git", SiGit, "#f05032"), tech("GitHub", SiGithub, "#ffffff"), tech("Docker", SiDocker, "#2496ed")],
  },
];