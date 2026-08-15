export const siteConfig = {
  name: "Spectrunex",
  legalName: "Spectrunex, LLC",
  domain: "spectrunex.com",
  url: "https://www.spectrunex.com",
  tagline: "Innovate. Protect. Prosper.",
  description:
    "Spectrunex is a US minority- and women-owned enterprise delivering federal compliance (FedRAMP®, DoD DISA PA, CMMC), cybersecurity, software & AI engineering, construction, infrastructure, and facilities services for governments and enterprises.",
  keywords: [
    "Spectrunex",
    "FedRAMP readiness",
    "CMMC preparation",
    "DoD DISA PA",
    "cybersecurity",
    "custom software development",
    "AI automation",
    "systems integration",
    "construction contracting",
    "facilities cleaning",
    "minority women owned",
  ],
  address: {
    street: "1201 Market Street, Suite 400",
    city: "Wilmington",
    region: "DE",
    postalCode: "19801",
    country: "US",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/spectrunex",
    twitter: "https://x.com/spectrunex",
  },
  ownership:
    "A dynamic minority- and women-owned enterprise serving governments, organizations, businesses, and communities across the United States.",
} as const;

/** Hero practice panels — full spectrum, not security-only */
export const practices = [
  {
    id: "secure",
    label: "Compliance & Cyber",
    eyebrow: "Innovate · Protect · Prosper",
    lines: ["Secure.", "Compliant.", "Ready to scale."],
    accentLine: 2,
    summary:
      "FedRAMP®, DoD DISA PA, CMMC, and enterprise cybersecurity — authorization evidence and defenses that hold up under review.",
    image: "/images/hero.jpg",
    cta: { href: "/contact", label: "Start a conversation" },
    secondary: { href: "/services#compliance", label: "View compliance & cyber" },
  },
  {
    id: "digital",
    label: "Software & AI",
    eyebrow: "Engineer · Integrate · Automate",
    lines: ["Build systems.", "Ship evidence.", "Automate the work."],
    accentLine: 1,
    summary:
      "Custom software, cloud platforms, systems integration, mobile products, and AI automation — engineered for US contracts and enterprise operations.",
    image: "/images/hero-digital.jpg",
    cta: { href: "/contact", label: "Start a conversation" },
    secondary: { href: "/services#digital", label: "View software & AI" },
  },
  {
    id: "facilities",
    label: "Build & Facilities",
    eyebrow: "Construct · Maintain · Operate",
    lines: ["Build spaces.", "Keep them ready.", "Operate with care."],
    accentLine: 0,
    summary:
      "Construction, infrastructure, and facilities cleaning — physical delivery that matches the same accountability we bring to digital and compliance work.",
    image: "/images/hero-facilities.jpg",
    cta: { href: "/propose", label: "Request a proposal" },
    secondary: { href: "/services#facilities", label: "View build & facilities" },
  },
] as const;

export type Pillar = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
};

export const pillars: Pillar[] = [
  {
    id: "compliance",
    eyebrow: "Authorize",
    title: "Compliance & Authorization",
    description:
      "FedRAMP®, DoD DISA, and CMMC readiness — scoping, gaps, remediation, and evidence that holds up under review.",
    bullets: [
      "FedRAMP Readiness",
      "CMMC Preparation",
      "DoD DISA PA Support",
      "Audit Prep",
    ],
  },
  {
    id: "cyber",
    eyebrow: "Defend",
    title: "Cybersecurity & Risk",
    description:
      "Offensive and defensive security with managed coverage — so risk gets prioritized before it becomes an incident.",
    bullets: [
      "Penetration Testing",
      "Risk Assessments",
      "Managed Security",
      "Vulnerability Management",
    ],
  },
  {
    id: "digital",
    eyebrow: "Engineer",
    title: "Software, Cloud & AI",
    description:
      "Custom platforms, integrations, cloud, mobile, and AI automation — the systems your contracts and operations actually need.",
    bullets: [
      "Custom Software",
      "Systems Integration",
      "Cloud & DevOps",
      "AI Automation",
    ],
  },
  {
    id: "facilities",
    eyebrow: "Build",
    title: "Construction & Facilities",
    description:
      "General contracting, infrastructure, and facilities cleaning — physical environments delivered with the same discipline as our digital work.",
    bullets: [
      "General Contracting",
      "Infrastructure Projects",
      "Facilities Cleaning",
      "Site Readiness",
    ],
  },
];

