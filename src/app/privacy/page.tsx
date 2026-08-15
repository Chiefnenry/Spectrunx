import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Spectrunex collects, uses, and protects information when you use our website and request compliance, cyber, software, or facilities services.",
  alternates: { canonical: "/privacy" },
};

const updated = "August 15, 2026";

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    paragraphs: [
      "Spectrunex, LLC (“Spectrunex,” “we,” “us”) is a United States minority- and women-owned enterprise. We help governments and organizations with federal compliance and authorization support (including FedRAMP® readiness, DoD DISA PA / Impact Level work, and CMMC preparation), cybersecurity and risk services, software / cloud / AI engineering, and construction, infrastructure, and facilities work.",
      "This Privacy Policy explains how we handle information when you visit spectrunex.com, use our forms (conversation, proposal brief, or readiness snapshot), or otherwise interact with us online. It is written for real people and for the kinds of work we do—not as a wall of filler.",
    ],
  },
  {
    id: "scope",
    title: "What this policy covers",
    paragraphs: [
      "It covers our public website and the intake forms on it. It does not replace the confidentiality terms in a statement of work, nondisclosure agreement, or government contract. If we later perform authorized assessments, system engineering, or facilities delivery for you, those engagements usually have their own data-handling rules—and those rules win when they conflict with this page.",
    ],
  },
  {
    id: "what-we-collect",
    title: "Information we collect",
    paragraphs: [
      "We try to collect only what we need to respond and operate responsibly.",
    ],
    bullets: [
      "Information you send us: name, work email, organization, practice area or framework of interest, and the message or brief you write. Proposal and readiness forms may also ask for scope, timeline, or control-framework context.",
      "Technical data: IP address, browser type, device/OS hints, approximate region derived from network data, referring page, and timestamps. Servers and hosts generate this automatically.",
      "Preference data: theme choice (system, light, or dark) stored in your browser so the site remembers how you like it to look.",
      "Embedded map data: if you open the office map, the map provider may receive request data under its own terms. We use that embed to help you find us—not to build advertising profiles.",
    ],
    note: "Please do not paste classified information, controlled unclassified information (CUI) you are not authorized to share, credentials, or full vulnerability dumps into website forms. Use an approved channel once we have an engagement in place.",
  },
  {
    id: "how-we-use",
    title: "How we use information",
    paragraphs: ["We use website and form information to:"],
    bullets: [
      "Respond to conversation requests, proposal briefs, and readiness-snapshot intakes",
      "Route your request to the right practice (compliance, cyber, software & AI, or build & facilities)",
      "Improve site reliability, security, and clarity of content",
      "Meet legal, contractual, and audit obligations that apply to us as a US business",
      "Detect abuse, spam, and automated misuse of our forms",
    ],
  },
  {
    id: "ai-and-security-context",
    title: "AI, security, and sensitive programs",
    paragraphs: [
      "Spectrunex offers AI automation and cybersecurity services. Website intake is not the same as production AI processing or a security assessment. We do not feed your form submissions into public generative models for training.",
      "If a later engagement involves AI systems, security testing, or authorization evidence, we will describe data flows, environments, and retention in that engagement’s documents. Until then, treat form fields as business-contact intake—not an evidence repository.",
    ],
  },
  {
    id: "sharing",
    title: "When we share information",
    paragraphs: [
      "We do not sell your personal information. We may share limited data with:",
    ],
    bullets: [
      "Service providers who host our site, process form traffic, or help us operate email and infrastructure—under agreements that limit use to providing those services",
      "Professional advisers (legal, accounting) when needed to run the business",
      "Authorities when required by law, lawful process, or to protect rights, safety, and security",
      "A successor organization if Spectrunex is involved in a merger, acquisition, or asset transfer, with continuity of privacy commitments where practical",
    ],
  },
  {
    id: "cookies",
    title: "Cookies, storage, and similar tech",
    paragraphs: [
      "We use essential storage for site function—most notably your theme preference in local browser storage. We may use privacy-respecting analytics in the future; if we do, we will update this policy and, where required, obtain consent before non-essential tracking.",
      "Third-party embeds (such as maps) may set their own cookies or similar technologies. You can control cookies through your browser settings; blocking some cookies may affect map or preference features.",
    ],
  },
  {
    id: "retention",
    title: "How long we keep information",
    paragraphs: [
      "Form submissions and related correspondence are kept as long as needed to respond, manage an opportunity or engagement, and meet recordkeeping duties—then deleted or archived with reduced access. Server logs rotate on a shorter cycle unless we must retain them for security investigations.",
      "You can ask us to delete or correct personal information we hold from website interactions, subject to legal or contractual holds.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "We use reasonable administrative, technical, and physical safeguards appropriate to a public marketing site and business intake. No method of transmission or storage is perfectly secure. If you suspect a security issue involving our website, use the conversation form and mark the subject clearly so it can be escalated quickly.",
    ],
  },
  {
    id: "your-choices",
    title: "Your choices and rights",
    paragraphs: [
      "Depending on where you live (including certain US states with privacy laws), you may have rights to access, correct, delete, or obtain a portable copy of personal information, or to opt out of certain processing. We will not discriminate against you for exercising rights available under applicable law.",
      "To make a request, use Start a conversation on this website and describe what you need. We may need to verify your identity before fulfilling a request. Authorized agents may submit requests where state law allows, with proof of authority.",
    ],
  },
  {
    id: "children",
    title: "Children",
    paragraphs: [
      "Our site and services are directed to organizations and adults. We do not knowingly collect personal information from children under 16. If you believe a child submitted information to us, contact us through the website form so we can delete it.",
    ],
  },
  {
    id: "international",
    title: "International visitors",
    paragraphs: [
      "We operate in the United States. If you access the site from elsewhere, you understand information may be processed in the US, where laws may differ from those in your country.",
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy as our services, tools, or legal requirements change. The “Last updated” date at the top will change when we do. Material updates may also be called out on the site. Continued use after an update means you have read the revised policy.",
    ],
  },
  {
    id: "contact-privacy",
    title: "How to reach us about privacy",
    paragraphs: [
      "For privacy questions or requests, use the Start a conversation form on spectrunex.com. Please do not include secrets or regulated data in that message beyond what is needed to identify your request.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Privacy Policy"
      description="Plain-language notice of how Spectrunex handles information on this website and through our intake forms."
      updated={updated}
      path="/privacy"
      intro="We built this policy to match how Spectrunex actually works in 2026: a public site for serious buyers, intake forms for conversations, proposals, and readiness snapshots, and deeper confidentiality only after an engagement is in place."
      sections={sections}
    />
  );
}
