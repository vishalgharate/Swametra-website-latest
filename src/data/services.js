

import { Globe, Smartphone, CodeXml, Cloud } from "lucide-react";

export const services = [
  {
    id: "web",
    title: "Web Development",
    icon: Globe,
    description: "Modern, responsive and high-performance websites designed to create engaging digital experiences.",
    overview: "We build business websites and web applications that load fast, work on every screen and are easy to maintain.",
    features: ["Responsive layouts", "Performance optimisation", "SEO-friendly structure", "Easy content updates"],
    useCases: ["Company websites", "E-commerce stores", "Customer portals", "Landing pages"],
    tech: ["React", "Vite", "Tailwind CSS", "Node.js"],
  },
  {
    id: "mobile",
    title: "Mobile App Development",
    icon: Smartphone,
    description: "User-friendly mobile applications designed to deliver seamless experiences across Android and iOS platforms.",
    overview: "We design and develop mobile apps with simple navigation and a consistent experience on Android and iOS.",
    features: ["Cross-platform builds", "Push notifications", "Offline support", "Secure sign-in"],
    useCases: ["Booking apps", "Delivery and ordering", "Field staff tools", "Member apps"],
    tech: ["Flutter", "React Native", "Firebase", "REST APIs"],
  },
  {
    id: "software",
    title: "Custom Software Development",
    icon: CodeXml,
    description: "Customized software solutions designed to simplify business operations and meet specific business requirements.",
    overview: "Software planned around your workflow, replacing manual work and disconnected spreadsheets.",
    features: ["Requirement-based design", "Role-based access", "Reports and dashboards", "Third-party integrations"],
    useCases: ["Inventory management", "Billing systems", "Internal admin panels", "Workflow automation"],
    tech: ["JavaScript", "Node.js", "PostgreSQL", "Git"],
  },
  {
    id: "erp",
    title: "ERP / SaaS Development",
    icon: Cloud,
    description: "Scalable digital business solutions that help organizations manage workflows and improve operational efficiency.",
    overview: "Modular ERP and subscription-based SaaS platforms that bring your departments and data together.",
    features: ["Modular architecture", "Multi-user roles", "Subscription management", "Cloud deployment"],
    useCases: ["Manufacturing ERP", "Construction ERP", "HR and payroll", "Multi-tenant SaaS"],
    tech: ["React", "Node.js", "MongoDB", "AWS"],
  },
];