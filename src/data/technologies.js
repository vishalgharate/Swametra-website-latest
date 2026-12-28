import { SiReact, SiJavascript, SiTailwindcss, SiNodedotjs, SiExpress, SiFlutter, SiMongodb, SiMysql, SiPostgresql, SiGit, SiGithub } from "react-icons/si";
import { FaHtml5, FaCss3Alt } from "react-icons/fa6";
import { VscVscode } from "react-icons/vsc";

// Sirf confirmed: true wali technology website par dikhti hai.
export const technologyGroups = [
  {
    title: "Frontend",
    items: [
      { name: "React.js", icon: SiReact, color: "#61dafb", confirmed: true },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e", confirmed: true },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38bdf8", confirmed: true },
      { name: "HTML5", icon: FaHtml5, color: "#e34f26", confirmed: false },
      { name: "CSS3", icon: FaCss3Alt, color: "#2d8ceb", confirmed: false },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#6cc24a", confirmed: true },
      { name: "Express.js", icon: SiExpress, color: "#ffffff", confirmed: true },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#7aa7d9", confirmed: true },
      { name: "MongoDB", icon: SiMongodb, color: "#47a248", confirmed: false },
      { name: "MySQL", icon: SiMysql, color: "#5d9ec7", confirmed: false },
    ],
  },
  {
    title: "Mobile Development",
    items: [
      { name: "Flutter", icon: SiFlutter, color: "#54c5f8", confirmed: false },
      { name: "React Native", icon: SiReact, color: "#61dafb", confirmed: false },
    ],
  },
  {
    title: "Development Tools",
    items: [
      { name: "Git", icon: SiGit, color: "#f05032", confirmed: false },
      { name: "GitHub", icon: SiGithub, color: "#ffffff", confirmed: false },
      { name: "VS Code", icon: VscVscode, color: "#3ea6ff", confirmed: false },
    ],
  },
];