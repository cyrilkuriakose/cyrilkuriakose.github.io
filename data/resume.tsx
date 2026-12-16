import type { Metric } from "./metrics";

/**
 * The site's single content source. Every section reads from DATA.
 *
 * Shared facts (contact, roles and their dates, education, awards,
 * certifications) must agree with the CV repo's data/cv.json:
 *   cd ../cv && make check-sync
 * names any field that has drifted. Prose (summary, descriptions, tagline) is
 * site-only and not compared.
 */
export type WorkEntry = {
  readonly id: string;
  readonly company: string;
  readonly url?: string;
  readonly title: string;
  readonly location: string;
  readonly start: string;
  readonly end: string;
  readonly description?: string;
  readonly highlights: readonly string[];
};

/** A profile link. `icon` names a key of components/icons `Icons`. */
export type SocialLink = {
  readonly name: string;
  readonly url: string;
  readonly icon: "linkedin";
};

export const DATA = {
  name: "Cyril Kuriakose",
  initials: "CK",
  title: "Senior ITIL Specialist",
  focus: "Major Incident Management",
  // Hero headline and the social card (public/og.png, tests/visual/og-card.spec.ts).
  tagline: "Keeping business-critical services running.",
  headline: "7+ years in Major Incident Management · 12+ years in IT operations",
  location: "Idukki, Kerala, India",
  description:
    "Senior ITIL Specialist leading Major Incident, Problem, and Change Management for global infrastructure and business-critical applications. 7+ years in Major Incident Management, 12+ years in IT operations.",
  summary:
    "Results-driven ITSM professional with **7+ years in Major Incident Management** and **12+ years in IT operations**, spanning Problem Management, Change Management, infrastructure operations, and service delivery. Proven at leading business-critical incident recovery, eliminating root causes, governing enterprise change, and improving operational resilience across global environments.\n\n**ITIL 4**, **Six Sigma Green Belt**, and **Azure Fundamentals** certified, with extensive hands-on experience in ServiceNow, Jira, Datadog, PagerDuty, SolarWinds, and Microsoft Azure. Recognized for incident leadership, operational excellence, and continuous-improvement work, including an AI-powered incident management solution and Power BI analytics.",

  /**
   * Portrait variants, committed rather than generated: next.config sets
   * images.unoptimized, so Next does no resizing. width/height describe the
   * fallback JPEG and reserve layout space (no shift while it loads).
   */
  avatar: {
    alt: "Portrait of Cyril Kuriakose",
    width: 960,
    height: 1199,
    jpg: "/profile-960.jpg",
    srcSetWebp: "/profile-640.webp 640w, /profile-960.webp 960w, /profile-1280.webp 1280w",
    srcSetJpg: "/profile-640.jpg 640w, /profile-960.jpg 960w, /profile-1280.jpg 1280w",
  },
  resumeUrl: "/Cyril_Kuriakose_CV.pdf",

  contact: {
    email: "cyrilkuriakose44@gmail.com",
    // Unspaced on purpose: it feeds tel: and wa.me links. check-sync compares by digits.
    tel: "+919789715715",
    telDisplay: "+91 97897 15715",
    // Add LinkedIn here once its URL is known, AND to the CV's basics.links
    // (check-sync fails until both have it):
    //   { name: "LinkedIn", url: "https://www.linkedin.com/in/<handle>/", icon: "linkedin" },
    social: [] as readonly SocialLink[],
  },

  /** The impact strip under the hero, in display order. Also drives the social card. */
  metrics: [
    { id: "incidents", value: "15+", label: "P1/P2 incidents led a month" },
    { id: "sla", value: "97%", label: "Major incident SLA compliance" },
    { id: "comms", value: "99%", label: "Comms & escalation SLA adherence" },
    { id: "outage", value: "32.5h", label: "Azure outage recovery led" },
  ] as readonly Metric[],

  competencies: [
    "Major Incident Management",
    "Problem Management",
    "Change Management",
    "ITIL Service Management",
    "Root Cause Analysis (RCA)",
    "Service Delivery",
    "Stakeholder Management",
    "Service Operations",
    "Continuous Service Improvement",
    "CAB Governance",
    "SLA Management",
    "Executive Communications",
    "Crisis Management",
    "Operational Excellence",
    "Process Automation",
    "Business Continuity",
  ],

  skills: [
    { group: "ITSM & Service Management", items: ["ServiceNow", "Jira", "BMC Remedy", "ITIL 4"] },
    { group: "Monitoring & Observability", items: ["PagerDuty", "Datadog", "SolarWinds", "Azure Service Health"] },
    { group: "Reporting & Analytics", items: ["Power BI", "KPI Reporting", "Executive Dashboards", "SLA Analytics"] },
    { group: "Cloud & Infrastructure", items: ["Microsoft Azure", "Infrastructure Operations", "Business Continuity"] },
    { group: "Automation & Innovation", items: ["LLM Integration", "Process Automation", "Knowledge Management"] },
    { group: "Collaboration", items: ["SharePoint", "Microsoft Office Suite"] },
  ],

  work: [
    {
      id: "allegis",
      company: "Allegis Group",
      url: "https://www.allegisgroup.com/",
      title: "Senior ITIL Specialist",
      location: "Bengaluru, India",
      start: "Nov 2021",
      end: "Present",
      description:
        "Leads enterprise-wide Major Incident, Problem, and Change Management for global infrastructure and business-critical applications.",
      highlights: [
        "Lead resolution of critical **P1 and P2 incidents** across enterprise environments, coordinating technical teams, vendors, and business stakeholders.",
        "Maintain **97% SLA compliance** across Major Incident Management while handling **15+ high-priority incidents** a month.",
        "Achieve **99% adherence** to communication and escalation SLAs during business-critical incidents.",
        "Reduced **mean time to resolution (MTTR)** through improved escalation workflows, bridge management, monitoring integration, and structured incident governance.",
        "Drive **Problem Management**: trend analysis, root cause investigations, known error management, and preventive action planning.",
        "Facilitate **Change Management** governance: CAB reviews, risk assessments, change approvals, implementation oversight, and post-implementation reviews.",
        "Run executive stakeholder communications: outage notifications, leadership briefings, and service restoration updates.",
        "Developed an **AI-powered LLM solution** for incident categorization, knowledge retrieval, and triage support.",
        "Designed **Power BI dashboards** for SLA tracking, incident analytics, operational reporting, and management visibility.",
        "Drive continual service improvement through post-incident reviews, knowledge articles, workarounds, and standard response procedures.",
      ],
    },
    {
      id: "cognizant-sse",
      company: "Cognizant Technology Solutions",
      url: "https://www.cognizant.com/",
      title: "Senior Systems Engineer",
      location: "Coimbatore, India",
      start: "Feb 2019",
      end: "Nov 2021",
      highlights: [
        "Managed enterprise **Major Incident** processes supporting global infrastructure and application environments.",
        "Assessed business impact, declared major incidents, and coordinated business continuity and disaster recovery procedures.",
        "Chaired incident bridge calls with technical teams, vendors, and business stakeholders, restoring services within agreed SLA targets.",
        "Prepared executive communications, outage reports, RCA documentation, and service review reports.",
        "Took part in Change Advisory Board meetings and Problem Management reviews, and led post-incident reviews focused on service stability.",
      ],
    },
    {
      id: "cognizant-se",
      company: "Cognizant Technology Solutions",
      url: "https://www.cognizant.com/",
      title: "Systems Engineer",
      location: "Chennai, India",
      start: "Dec 2014",
      end: "Jan 2019",
      highlights: [
        "Supported 24x7 **Global Command Center** operations for enterprise network infrastructure, monitoring global devices and proactively identifying service degradation.",
        "Managed VLAN changes, device onboarding, backups, and monitoring tool administration.",
        "Supported disaster recovery exercises, data center migrations, and maintenance activities.",
        "Coordinated with ISPs and technical teams to restore critical network services, troubleshooting MPLS, VPN, WAN, P2P, B2B, and enterprise connectivity issues.",
        "Built strong expertise in TCP/IP, the OSI model, routing, switching, and network operations.",
      ],
    },
    {
      id: "allsec",
      company: "AllSec Technologies",
      url: "https://www.allsectech.com/",
      title: "Senior System Executive",
      location: "Chennai, India",
      start: "Feb 2013",
      end: "Nov 2014",
      highlights: [
        "Provided customer support by phone and email, managing escalations and service requests to service quality standards.",
        "Met operational targets while maintaining high customer satisfaction ratings.",
      ],
    },
  ] as readonly WorkEntry[],

  caseStudy: {
    title: "Azure Transport Management System (TMS) outage",
    duration: "32 h 30 min",
    impact: "Outbound message failures cut communication with carriers.",
    rootCause: [
      "Azure App Service Plan subnet IP exhaustion, caused by a temporary IP overlap during worker migration and scaling operations.",
      "The existing /27 subnet did not meet Microsoft's recommended sizing for Elastic Premium plans.",
    ],
    resolution: [
      "Coordinated Microsoft engineering teams and internal stakeholders throughout the incident lifecycle.",
      "Supported migration to a dedicated Resource Group and App Service Plan architecture.",
      "Implemented infrastructure improvements that strengthened service stability and reduced future risk.",
    ],
  },

  certifications: [
    { name: "ITIL 4 Foundation" },
    { name: "ITIL v3 Foundation" },
    { name: "Microsoft Azure Fundamentals (AZ-900)" },
    { name: "Six Sigma Green Belt" },
    { name: "Six Sigma Yellow Belt" },
    { name: "Problem Management Fundamentals" },
    { name: "Change Management Fundamentals" },
    { name: "Cisco Networking Concepts" },
    { name: "Microsoft Power Automate (LinkedIn Learning)" },
  ],

  awards: [
    {
      title: "Top Incident Handler, North America Region",
      year: "2023 & 2025",
      detail: "For handling the most high-severity incidents",
    },
    {
      title: "Drill Master",
      year: "2024",
      detail: "Excellence in cyber drill, crisis response, and incident management execution",
    },
    {
      title: "ThinkCell Award",
      year: "2023",
      detail: "Innovation and continuous service improvement",
    },
  ],

  education: [
    { school: "Kongu Engineering College", degree: "Master of Science (Information Technology)", end: "2019" },
    { school: "St. Joseph’s College", degree: "Bachelor of Science (Computer Science)", end: "2009" },
  ],
} as const;
