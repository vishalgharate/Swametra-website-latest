const techStack = ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL"];

export const projects = [
  {
    id: "construction-erp",
    title: "Siteflow ERP",
    shortName: "Siteflow",
    subtitle: "Construction Site Management & Accounting",
    scene: "construction",
    banner: "", // apni photo ho to: "/images/projects/siteflow.jpg"
    category: "ERP / SaaS",
    filter: "erp-saas",
    description: "An integrated ERP for construction businesses, from master data management to accounting and financial operations.",
    overview: "Siteflow ERP is a construction management ERP designed to handle end-to-end construction business operations on one integrated platform.",
    objectives: ["Manage major construction activities in one system", "Streamline the workflow from master data to accounting", "Make BBS, steel records and reports easier to manage"],
    modules: [
      { name: "Master Data Management", summary: "The base data used across the system.", features: ["Item Register", "Categories"] },
      { name: "BBS & Steel Management", summary: "Records, review and calculations for bar bending schedules.", features: ["All BBS Records", "Add, View and Edit BBS", "Review & Approval", "Reinforcement Details", "Automatic Calculations", "Approval History"] },
      { name: "Abstract & Reports", summary: "Summaries and exports for steel data.", features: ["Diameter-wise Abstract", "Element-wise Summary", "Level-wise Summary", "Detailed Records", "Excel / PDF / Print Export"] },
      { name: "Accounting & Finance", summary: "Accounting and financial operations.", features: ["Voucher Entry", "Opening Balance", "Bank", "Ledger", "Cash Book"] },
    ],
    tech: techStack,
    screenshots: [], // Example: ["/images/projects/builderp-1.png"]
  },
  {
    id: "windmill-parts-erp",
    title: "WindCore ERP",
    shortName: "WindCore",
    subtitle: "Windmill Parts Sales & Order Management",
    scene: "wind",
    banner: "", // apni photo ho to: "/images/projects/windcore.jpg"
    category: "ERP / Business Management",
    filter: "business",
    description: "A business management ERP for a windmill parts selling business, covering parts, transactions and sales.",
    overview: "WindCore ERP is a comprehensive solution that handles end-to-end operations for a business that sells windmill parts.",
    purpose: "To streamline the overall workflow, from managing parts and business transactions to sales and other essential operations.",
    modules: [
      { name: "Parts Management", summary: "Managing the windmill parts handled by the business.", features: [] },
      { name: "Business Transactions", summary: "Handling day-to-day business transactions.", features: [] },
      { name: "Sales Management", summary: "Managing the sales of windmill parts.", features: [] },
    ],
    tech: techStack,
    screenshots: [],
  },
];

export const getProjectById = (id) => projects.find((project) => project.id === id);