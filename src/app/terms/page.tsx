import type { Metadata } from "next";
import LegalDocument, { type LegalSection } from "@/components/LegalDocument";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms governing use of the Spectrunex website and how online inquiries relate to compliance, cyber, software, and facilities engagements.",
  alternates: { canonical: "/terms" },
};

const updated = "August 15, 2026";

const sections: LegalSection[] = [
  {
    id: "agreement",
    title: "Agreement to these terms",
    paragraphs: [
      "These Terms of Use (“Terms”) govern your access to spectrunex.com and any online forms we provide (including Start a conversation, Request a proposal, and Get a readiness snapshot). By using the site, you agree to these Terms. If you are using the site for an organization, you represent that you have authority to bind that organization.",
      "These Terms are about the website and online inquiries. They are not a substitute for a signed statement of work, purchase order, subcontract, or government contract.",
    ],
  },
  {
    id: "who-we-serve",
    title: "Who Spectrunex is",
    paragraphs: [
      "Spectrunex, LLC is a US minority- and women-owned enterprise offering services across four practices: Compliance & Authorization (FedRAMP® readiness, DoD DISA PA / Impact Levels, CMMC preparation, and related evidence work); Cybersecurity & Risk; Software, Cloud & AI; and Construction & Facilities (including infrastructure and facilities cleaning).",
      "Descriptions on this website are for orientation. Actual deliverables, timelines, pricing, and acceptance criteria are defined only in a written agreement we both accept.",
    ],
  },
  {
    id: "site-use",
    title: "Acceptable use of the website",
    paragraphs: ["You agree not to:"],
    bullets: [
      "Probe, scan, or stress the site in ways that degrade service or look like an attack—unless we have a separate written authorization for testing",
      "Submit malware, automated spam, scraped bulk messages, or deceptive content through our forms",
      "Attempt to access non-public systems, credentials, or other customers’ data through the site",
      "Misrepresent your identity, organization, or authority to request proposals or readiness work",
      "Use site content to train public machine-learning models without our prior written consent",
      "Copy, scrape, or republish substantial portions of the site for competing commercial use",
    ],
  },
  {
    id: "inquiries",
    title: "Conversations, proposals, and readiness snapshots",
    paragraphs: [
      "Submitting a form does not create a contract for services. It asks us to consider a conversation, a proposal brief, or a readiness snapshot intake.",
      "A “readiness snapshot” described on the site is a short, high-level read based on what you share online—not a formal audit, 3PAO assessment, certification, or authorization decision. Formal assessments and ATO-path work require separate scoping.",
      "A proposal we send after a brief is an offer subject to change until incorporated into a signed agreement. Construction and facilities pricing may depend on site conditions, prevailing wages, materials, and access we cannot verify from a web form alone.",
    ],
    note: "Do not use website forms to transmit classified information, CUI you are not cleared to share, production secrets, or live exploit details.",
  },
  {
    id: "no-professional-advice",
    title: "No professional advice from the website alone",
    paragraphs: [
      "Articles, service pages, process overviews, and marketing examples are general information. They are not legal, accounting, engineering-stamp, or compliance advice for your specific environment. Federal frameworks (FedRAMP®, CMMC, DISA, and others) change; always confirm current requirements with authoritative sources and your own counsel or AO/3PAO as applicable.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual property",
    paragraphs: [
      "Spectrunex owns or licenses the site’s branding, layout, text, graphics, and software (except third-party marks and embeds). FedRAMP® and other third-party names are trademarks of their respective owners and appear for identification of services we support—not to imply endorsement.",
      "You may not use our marks in a way that confuses others about sponsorship or affiliation. Feedback you send about the site may be used to improve our materials without obligation to you.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-party services and links",
    paragraphs: [
      "The site may embed maps or link to LinkedIn, X, or other properties we do not control. Their terms and privacy practices apply when you leave our pages or interact with those embeds. We are not responsible for third-party content or availability.",
    ],
  },
  {
    id: "disclaimer",
    title: "Disclaimer of warranties",
    paragraphs: [
      "The website is provided “as is” and “as available.” To the fullest extent permitted by law, we disclaim warranties of merchantability, fitness for a particular purpose, and non-infringement regarding the site and its content. We do not warrant that the site will be uninterrupted, error-free, or free of harmful components.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of liability",
    paragraphs: [
      "To the fullest extent permitted by law, Spectrunex and its members, officers, and agents will not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages, or for lost profits, data, or goodwill, arising from use of the site or reliance on online content—even if advised of the possibility.",
      "Our aggregate liability arising out of website use under these Terms is limited to one hundred US dollars (US $100), except where liability cannot be limited under applicable law. This limit does not rewrite liability terms in a separate signed services agreement.",
    ],
  },
  {
    id: "indemnity",
    title: "Indemnity",
    paragraphs: [
      "You agree to defend and indemnify Spectrunex against claims, damages, and expenses (including reasonable attorneys’ fees) arising from your misuse of the site, your form submissions, or your violation of these Terms or applicable law—except to the extent caused by our willful misconduct.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing law and disputes",
    paragraphs: [
      "These Terms are governed by the laws of the State of Delaware, excluding conflict-of-law rules. Courts located in Delaware will have exclusive jurisdiction over disputes arising from website use, unless a mandatory law says otherwise. Government customers may have additional rights or forums required by statute or the FAR/DFARS; nothing here waives those where waiver is not allowed.",
    ],
  },
  {
    id: "changes-terms",
    title: "Changes",
    paragraphs: [
      "We may update these Terms as the site and our practices evolve. The “Last updated” date will change when we publish revisions. If you continue using the site after changes, you accept the updated Terms. For material changes that affect an active written contract, that contract controls.",
    ],
  },
  {
    id: "contact-terms",
    title: "Questions",
    paragraphs: [
      "Questions about these Terms can be sent through Start a conversation on this website. For contract or SOW matters already underway, use the contacts named in that agreement.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms of Use"
      description="The rules for using spectrunex.com and how online inquiries relate to real engagements."
      updated={updated}
      path="/terms"
      intro="These Terms keep the relationship clear: the website helps you find Spectrunex and start the right kind of request. Binding work—authorization support, cyber testing, software delivery, or facilities projects—lives in a written agreement after we both know the scope."
      sections={sections}
    />
  );
}