export type Service = {
  id: string;
  pillarId: string;
  title: string;
  summary: string;
  details: string[];
};

export const services: Service[] = [
  // Compliance
  {
    id: "fedramp",
    pillarId: "compliance",
    title: "FedRAMP Advisory & Readiness",
    summary:
      "Complete FedRAMP authorization support from scoping through ATO — with evidence packages reviewers can trust.",
    details: [
      "Boundary and scope definition",
      "Gap analysis against FedRAMP baselines",
      "SSP, policies, and control narratives",
      "ATO package readiness and 3PAO coordination",
    ],
  },
  {
    id: "disa-pa",
    pillarId: "compliance",
    title: "DoD DISA PA / ILs Support",
    summary:
      "Impact Level compliance and authorization assistance for DoD and defense-adjacent environments.",
    details: [
      "IL2 / IL4 / IL5 pathway guidance",
      "DISA PA documentation support",
      "Control mapping and evidence collection",
      "Remediation planning for authorization blockers",
    ],
  },
  {
    id: "cmmc",
    pillarId: "compliance",
    title: "CMMC Readiness & Prep",
    summary:
      "CMMC certification preparation and gap remediation so contractors stay bid-eligible and audit-ready.",
    details: [
      "Level scoping and practice gap analysis",
      "POA&M and remediation roadmaps",
      "Policy and procedure development",
      "Assessment rehearsal and evidence packs",
    ],
  },
  // Cyber
  {
    id: "assessments",
    pillarId: "cyber",
    title: "Security Assessments",
    summary:
      "Comprehensive evaluations across PCI, ISO 27001, FedRAMP, and enterprise control frameworks.",
    details: [
      "Control-based maturity assessments",
      "PCI and ISO 27001 readiness reviews",
      "FedRAMP-aligned gap assessments",
      "Executive and technical findings briefs",
    ],
  },
  {
    id: "pentest",
    pillarId: "cyber",
    title: "Pen Test / Vulnerability Mgmt",
    summary:
      "Offensive security testing and continuous vulnerability management against real attack paths.",
    details: [
      "External and internal penetration testing",
      "Application and API security testing",
      "Vulnerability prioritization by exploitability",
      "Remediation validation and retesting",
    ],
  },
  {
    id: "managed-security",
    pillarId: "cyber",
    title: "Managed Security Services",
    summary:
      "Continuous monitoring and security operations support — coverage that doesn’t sleep when your team does.",
    details: [
      "24/7 monitoring and alert triage",
      "Incident response playbooks",
      "Threat detection and escalation",
      "Security operations reporting",
    ],
  },
  // Digital
  {
    id: "secure-dev",
    pillarId: "digital",
    title: "Secure Application Development",
    summary:
      "Full-stack secure software — platforms built with controls, evidence, and long-term maintainability.",
    details: [
      "Secure SDLC and threat modeling",
      "Full-stack web and API development",
      "DevSecOps pipelines and IaC",
      "Hardening and release evidence",
    ],
  },
  {
    id: "systems-integration",
    pillarId: "digital",
    title: "Systems Integration",
    summary:
      "Connect legacy systems, SaaS, and data stores so workflows move without spreadsheet glue.",
    details: [
      "Enterprise and government system connectors",
      "ETL / event-driven data pipelines",
      "Identity and access integration",
      "Interface control documentation",
    ],
  },
  {
    id: "cloud-platforms",
    pillarId: "digital",
    title: "Cloud & Platform Engineering",
    summary:
      "AWS, Azure, and hybrid environments designed for security reviews, uptime SLAs, and clean handoffs.",
    details: [
      "Cloud architecture and IaC",
      "CI/CD and environment promotion",
      "Observability and incident playbooks",
      "FedRAMP-aligned patterns where required",
    ],
  },
  {
    id: "mobile-apps",
    pillarId: "digital",
    title: "Mobile App Development",
    summary:
      "iOS and Android products for field teams, citizens, and operators — with store and MDM constraints in mind.",
    details: [
      "Native and cross-platform builds",
      "Offline-first field workflows",
      "App Store / MDM release management",
      "Post-launch updates under contract",
    ],
  },
  {
    id: "ai-automation",
    pillarId: "digital",
    title: "AI Automation & Agents",
    summary:
      "Agents and copilots that cut cycle time on document-heavy, repeatable operations — with human-in-the-loop controls.",
    details: [
      "Document and intake automation",
      "Internal ops and support agents",
      "Human-in-the-loop controls",
      "Evaluation and audit logging",
    ],
  },
  {
    id: "staffing",
    pillarId: "digital",
    title: "Cyber & IT Staffing",
    summary:
      "Expert security and IT professionals embedded with your team — surge capacity or sustained coverage.",
    details: [
      "Cleared and uncleared cyber talent",
      "Architecture, SOC, and GRC roles",
      "Contract and project-based staffing",
      "Knowledge transfer on exit",
    ],
  },
  {
    id: "training",
    pillarId: "digital",
    title: "Corporate & Private Training",
    summary:
      "Customized security awareness and technical training programs tailored to your workforce and mission.",
    details: [
      "Security awareness campaigns",
      "Role-based technical workshops",
      "Compliance-oriented training tracks",
      "Private and cohort delivery options",
    ],
  },
  // Facilities
  {
    id: "general-contracting",
    pillarId: "facilities",
    title: "General Contracting",
    summary:
      "Construction and build-out delivery for government, commercial, and community projects — scoped, scheduled, and accountable.",
    details: [
      "Project scoping and bid packages",
      "Trade coordination and scheduling",
      "Quality control and punch lists",
      "Owner handoff documentation",
    ],
  },
  {
    id: "infrastructure",
    pillarId: "facilities",
    title: "Infrastructure Projects",
    summary:
      "Infrastructure and site work that supports facilities, campuses, and mission-critical environments.",
    details: [
      "Site preparation and civil support",
      "Facility upgrades and renovations",
      "Utility and access coordination",
      "Safety and compliance documentation",
    ],
  },
  {
    id: "facilities-cleaning",
    pillarId: "facilities",
    title: "Facilities Cleaning",
    summary:
      "Professional cleaning and janitorial programs for offices, facilities, and high-traffic environments — consistent and auditable.",
    details: [
      "Scheduled facilities cleaning",
      "Specialized and deep-clean services",
      "Supply and quality standards",
      "After-hours and surge coverage",
    ],
  },
  {
    id: "real-estate-support",
    pillarId: "facilities",
    title: "Real Estate & Site Support",
    summary:
      "Facilities and real-estate adjacent support so spaces stay usable, secure, and ready for operations.",
    details: [
      "Turnover and move-ready cleaning",
      "Pre-occupancy readiness",
      "Ongoing site support programs",
      "Coordination with building operations",
    ],
  },
];

