// Structured content for the VORTIX Product & Delivery Plan.
// Kept separate from components so the plan can be updated without touching layout/UI code.

export const NAV_LINKS = [
  { label: "Overview", href: "#overview" },
  { label: "Architecture", href: "#architecture" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Build vs Integrate", href: "#build-vs-integrate" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "Integrations", href: "#integration-process" },
  { label: "Technology", href: "#technology" },
  { label: "Questions", href: "#questions" },
];

export const HERO = {
  label: "VORTIX · PRODUCT & DELIVERY PLAN",
  heading: "From restaurant operations to one connected intelligent platform.",
  subheading:
    "Build the VORTIX core where it creates differentiation. Integrate mature services where rebuilding them would add unnecessary time and complexity.",
  stats: [
    {
      label: "FIRST WORKING RELEASE",
      value: "2–3 months",
      description: "Operational core: Foodics integration, inventory, waste, food cost.",
    },
    {
      label: "PRODUCTION V1",
      value: "~8–9 months",
      description: "Full platform across operations, finance, HR, CRM and AI.",
    },
    {
      label: "STRATEGY",
      value: "Build core + integrate mature services",
      description: "Own the differentiators. Connect the rest through a secure integration layer.",
    },
  ],
  note: "Timeline is an initial engineering estimate and depends on third-party API access, integration requirements, testing and final scope.",
};

export const WHAT_VORTIX_IS = {
  heading: "One operating hub for the restaurant",
  body: "VORTIX connects restaurant operations through one shared platform. POS and KDS generate operational events. VORTIX processes those events across recipes, inventory, waste, food cost, procurement, finance, customer operations and AI.",
  spine: [
    { id: "pos", label: "Foodics POS", sublabel: "Orders & payments generated" },
    { id: "integration", label: "Integration Layer", sublabel: "Events normalized" },
    { id: "core", label: "VORTIX Core / Event Bus", sublabel: "Central nervous system" },
  ],
  branches: [
    { id: "recipe", label: "Recipe", sublabel: "Ingredient logic" },
    { id: "inventory", label: "Inventory", sublabel: "Stock depletion" },
    { id: "waste", label: "Waste", sublabel: "Loss capture" },
    { id: "foodcost", label: "Food Cost", sublabel: "True cost per dish" },
    { id: "procurement", label: "Procurement", sublabel: "Restock decisions" },
    { id: "finance", label: "Finance", sublabel: "Postings & VAT" },
    { id: "crm", label: "CRM / HR / Marketing", sublabel: "People & customers" },
    { id: "ai", label: "AI / Digital Twin", sublabel: "Forecasting & insight" },
  ],
  disclaimer:
    "Shown as branches, not a strict chain — the architecture is event-driven, so the Event Bus fans out to every downstream capability in parallel rather than passing through them in sequence.",
};

export const ARCHITECTURE = {
  heading: "Complete architecture",
  body: "External systems provide capabilities through APIs. VORTIX normalizes the incoming data and applies its own business logic.",
  core: {
    title: "VORTIX CORE",
    items: [
      "Multi-tenant",
      "Branch management",
      "Authentication",
      "RBAC",
      "Validation Engine",
      "Approval Workflow",
      "Audit Trail",
      "Event Bus",
      "Notification Service",
      "Integration Layer",
    ],
  },
  dataLayer: ["PostgreSQL", "Redis"],
  external: [
    "Foodics",
    "Accounting provider",
    "CRM provider",
    "HR/Payroll provider",
    "WhatsApp",
    "Delivery platforms",
    "OCR service",
    "Payments",
    "Reservations",
  ],
  owned: [
    "Recipe",
    "Inventory",
    "Waste",
    "Food Cost",
    "Procurement",
    "Loyalty",
    "AI",
    "Digital Twin",
  ],
};

export const CAPABILITY_GROUPS = [
  {
    id: "pos",
    name: "POS",
    approach: "integrate",
    items: ["Order taking", "Payments", "Shifts", "Modifiers", "Customers"],
  },
  {
    id: "kds",
    name: "KDS",
    approach: "integrate",
    items: ["Kitchen orders", "Stations", "Preparation status", "Waste capture"],
  },
  {
    id: "inventory",
    name: "Inventory",
    approach: "build",
    items: [
      "Item Master",
      "Recipes / BOM",
      "Stock Locations",
      "Stock Movements",
      "Stock Counts",
      "Par Levels",
      "Food Cost",
    ],
  },
  {
    id: "procurement",
    name: "Procurement",
    approach: "build",
    items: ["Suppliers", "LPO", "Approval", "GRN", "OCR", "Invoice Matching"],
  },
  {
    id: "finance",
    name: "Finance",
    approach: "integrate",
    items: ["Accounting", "AP / AR", "VAT", "P&L", "Bank Reconciliation", "Fixed Assets"],
  },
  {
    id: "hr",
    name: "HR",
    approach: "integrate",
    items: ["Employee Master", "Attendance", "Payroll", "WPS", "EOSB"],
  },
  {
    id: "admin",
    name: "Administration",
    approach: "build",
    items: ["Document Vault", "Expiry Management", "Contracts", "Utilities", "Approvals"],
  },
  {
    id: "crm",
    name: "CRM + Loyalty",
    approach: "mixed",
    items: ["Customer Profiles", "RFM", "Loyalty", "WhatsApp", "Reviews"],
  },
  {
    id: "marketing",
    name: "Marketing",
    approach: "build",
    items: ["Campaigns", "POS-attributed ROI", "Social Analytics", "Influencer Directory"],
  },
  {
    id: "ai",
    name: "AI",
    approach: "build",
    items: [
      "AI Procurement",
      "Forecasting",
      "Fraud Detection",
      "AI Business Consultant",
      "AI Operations Manager",
      "AI Finance Manager",
      "AI CRM Manager",
      "Digital Twin",
      "Business Intelligence",
    ],
  },
];

export const BUILD_VS_INTEGRATE = [
  {
    capability: "POS",
    approach: "integrate",
    approachLabel: "INTEGRATE",
    provider: "Foodics",
    why: "Already available and suitable as initial restaurant POS source",
  },
  {
    capability: "KDS",
    approach: "confirm",
    approachLabel: "INTEGRATE INITIALLY / CONFIRM",
    provider: "Foodics KDS",
    why: "Foodics already provides KDS; VORTIX-specific KDS may be considered if custom waste workflow requires it",
  },
  {
    capability: "Recipe / BOM",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Directly connected to Inventory and Food Cost",
  },
  {
    capability: "Inventory",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Core proprietary capability",
  },
  {
    capability: "Waste Management",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Core differentiation and restaurant gap",
  },
  {
    capability: "Food Cost",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Requires VORTIX recipe + inventory + waste logic",
  },
  {
    capability: "Procurement Workflow",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Core business workflow",
  },
  {
    capability: "OCR",
    approach: "integrate",
    approachLabel: "INTEGRATE",
    provider: "AWS Textract / Azure Document Intelligence / Google Document AI",
    why: "Avoid building OCR engine",
  },
  {
    capability: "Accounting / VAT",
    approach: "confirm",
    approachLabel: "INTEGRATE INITIALLY",
    provider: "Wafeq / Zoho Books",
    why: "Evaluate UAE fit and API coverage",
  },
  {
    capability: "CRM",
    approach: "confirm",
    approachLabel: "INTEGRATE INITIALLY",
    provider: "Zoho CRM",
    why: "Mature CRM APIs",
  },
  {
    capability: "Loyalty",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Restaurant-specific loyalty logic",
  },
  {
    capability: "WhatsApp",
    approach: "integrate",
    approachLabel: "INTEGRATE",
    provider: "WhatsApp Business Platform",
    why: "Use existing messaging infrastructure",
  },
  {
    capability: "HR / Payroll / WPS",
    approach: "confirm",
    approachLabel: "INTEGRATE INITIALLY",
    provider: "Bayzat or another UAE provider",
    why: "Avoid rebuilding UAE payroll infrastructure",
  },
  {
    capability: "Delivery",
    approach: "integrate",
    approachLabel: "INTEGRATE",
    provider: "Deliverect or equivalent",
    why: "Aggregate delivery channels",
  },
  {
    capability: "Payments",
    approach: "integrate",
    approachLabel: "INTEGRATE",
    provider: "UAE payment provider",
    why: "Do not build payment infrastructure",
  },
  {
    capability: "Reservations",
    approach: "confirm",
    approachLabel: "INTEGRATE INITIALLY",
    provider: "UAE/MENA reservation provider",
    why: "Evaluate API and business fit",
  },
  {
    capability: "Reviews",
    approach: "integrate",
    approachLabel: "INTEGRATE",
    provider: "Google",
    why: "Use existing review ecosystem",
  },
  {
    capability: "AI Forecasting",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX + LLM/AI services",
    why: "Uses trusted operational data",
  },
  {
    capability: "Fraud Detection",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Restaurant-specific patterns",
  },
  {
    capability: "Digital Twin",
    approach: "build",
    approachLabel: "BUILD",
    provider: "VORTIX",
    why: "Long-term product differentiation",
  },
];

export const BUILD_VS_INTEGRATE_DISCLAIMER =
  "Provider names are initial candidates. Final selection requires API verification, authentication requirements, pricing, commercial approval, data coverage, webhooks and production testing.";

export const TRANSACTION_FLOW = {
  heading: "How a real restaurant transaction flows",
  example: "Customer orders: 2 Chicken Burgers",
  steps: [
    {
      step: 1,
      title: "Foodics POS",
      description: "Order is created and paid.",
    },
    {
      step: 2,
      title: "Foodics Integration",
      description: "Order event reaches VORTIX.",
    },
    {
      step: 3,
      title: "Recipe Engine",
      description: "Burger recipe determines ingredient quantities.",
    },
    {
      step: 4,
      title: "Inventory",
      description: "Beef, buns, cheese and sauce are depleted.",
    },
    {
      step: 5,
      title: "KDS / Kitchen",
      description: "Kitchen receives the order.",
    },
    {
      step: 6,
      title: "Waste",
      description: "If one burger is burnt, staff records waste.",
    },
    {
      step: 7,
      title: "Food Cost",
      description: "VORTIX updates actual food cost and waste cost.",
    },
    {
      step: 8,
      title: "Procurement",
      description: "Low stock can trigger a purchase recommendation.",
    },
    {
      step: 9,
      title: "Finance",
      description: "Financial events can be posted or sent to the accounting system.",
    },
    {
      step: 10,
      title: "AI",
      description: "Forecasting and anomaly detection use the accumulated data.",
    },
  ],
};

export const FIRST_RELEASE = {
  heading: "First working release · 2–3 months",
  months: [
    {
      label: "MONTH 1",
      title: "Platform Core + Foodics Integration",
      items: [
        "Authentication",
        "RBAC",
        "Multi-tenant foundation",
        "Branches",
        "PostgreSQL model",
        "Event/integration layer",
        "Audit log",
        "Foodics integration",
        "Menu/order mapping",
        "Recipe foundation",
      ],
    },
    {
      label: "MONTH 2",
      title: "Inventory + Waste",
      items: [
        "Item Master",
        "Recipes",
        "Stock movements",
        "Stock locations",
        "Recipe-based depletion",
        "Waste",
        "Waste reason",
        "Station",
        "Employee",
        "Stock counts",
        "Par levels",
        "Food Cost",
      ],
    },
    {
      label: "MONTH 3",
      title: "Kitchen + Dashboard + Testing",
      items: [
        "KDS/workflow if required",
        "Kitchen stations",
        "Preparing / Ready",
        "Waste action",
        "Inventory dashboard",
        "Waste dashboard",
        "Food Cost dashboard",
        "Alerts",
        "End-to-end testing",
        "Real restaurant testing",
        "Initial deployment",
      ],
    },
  ],
  note: "The objective of the first 3 months is a working operational core, not the completion of the entire VORTIX product.",
};

export const ROADMAP = {
  heading: "Full product roadmap",
  summary: "First working core in 2–3 months. Target: Production V1 in ~8–9 months.",
  phases: [
    {
      phase: "PHASE 1",
      title: "Core + POS/KDS + Inventory",
      duration: "2–3 months",
      milestone: "First Release",
      items: [
        "VORTIX platform core",
        "Foodics integration",
        "Recipe / BOM",
        "Inventory",
        "Waste Management",
        "Food Cost",
        "KDS / kitchen workflow",
        "Basic dashboards",
        "End-to-end testing",
      ],
    },
    {
      phase: "PHASE 2",
      title: "Procurement + Finance",
      duration: "~1.5–2 months",
      milestone: "Core Product",
    },
    {
      phase: "PHASE 3",
      title: "HR + Administration",
      duration: "~1–1.5 months",
      milestone: "Core Product",
    },
    {
      phase: "PHASE 4",
      title: "CRM + Loyalty + Marketing",
      duration: "~1–1.5 months",
      milestone: "Core Product",
    },
    {
      phase: "PHASE 5",
      title: "AI + Digital Twin",
      duration: "~2 months initial production release",
      milestone: "Production V1",
    },
  ],
  milestones: ["First Release", "Core Product", "Production V1"],
  note: "These are initial engineering estimates rather than fixed deadlines. The timeline depends on third-party API access, provider onboarding, integration requirements, final scope, real-world testing and production hardening.",
};

export const INTEGRATION_PROCESS = {
  heading: "Why integration still takes time",
  steps: [
    { step: 1, title: "Select provider" },
    { step: 2, title: "Confirm API access" },
    { step: 3, title: "Get credentials / approval" },
    { step: 4, title: "Understand API + webhooks" },
    { step: 5, title: "Map provider data into VORTIX" },
    { step: 6, title: "Build secure adapter + error handling" },
    { step: 7, title: "Test with real data" },
  ],
  body: "Third-party integration saves us from rebuilding mature software, but the external service only provides the data/capability. VORTIX still needs to authenticate, receive, validate, normalize, store and process that data using its own business logic.",
  example: ["Foodics", "Order", "VORTIX Integration", "VORTIX Event", "Inventory"],
};

export const SECURITY_DEVOPS = {
  heading: "Security + DevOps",
  application: {
    title: "APPLICATION",
    items: [
      "JWT / OAuth where required",
      "RBAC",
      "API security",
      "Audit trails",
      "Data validation",
      "Tenant isolation",
      "Secure secrets",
      "Encryption",
      "Rate limiting",
    ],
  },
  devops: {
    title: "DEVOPS / PRODUCTION",
    items: [
      "Docker",
      "CI/CD",
      "AWS/Azure",
      "Managed PostgreSQL",
      "Redis",
      "Object Storage",
      "Backups",
      "Monitoring",
      "Logging",
      "Autoscaling",
      "High Availability",
      "Disaster Recovery",
      "Kubernetes when justified",
    ],
  },
  note: "For the initial release, application deployment and CI/CD can be handled within the engineering role. As the SaaS platform scales, dedicated DevOps/cloud expertise is recommended for production infrastructure.",
};

export const TECH_STACK = [
  { title: "Frontend", items: ["React.js", "TypeScript/JavaScript", "Tailwind CSS"] },
  { title: "Backend", items: ["Python", "FastAPI"] },
  { title: "Database", items: ["PostgreSQL", "Redis"] },
  { title: "Infrastructure", items: ["Docker", "GitHub Actions", "AWS/Azure"] },
  { title: "Realtime", items: ["WebSockets"] },
  { title: "AI", items: ["OpenAI / Anthropic", "LangChain where useful", "RAG / Agents where justified"] },
  {
    title: "Architecture",
    items: [
      "REST APIs",
      "Event-driven workflows",
      "RBAC",
      "Audit logs",
      "Validation Engine",
      "Approval Engine",
    ],
  },
];

export const RISKS = {
  heading: "Key risks / dependencies",
  items: [
    { title: "Third-party API availability" },
    { title: "Provider approval" },
    { title: "Data mapping" },
    { title: "Real restaurant testing" },
    { title: "Security / compliance" },
    { title: "Scaling / infrastructure" },
  ],
  note: "These are manageable risks when addressed early during each phase.",
};

export const FOUNDER_QUESTIONS = {
  heading: "Decisions to confirm before development",
  questions: [
    "Should Foodics be the initial POS source?",
    "Should we use Foodics KDS initially or build a VORTIX KDS for the custom waste workflow?",
    "Which UAE accounting provider should be the first integration?",
    "Which UAE HR/payroll provider should be evaluated?",
    "Which delivery/reservation providers are preferred?",
    "Which capabilities must be included in the first 2–3 month release?",
    "What restaurant/branch will be used for real-world testing?",
  ],
};

export const FINAL_CTA = {
  heading: "Build the core. Integrate the rest. Scale intelligently.",
  body: "VORTIX should become the central operating hub for restaurants — owning the workflows that create differentiation while connecting mature external services through a secure integration layer.",
  cards: [
    { title: "BUILD", items: "Inventory · Waste · Recipe · Food Cost · AI" },
    { title: "INTEGRATE", items: "POS · Finance · CRM · HR · WhatsApp · Delivery" },
    { title: "SCALE", items: "Cloud · Security · Monitoring · DevOps · Multi-tenant" },
  ],
};

export const FOOTER = {
  title: "VORTIX",
  subtitle: "Product & Delivery Plan",
  text: "Prepared as an initial technical and product planning proposal.",
};
