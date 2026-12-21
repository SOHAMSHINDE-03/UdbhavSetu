export const lifecycle = [
  "Problem",
  "Challenge",
  "Startup",
  "Evaluation",
  "Pilot",
  "KPI",
  "Evidence",
  "Validation",
  "Scale",
];

export const navGroups: Array<{ label: string; items: Array<{ label: string; view: string }> }> = [
  { label: "Overview", items: [{ label: "Dashboard", view: "dashboard" }] },
  {
    label: "Innovation",
    items: [
      { label: "Challenges", view: "challenges" },
      { label: "Startup Discovery", view: "discovery" },
      { label: "Evaluations", view: "evaluation" },
      { label: "Pilots", view: "pilot" },
    ],
  },
  {
    label: "Evidence",
    items: [
      { label: "Evidence Library", view: "evidence" },
      { label: "Validation", view: "validation" },
      { label: "Reports", view: "report" },
    ],
  },
  { label: "Scale", items: [{ label: "Scale Opportunities", view: "scale" }] },
  {
    label: "Administration",
    items: [
      { label: "Templates", view: "templates" },
      { label: "Settings", view: "settings" },
    ],
  },
];

export const startups = [
  {
    name: "AquaVision",
    summary: "AI-powered water infrastructure monitoring",
    tags: ["AI leak detection", "IoT", "Predictive analytics"],
    credentials: ["Startup registration", "ISO 27001", "Pune municipal deployment"],
    match:
      "Combines pipeline sensors with explainable anomaly detection and has prior municipal deployment evidence.",
    status: "Verified",
  },
  {
    name: "PipeSense",
    summary: "Acoustic pipeline inspection at network scale",
    tags: ["Acoustic sensing", "Edge computing"],
    credentials: ["Startup registration", "Utility pilot"],
    match: "Strong sensing capability, with limited evidence for large urban networks.",
    status: "Screened",
  },
  {
    name: "JalAI",
    summary: "Water network digital twins and demand forecasting",
    tags: ["Digital twin", "Forecasting"],
    credentials: ["Startup registration", "Cloud security review"],
    match: "Relevant analytics layer, but physical leak-detection capability requires validation.",
    status: "Screened",
  },
  {
    name: "HydroTrack",
    summary: "Smart flow meters for public utilities",
    tags: ["Smart meters", "Telemetry"],
    credentials: ["Product certification", "Two utility deployments"],
    match: "Strong metering evidence and integration experience; AI capability is limited.",
    status: "Eligible",
  },
  {
    name: "LeakLens",
    summary: "Satellite-assisted water loss detection",
    tags: ["Remote sensing", "Geospatial AI"],
    credentials: ["Startup registration", "Field trial"],
    match: "Novel coverage model with promising trial data and no municipal production deployment.",
    status: "Eligible",
  },
];

export const kpis = [
  { label: "Active Challenges", value: "12", trend: "+2 this quarter" },
  { label: "Startups Evaluated", value: "48", trend: "+14 this quarter" },
  { label: "Active Pilots", value: "7", trend: "2 nearing review" },
  { label: "Pending Evaluations", value: "5", trend: "3 due this week" },
  { label: "Validated Pilots", value: "3", trend: "+1 this month" },
  { label: "Scale Opportunities", value: "2", trend: "Ready for review" },
];

export const challenges = [
  {
    title: "AI-Based Water Leakage Detection",
    department: "Municipal Water Department",
    category: "Water Management",
    applications: 5,
    stage: "Startup Evaluation",
    deadline: "12 Oct 2026",
    status: "Active",
  },
  {
    title: "Predictive Waste Collection",
    department: "Urban Services",
    category: "Waste Management",
    applications: 8,
    stage: "Eligibility Screening",
    deadline: "18 Oct 2026",
    status: "Active",
  },
  {
    title: "Rural Clinic Queue Management",
    department: "Public Health",
    category: "Healthcare",
    applications: 11,
    stage: "Proposal Review",
    deadline: "26 Oct 2026",
    status: "Active",
  },
];

export const evidenceItems = [
  {
    name: "Pilot_Month_3_Report.pdf",
    type: "KPI Evidence",
    owner: "AquaVision",
    date: "18 Sep 2026",
    stage: "Pilot Execution",
    status: "Verified",
  },
  {
    name: "Water_Baseline_Audit.xlsx",
    type: "Pilot Data",
    owner: "Pune Zone 3",
    date: "18 Jun 2026",
    stage: "Pilot Agreement",
    status: "Verified",
  },
  {
    name: "Security_Certification.pdf",
    type: "Compliance",
    owner: "AquaVision",
    date: "09 Jul 2026",
    stage: "Evaluation",
    status: "Review required",
  },
  {
    name: "Independent_Validation.pdf",
    type: "Validation Report",
    owner: "National Water Lab",
    date: "21 Sep 2026",
    stage: "Validation",
    status: "Verified",
  },
];

export const activities: Array<[string, string, string, string]> = [
  ["12 min", "AquaVision", "submitted pilot milestone", "60-Day Review"],
  ["1 hr", "Dr. Meera Rao", "completed startup assessment", "Water Leakage Detection"],
  ["3 hrs", "PipeSense", "submitted a new application", "Water Leakage Detection"],
  ["Yesterday", "National Water Lab", "uploaded independent validation", "AquaVision Pilot"],
  ["Yesterday", "GovPilot", "flagged an approaching deadline", "Predictive Waste Collection"],
];