export const stats = [
  { label: "Ownership", value: "M/WBE" },
  { label: "Footprint", value: "US-wide" },
  { label: "Practices", value: "4" },
  { label: "Support", value: "24/7" },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Scope, goals, and constraints — compliance path, build brief, or facilities requirement.",
  },
  {
    number: "02",
    title: "Assess",
    description:
      "Gaps, risks, and fit scoring across cyber, digital, or physical delivery.",
  },
  {
    number: "03",
    title: "Remediate / Deliver",
    description:
      "Execute the plan — controls, software, construction, or cleaning programs with clear ownership.",
  },
  {
    number: "04",
    title: "Validate",
    description:
      "Evidence, acceptance, and audit readiness — for assessors, CORs, or facility stakeholders.",
  },
  {
    number: "05",
    title: "Optimize",
    description:
      "Continuous compliance, managed ops, enhancements, and option-year continuity.",
  },
];

export const sectors = [
  "Federal agencies",
  "DoD & defense",
  "State & local",
  "Enterprise IT",
  "Healthcare",
  "Critical infrastructure",
];

export const marqueeItems = [
  "FedRAMP readiness",
  "CMMC preparation",
  "DoD DISA PA",
  "Penetration testing",
  "Custom software",
  "AI automation",
  "Cloud platforms",
  "Systems integration",
  "Construction",
  "Facilities cleaning",
  "Cyber staffing",
  "Managed security",
];

