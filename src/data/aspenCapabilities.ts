import type { AspenCapability } from "../types";

const retrievedAt = "2026-07-13";

export const aspenCapabilities: AspenCapability[] = [
  {
    id: "humanitarian-crisis-response",
    name: "Humanitarian and crisis response",
    shortDescription:
      "Rapid-response healthcare for fragile, overwhelmed or disrupted health systems.",
    supportedNeeds: [
      "urgent healthcare capacity",
      "clinical teams",
      "public health response",
      "local capability strengthening",
      "crisis coordination"
    ],
    keywords: [
      "outbreak",
      "infectious",
      "humanitarian",
      "crisis",
      "emergency",
      "overwhelmed",
      "stabilise",
      "stabilize",
      "rebuild",
      "ngo",
      "donor"
    ],
    sectors: ["humanitarian", "government", "health-system"],
    environments: ["fragile", "complex", "remote", "high-pressure"],
    workstreams: [
      "immediate-clinical-response",
      "clinical-workforce",
      "governance",
      "local-capability-strengthening",
      "transition-and-handover"
    ],
    evidence: [
      {
        sourceTitle: "Humanitarian and crisis response | Aspen Medical",
        sourceUrl:
          "https://www.aspenmedical.com/sectors/humanitarian-and-crisis-response",
        sourceType: "official_sector_page",
        supportedClaim:
          "Aspen describes rapid-response healthcare in complex environments, including mobile hospitals, clinical teams, logistics, governance and public-health programs.",
        sourceParaphrase:
          "The source describes support for urgent gaps, local systems and long-term recovery in humanitarian emergencies.",
        evidenceScope:
          "Supports humanitarian health response capability, not a guaranteed deployment, timing or outcome.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Aspen must confirm scope, geography, permissions, staffing and timing."
    ]
  },
  {
    id: "remote-complex-operations",
    name: "Remote and complex operations",
    shortDescription:
      "Healthcare models for remote, offshore, high-risk or dispersed workforces.",
    supportedNeeds: [
      "remote site healthcare",
      "workforce health continuity",
      "routine care",
      "on-site medical staffing",
      "medical logistics"
    ],
    keywords: [
      "remote",
      "offshore",
      "site",
      "workforce",
      "contractors",
      "operation",
      "difficult-to-reach",
      "field",
      "mining",
      "lng"
    ],
    sectors: ["energy", "resources", "corporate", "government"],
    environments: ["remote", "offshore", "high-risk", "dispersed"],
    workstreams: [
      "primary-care",
      "occupational-health",
      "virtual-care",
      "retrieval",
      "medical-logistics",
      "clinical-workforce"
    ],
    evidence: [
      {
        sourceTitle: "Energy and resources | Aspen Medical",
        sourceUrl: "https://www.aspenmedical.com/sectors/energy-and-resources",
        sourceType: "official_sector_page",
        supportedClaim:
          "Aspen describes tailored clinical support for remote, offshore and high-risk energy and resources operations, including on-site staffing, occupational health, emergency response, retrieval, virtual care and medical logistics.",
        sourceParaphrase:
          "The page frames healthcare around operational continuity, workforce wellbeing and risk management in demanding field environments.",
        evidenceScope:
          "Supports remote operational health planning where sector and location are confirmed.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Sector fit, country permissions, local partners and operating model must be confirmed."
    ]
  },
  {
    id: "primary-healthcare",
    name: "Primary healthcare",
    shortDescription:
      "Routine care, early intervention, prevention and coordinated follow-up for communities or workforces.",
    supportedNeeds: [
      "routine health issues",
      "primary care clinic",
      "preventive care",
      "mental health",
      "community health",
      "coordinated follow-up"
    ],
    keywords: [
      "routine",
      "clinic",
      "primary",
      "gp",
      "nursing",
      "preventive",
      "mental",
      "community",
      "chronic",
      "referral"
    ],
    sectors: ["government", "humanitarian", "energy", "resources", "corporate"],
    environments: ["remote", "complex", "community", "high-pressure"],
    workstreams: ["primary-care", "clinical-workforce", "referral-pathways"],
    evidence: [
      {
        sourceTitle: "Primary healthcare | Aspen Medical",
        sourceUrl:
          "https://www.aspenmedical.com/health-services/primary-healthcare",
        sourceType: "official_service_page",
        supportedClaim:
          "Aspen describes comprehensive primary healthcare spanning early intervention, prevention, diagnosis, treatment and coordinated follow-up.",
        sourceParaphrase:
          "The page lists GP, pharmacy, nursing, allied health, mental health, preventive and community support services.",
        evidenceScope:
          "Supports primary-care service design, not a clinical recommendation for an individual patient.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Clinical model, licenses, workforce availability and local care pathways require Aspen confirmation."
    ]
  },
  {
    id: "virtual-care",
    name: "Virtual care",
    shortDescription:
      "Clinician-led virtual healthcare for dispersed, mobile or remote teams.",
    supportedNeeds: [
      "virtual support",
      "telehealth",
      "clinical triage",
      "remote patient monitoring",
      "follow-up care",
      "health education"
    ],
    keywords: [
      "virtual",
      "telehealth",
      "remote support",
      "triage",
      "monitoring",
      "follow-up",
      "digital",
      "dispersed",
      "24/7"
    ],
    sectors: ["government", "humanitarian", "energy", "resources", "corporate"],
    environments: ["remote", "dispersed", "mobile", "high-risk"],
    workstreams: ["virtual-care", "primary-care", "referral-pathways"],
    evidence: [
      {
        sourceTitle: "Virtual care | Aspen Medical",
        sourceUrl: "https://www.aspenmedical.com/digital-health/virtual-care",
        sourceType: "official_service_page",
        supportedClaim:
          "Aspen describes virtual health programs that may include secure telehealth, occupational health support, triage, referrals, remote monitoring, wellbeing support, health education and follow-up.",
        sourceParaphrase:
          "The page positions virtual care for remote, high-risk, dispersed and operational settings.",
        evidenceScope:
          "Supports inclusion of virtual care where client infrastructure, privacy and clinical scope are confirmed.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Connectivity, data security, privacy, licensing and clinical escalation rules must be confirmed."
    ]
  },
  {
    id: "occupational-health",
    name: "Occupational health",
    shortDescription:
      "Workforce health programs that reduce risk and support safe return to work.",
    supportedNeeds: [
      "occupational health",
      "fit for work",
      "health surveillance",
      "injury management",
      "rehabilitation",
      "return to duty",
      "workplace vaccinations"
    ],
    keywords: [
      "occupational",
      "fit",
      "rehabilitation",
      "return-to-duty",
      "return to duty",
      "return-to-work",
      "surveillance",
      "drug",
      "alcohol",
      "workforce"
    ],
    sectors: ["energy", "resources", "corporate", "defence"],
    environments: ["workplace", "remote", "high-risk", "multi-site"],
    workstreams: ["occupational-health", "rehabilitation", "governance"],
    evidence: [
      {
        sourceTitle: "Occupational health | Aspen Medical",
        sourceUrl:
          "https://www.aspenmedical.com/health-services/occupational-health",
        sourceType: "official_service_page",
        supportedClaim:
          "Aspen describes occupational health services including pre-employment medicals, health surveillance, testing programs, injury management, rehabilitation, vaccinations and health promotion.",
        sourceParaphrase:
          "The page describes tailored services across on-site, mobile, clinic and virtual models.",
        evidenceScope:
          "Supports workforce-health program components, not legal compliance advice.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Regulatory requirements, worker cohorts and employer policies must be confirmed."
    ]
  },
  {
    id: "retrieval-medicine",
    name: "Retrieval medicine",
    shortDescription:
      "Patient retrieval and medical evacuation coordination by air, land or sea.",
    supportedNeeds: [
      "medical evacuation",
      "retrieval",
      "critical injury response",
      "transport",
      "clinical coordination",
      "inter-hospital transfer"
    ],
    keywords: [
      "retrieval",
      "evacuation",
      "medevac",
      "transport",
      "air",
      "ambulance",
      "seriously injured",
      "trauma",
      "transfer",
      "repatriation"
    ],
    sectors: ["defence", "energy", "resources", "humanitarian", "corporate"],
    environments: ["remote", "high-risk", "resource-limited", "time-critical"],
    workstreams: ["retrieval", "pre-hospital-care", "referral-pathways"],
    evidence: [
      {
        sourceTitle: "Retrieval medicine | Aspen Medical",
        sourceUrl:
          "https://www.aspenmedical.com/health-services/retrieval-medicine",
        sourceType: "official_service_page",
        supportedClaim:
          "Aspen describes patient retrieval from remote or high-risk locations by air, land or sea, with clinical coordination, stabilisation, in-transit care and handover support.",
        sourceParaphrase:
          "The page lists air and ground ambulance, inter-hospital transfer, repatriation and 24/7 clinical coordination capabilities.",
        evidenceScope:
          "Supports retrieval planning only after availability, permissions and clinical needs are confirmed.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Aircraft, vehicles, receiving facilities, funding, route permissions and clinical eligibility must be confirmed."
    ]
  },
  {
    id: "health-infrastructure",
    name: "Deployable health infrastructure",
    shortDescription:
      "Hospitals, clinics, modular facilities and facility operations for surge or recovery.",
    supportedNeeds: [
      "temporary treatment facilities",
      "field hospital",
      "clinic",
      "facility operations",
      "surge capacity",
      "infrastructure upgrade"
    ],
    keywords: [
      "facility",
      "facilities",
      "hospital",
      "clinic",
      "temporary",
      "field hospital",
      "modular",
      "mobile",
      "surge",
      "infrastructure"
    ],
    sectors: ["government", "humanitarian", "health-system", "energy"],
    environments: ["remote", "under-resourced", "public health emergency"],
    workstreams: ["infrastructure", "clinical-workforce", "medical-logistics"],
    evidence: [
      {
        sourceTitle: "Health infrastructure | Aspen Medical",
        sourceUrl:
          "https://www.aspenmedical.com/health-infrastructure/health-infrastructure",
        sourceType: "official_capability_page",
        supportedClaim:
          "Aspen describes planning, designing, constructing, operating and managing healthcare infrastructure including hospitals, clinics, modular facilities, field hospitals and surge solutions.",
        sourceParaphrase:
          "The page frames infrastructure as a way to strengthen health systems in remote, complex or under-resourced settings.",
        evidenceScope:
          "Supports infrastructure workstream inclusion, not a final design or construction commitment.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Design, procurement, approvals, clinical scope, environmental requirements and budget must be confirmed."
    ]
  },
  {
    id: "health-logistics",
    name: "Health logistics",
    shortDescription:
      "Medical supply, warehousing, kitting, cold chain and final-mile logistics.",
    supportedNeeds: [
      "medical supplies",
      "ppe",
      "pharmaceuticals",
      "equipment",
      "cold chain",
      "final-mile delivery",
      "supply chain reporting"
    ],
    keywords: [
      "supplies",
      "equipment",
      "ppe",
      "pharmaceuticals",
      "stock",
      "warehouse",
      "cold chain",
      "logistics",
      "procurement",
      "consumables"
    ],
    sectors: ["government", "humanitarian", "energy", "health-system"],
    environments: ["remote", "cross-border", "high-risk", "emergency"],
    workstreams: ["medical-logistics", "infrastructure", "governance"],
    evidence: [
      {
        sourceTitle: "Health logistics | Aspen Medical",
        sourceUrl:
          "https://www.aspenmedical.com/health-infrastructure/health-logistics",
        sourceType: "official_capability_page",
        supportedClaim:
          "Aspen describes medical logistics support including procurement, warehousing, cold chain, kitting, customs, final-mile delivery, tracking and emergency scale-up.",
        sourceParaphrase:
          "The page positions logistics as a way to keep healthcare supplies moving safely and on time in challenging settings.",
        evidenceScope:
          "Supports logistics planning, not a guarantee of stock, customs clearance or delivery timing.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Inventory, jurisdictional rules, suppliers, customs and delivery conditions must be confirmed."
    ]
  },
  {
    id: "clinical-governance",
    name: "Clinical governance",
    shortDescription:
      "Governance, leadership, patient safety, clinical performance and quality oversight.",
    supportedNeeds: [
      "clinical oversight",
      "governance",
      "quality assurance",
      "patient safety",
      "standards",
      "accountability",
      "risk management"
    ],
    keywords: [
      "governance",
      "oversight",
      "quality",
      "safety",
      "standards",
      "accountability",
      "reporting",
      "clinical integrity",
      "risk"
    ],
    sectors: ["government", "humanitarian", "defence", "energy", "corporate"],
    environments: ["complex", "high-pressure", "multi-site"],
    workstreams: ["governance", "digital-visibility", "clinical-workforce"],
    evidence: [
      {
        sourceTitle: "Clinical governance | Aspen Medical",
        sourceUrl: "https://www.aspenmedical.com/about/clinical-governance",
        sourceType: "official_capability_page",
        supportedClaim:
          "Aspen describes a clinical governance framework covering governance and leadership, patient safety, clinical performance, safe environments and consumer partnerships.",
        sourceParaphrase:
          "The page states that governance is embedded from planning through delivery and evaluation.",
        evidenceScope:
          "Supports governance as a response component, not certification or accreditation for a new mission.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Mission-specific governance standards, KPIs and assurance arrangements must be confirmed."
    ]
  },
  {
    id: "training-capability-strengthening",
    name: "Training and capability strengthening",
    shortDescription:
      "Clinical and operational training for readiness, emergency care and local capability.",
    supportedNeeds: [
      "training",
      "clinical upskilling",
      "trauma capability",
      "readiness",
      "local capability",
      "first aid",
      "life support"
    ],
    keywords: [
      "training",
      "train",
      "upskill",
      "readiness",
      "trauma",
      "capability",
      "life support",
      "local clinicians",
      "preparedness"
    ],
    sectors: ["government", "humanitarian", "defence", "energy", "corporate"],
    environments: ["remote", "high-risk", "field", "complex"],
    workstreams: [
      "training",
      "local-capability-strengthening",
      "transition-and-handover",
      "pre-hospital-care"
    ],
    evidence: [
      {
        sourceTitle: "Training | Aspen Medical",
        sourceUrl: "https://www.aspenmedical.com/health-services/training",
        sourceType: "official_service_page",
        supportedClaim:
          "Aspen describes tailored clinical and operational training for remote, high-risk and field settings, including life support, trauma care, remote area emergency response and clinical upskilling.",
        sourceParaphrase:
          "The page positions training as practical preparation for readiness, safety, compliance and local risks.",
        evidenceScope:
          "Supports training workstreams, not credentialing or course availability in a specific location.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Accreditation, curriculum, location, language, instructors and participant eligibility must be confirmed."
    ]
  },
  {
    id: "vitaport",
    name: "Vitaport workforce-health technology",
    shortDescription:
      "Digital front door for workforce wellbeing, compliance and care visibility.",
    supportedNeeds: [
      "workforce health visibility",
      "engagement",
      "compliance tracking",
      "triage tools",
      "credential tracking",
      "digital support"
    ],
    keywords: [
      "vitaport",
      "visibility",
      "dashboard",
      "reporting",
      "digital",
      "engagement",
      "compliance",
      "credential",
      "wellbeing",
      "workforce health"
    ],
    sectors: ["energy", "resources", "corporate", "defence"],
    environments: ["multi-site", "remote", "growth", "complex"],
    workstreams: ["digital-visibility", "occupational-health", "governance"],
    evidence: [
      {
        sourceTitle: "Vitaport | Aspen Medical",
        sourceUrl: "https://www.aspenmedical.com/health-technology/vitaport",
        sourceType: "official_service_page",
        supportedClaim:
          "Aspen describes Vitaport as a secure, scalable platform integrating wellbeing, compliance and care into workforce workflows with visibility for leaders.",
        sourceParaphrase:
          "The page presents Vitaport as a single front door for workforce health support, triage tools, credential tracking and engagement insight.",
        evidenceScope:
          "Supports a digital visibility option where data, privacy and integration requirements are confirmed.",
        retrievedAt
      }
    ],
    verificationStatus: "supported_by_public_aspen_source",
    limitations: [
      "Data residency, integrations, user access, cyber requirements and product fit must be confirmed."
    ]
  }
];