export const featuredWork = [
  {
    id: "audit-rework",
    sector: "Compliance",
    title: "Reduce audit rework and delays",
    outcome:
      "Get it right the first time with expert guidance and proven frameworks — fewer cycles, cleaner evidence.",
    tags: ["FedRAMP", "CMMC", "Audit prep"],
  },
  {
    id: "accelerate",
    sector: "Authorization",
    title: "Accelerate readiness and authorization",
    outcome:
      "Streamlined processes that cut months off your compliance timeline without cutting corners.",
    tags: ["ATO path", "DISA PA", "POA&M"],
  },
  {
    id: "defenses",
    sector: "Cybersecurity",
    title: "Strengthen defenses against real threats",
    outcome:
      "Proactive security measures that address actual vulnerabilities — not checkbox theater.",
    tags: ["Pen test", "Vuln mgmt", "Managed SOC"],
  },
  {
    id: "digital-outcomes",
    sector: "Software & AI",
    title: "Ship systems you can operate and audit",
    outcome:
      "Custom platforms, integrations, and AI automation with milestones and evidence packs stakeholders can verify.",
    tags: ["Software", "Integration", "AI"],
  },
  {
    id: "facilities-outcomes",
    sector: "Build & Facilities",
    title: "Spaces that stay ready for the mission",
    outcome:
      "Construction, infrastructure, and facilities cleaning delivered on schedule with clear quality standards.",
    tags: ["Construction", "Cleaning", "Infrastructure"],
  },
  {
    id: "scale",
    sector: "Enablement",
    title: "Scale your team and capability fast",
    outcome:
      "Expert staffing and training to grow with your mission demands when headcount can’t keep up.",
    tags: ["Staffing", "Training", "DevSecOps"],
  },
];

export const mission =
  "To empower organizations with innovative technology, cybersecurity, and facilities solutions that drive growth, enhance security, and build trust. We put clients first — with integrity, professionalism, and lasting partnerships.";

export const vision =
  "To be a leading force across technology, cybersecurity, and the built environment — recognized for quality, inclusivity, and transformative impact so organizations thrive securely and confidently.";

export const goals = [
  {
    title: "Deliver exceptional service",
    description:
      "Exceed expectations with tailored solutions across compliance, cyber, software, and facilities.",
  },
  {
    title: "Promote security and innovation",
    description:
      "Stay at the forefront of technology and cybersecurity so clients benefit from effective tools and strategies.",
  },
  {
    title: "Foster diversity and inclusion",
    description:
      "Lead by example as a minority- and women-owned business — inside Spectrunex and across the industry.",
  },
  {
    title: "Build lasting partnerships",
    description:
      "Become a valued extension of your team for long-term success across digital and physical delivery.",
  },
  {
    title: "Drive positive social impact",
    description:
      "Support education, empowerment, and opportunity in the communities we serve.",
  },
];

export const aboutIntro = [
  "Spectrunex is a dynamic minority- and women-owned enterprise delivering comprehensive solutions across technology, cloud, cybersecurity, construction, infrastructure, facilities services, education, and training — for governments, organizations, businesses, and communities.",
  "We are strategic partners, not just vendors: federal compliance and cyber defense, software and AI engineering, and built-environment delivery under one accountable US practice.",
];
