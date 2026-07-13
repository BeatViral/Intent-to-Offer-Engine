import type { ParsedIntent, ScenarioId, Urgency } from "../types";
import { containsAny, firstMatch, unique } from "../utils/text";

const organisationRules = [
  {
    terms: ["region", "local health system", "hospitals", "outbreak"],
    value: "public health or humanitarian organisation"
  },
  {
    terms: ["staff", "contractors", "workforce", "operation", "site"],
    value: "mission operator or employer"
  },
  {
    terms: ["personnel", "training locations", "deployments"],
    value: "defence or operational organisation"
  }
];

const sectorRules = [
  { terms: ["outbreak", "humanitarian", "ngo", "donor"], value: "humanitarian" },
  { terms: ["personnel", "training", "deployments", "readiness"], value: "defence and national security" },
  { terms: ["contractors", "remote country", "operation", "workforce"], value: "remote operations" },
  { terms: ["local health system", "hospitals", "primary and emergency care"], value: "health-system recovery" }
];

const explicitNeedRules = [
  { terms: ["temporary treatment", "field hospital", "isolation capacity"], value: "temporary treatment capacity" },
  { terms: ["clinical teams", "staffing"], value: "clinical teams" },
  { terms: ["infection-control", "infectious", "outbreak"], value: "infection-control support" },
  { terms: ["rebuilding local capability", "local capability", "train local clinicians"], value: "local capability strengthening" },
  { terms: ["routine health", "routine care"], value: "routine healthcare" },
  { terms: ["clinic"], value: "clinic model" },
  { terms: ["virtual support", "telehealth", "virtual"], value: "virtual care support" },
  { terms: ["transport", "medical evacuation", "retrieval"], value: "retrieval and transport pathways" },
  { terms: ["local hospital agreements", "referral pathways"], value: "referral and escalation pathways" },
  { terms: ["trauma readiness", "trauma capability"], value: "trauma readiness" },
  { terms: ["rehabilitation", "return-to-duty", "return to duty"], value: "rehabilitation and return-to-duty coordination" },
  { terms: ["primary and emergency care", "primary care"], value: "primary and emergency care restoration" },
  { terms: ["occupational health"], value: "occupational health" },
  { terms: ["reporting"], value: "reporting and visibility" },
  { terms: ["clinical oversight", "governance"], value: "clinical oversight" },
  { terms: ["supplies", "equipment"], value: "medical supplies and equipment" }
];

const problemRules = [
  { terms: ["overwhelmed"], value: "health system overwhelmed" },
  { terms: ["breaking down"], value: "critical pathways breaking down" },
  { terms: ["limited local healthcare"], value: "limited local healthcare" },
  { terms: ["inconsistent"], value: "inconsistent readiness across locations" },
  { terms: ["lost staff", "lost staff, equipment and confidence"], value: "lost staff, equipment and confidence" },
  { terms: ["cannot continue indefinitely"], value: "current emergency support cannot continue indefinitely" },
  { terms: ["designed for a much smaller mission"], value: "current health model is too small for the mission" }
];

const unsupportedRules = [
  { terms: ["price", "pricing", "cost", "quote"], value: "pricing" },
  { terms: ["guarantee", "guaranteed"], value: "guaranteed outcome" },
  { terms: ["accredited", "accreditation"], value: "accreditation status" },
  { terms: ["contract", "terms"], value: "contractual terms" },
  { terms: ["definitely", "best provider"], value: "provider superiority claim" }
];

const confirmationBase = [
  "final service scope",
  "exact locations",
  "affected population",
  "current local capability",
  "clinical workforce model",
  "infrastructure requirements",
  "permissions and operating conditions",
  "implementation timing",
  "data and security requirements",
  "partners and integrations",
  "pricing",
  "contractual terms"
];

export class IntentParser {
  parse(sourceRequest: string, scenarioHint: ScenarioId = "custom"): ParsedIntent {
    const text = sourceRequest.trim();
    const scenarioType = scenarioHint === "custom" ? this.inferScenarioType(text) : scenarioHint;
    const population = this.extractPopulation(text);
    const geography = this.extractGeography(text);
    const explicitNeeds = unique(
      explicitNeedRules
        .filter((rule) => containsAny(text, rule.terms))
        .map((rule) => rule.value)
    );
    const tags = this.extractTags(text, scenarioType);

    return {
      sourceRequest: text,
      scenarioType,
      organisationType:
        firstMatch(text, organisationRules) || "organisation type not yet clear",
      population,
      geography,
      sector: firstMatch(text, sectorRules) || "sector not yet clear",
      operatingEnvironment: this.extractEnvironment(text),
      urgency: this.extractUrgency(text),
      timeline: this.extractTimeline(text),
      explicitNeeds,
      interpretedNeeds: this.interpretNeeds(text, scenarioType, explicitNeeds),
      currentProblems: unique(
        problemRules
          .filter((rule) => containsAny(text, rule.terms))
          .map((rule) => rule.value)
      ),
      desiredOutcomes: this.inferOutcomes(text, scenarioType),
      knownExistingResources: this.extractKnownResources(text),
      operatingConstraints: this.extractConstraints(text),
      missionObjectives: this.inferObjectives(scenarioType),
      unsupportedRequirements: unique(
        unsupportedRules
          .filter((rule) => containsAny(text, rule.terms))
          .map((rule) => rule.value)
      ),
      missingInformation: this.extractMissingInformation(text, population, geography),
      tags,
      verificationStatus: "engine_interpretation_requires_review"
    };
  }

  extractPopulation(text: string): string {
    const aroundNumber = text.match(
      /\b(?:around|approximately|about|approx\.?)\s+((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s+([a-z ]{0,40})/i
    );
    if (aroundNumber) {
      return `around ${aroundNumber[1]} ${aroundNumber[2].trim()}`.trim();
    }

    const numberWithPeople = text.match(
      /\b((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?)\s+(staff|contractors|personnel|workers|people|patients)\b/i
    );
    if (numberWithPeople) {
      return `${numberWithPeople[1]} ${numberWithPeople[2]}`;
    }

    if (containsAny(text, ["several thousand"])) {
      return "several thousand personnel";
    }

    if (containsAny(text, ["workforce will almost double", "almost double"])) {
      return "workforce almost double; baseline not specified";
    }

    return "needs human confirmation";
  }

  extractGeography(text: string): string {
    const regionMatch = text.match(/\b(region|remote country|local health system)\b/i);
    if (regionMatch) {
      return regionMatch[1].toLowerCase();
    }

    const acrossSites = text.match(/\bacross ([^.]+?sites)\b/i);
    if (acrossSites) {
      return `across ${acrossSites[1].trim()}`;
    }

    const locations = text.match(/\bfrom ([^.]+? locations?) to ([^.]+?)\b/i);
    if (locations) {
      return `from ${locations[1].trim()} to ${locations[2].trim()}`;
    }

    return "needs human confirmation";
  }

  private inferScenarioType(text: string): ScenarioId {
    if (containsAny(text, ["outbreak", "infectious-disease", "humanitarian"])) {
      return "humanitarian-health-emergency";
    }
    if (containsAny(text, ["hand services back", "recovery plan", "restore primary and emergency care"])) {
      return "health-system-recovery";
    }
    if (containsAny(text, ["readiness", "return-to-duty", "training locations"])) {
      return "operational-medical-readiness";
    }
    if (containsAny(text, ["expanding", "almost double", "from two locations to six"])) {
      return "existing-mission-expansion";
    }
    if (containsAny(text, ["remote country", "contractors", "difficult-to-reach sites"])) {
      return "remote-complex-operation";
    }
    return "custom";
  }

  private extractEnvironment(text: string): string[] {
    return unique(
      [
        containsAny(text, ["remote", "difficult-to-reach"]) ? "remote" : "",
        containsAny(text, ["overwhelmed", "crisis", "outbreak"]) ? "high-pressure" : "",
        containsAny(text, ["several", "spread across", "six", "locations"]) ? "multi-site" : "",
        containsAny(text, ["limited local healthcare", "lost staff", "lost equipment"]) ? "resource-limited" : "",
        containsAny(text, ["night operations"]) ? "extended-hours" : "",
        containsAny(text, ["handover", "hand services back", "transition"]) ? "transition" : ""
      ].filter(Boolean)
    );
  }

  private extractUrgency(text: string): Urgency {
    if (containsAny(text, ["immediate", "urgent", "outbreak", "emergency"])) {
      return "immediate";
    }
    if (containsAny(text, ["preparing", "before the expansion", "planning"])) {
      return "planned";
    }
    if (containsAny(text, ["stabilise", "stabilize", "hand services back", "transition"])) {
      return "transition";
    }
    return "unknown";
  }

  private extractTimeline(text: string): string {
    if (containsAny(text, ["before the expansion begins"])) {
      return "before expansion begins";
    }
    if (containsAny(text, ["how long the response will last"])) {
      return "response duration unknown";
    }
    if (containsAny(text, ["cannot continue indefinitely"])) {
      return "transition needed; timing not specified";
    }
    return "needs human confirmation";
  }

  private interpretNeeds(
    text: string,
    scenarioType: ScenarioId,
    explicitNeeds: string[]
  ): string[] {
    const interpreted = [
      containsAny(text, ["operating model has not been designed", "no clear future medical model"])
        ? "future operating model"
        : "",
      containsAny(text, ["referral", "hospital agreements", "seriously injured"])
        ? "escalation pathway design"
        : "",
      containsAny(text, ["staffing", "clinical teams", "limited local healthcare"])
        ? "clinical workforce model"
        : "",
      containsAny(text, ["remote", "spread across", "six", "several"])
        ? "multi-location service coverage"
        : "",
      containsAny(text, ["supplies", "equipment"])
        ? "medical logistics"
        : "",
      scenarioType === "health-system-recovery" ? "transition and handover plan" : "",
      scenarioType === "existing-mission-expansion" ? "scalable mission expansion plan" : ""
    ];

    return unique(
      interpreted
        .filter(Boolean)
        .filter((value) => !explicitNeeds.includes(value))
    );
  }

  private inferOutcomes(text: string, scenarioType: ScenarioId): string[] {
    const outcomes = [
      containsAny(text, ["without disrupting", "operations"]) ? "keep the mission operating" : "",
      containsAny(text, ["seriously injured", "trauma", "emergency"]) ? "provide credible emergency escalation" : "",
      containsAny(text, ["rebuild", "train", "hand services back"]) ? "strengthen local capability" : "",
      containsAny(text, ["restore", "recovery"]) ? "restore sustainable health services" : "",
      scenarioType === "operational-medical-readiness" ? "create one consistent future medical model" : ""
    ];
    return unique(outcomes.filter(Boolean));
  }

  private extractKnownResources(text: string): string[] {
    return unique(
      [
        containsAny(text, ["some hospitals are still operating"]) ? "some hospitals still operating" : "",
        containsAny(text, ["international teams are still providing"]) ? "international teams still providing emergency support" : "",
        containsAny(text, ["current health arrangements"]) ? "existing health arrangements" : "",
        containsAny(text, ["local hospital agreements"]) ? "possible local hospital agreements" : ""
      ].filter(Boolean)
    );
  }

  private extractConstraints(text: string): string[] {
    return unique(
      [
        containsAny(text, ["limited local healthcare"]) ? "limited local healthcare" : "",
        containsAny(text, ["remote", "difficult-to-reach"]) ? "remote access" : "",
        containsAny(text, ["isolation capacity"]) ? "infection isolation capacity" : "",
        containsAny(text, ["supplies"]) ? "supply availability" : "",
        containsAny(text, ["night operations"]) ? "night operations" : "",
        containsAny(text, ["six", "spread across", "several"]) ? "multi-site coverage" : "",
        containsAny(text, ["not yet know", "no agreed", "not been designed"]) ? "unclear operating model" : ""
      ].filter(Boolean)
    );
  }

  private inferObjectives(scenarioType: ScenarioId): string[] {
    const objectives: Record<ScenarioId, string[]> = {
      "humanitarian-health-emergency": [
        "stabilise urgent health capacity",
        "separate immediate needs from unknowns",
        "prepare an evidence-bound Aspen response"
      ],
      "remote-complex-operation": [
        "protect a dispersed workforce",
        "keep routine health issues from disrupting operations",
        "define emergency escalation and retrieval pathways"
      ],
      "operational-medical-readiness": [
        "standardise medical readiness",
        "strengthen trauma and retrieval arrangements",
        "coordinate rehabilitation and return to duty"
      ],
      "health-system-recovery": [
        "restore primary and emergency care",
        "strengthen local clinical capability",
        "transition services back responsibly"
      ],
      "existing-mission-expansion": [
        "scale health support before expansion",
        "identify changes across routine care, emergency response and oversight",
        "protect workforce continuity"
      ],
      custom: [
        "understand the mission",
        "separate needs, constraints and unknowns",
        "prepare an evidence-bound Aspen response"
      ]
    };

    return objectives[scenarioType];
  }

  private extractMissingInformation(
    text: string,
    population: string,
    geography: string
  ): string[] {
    const missing = [
      ...confirmationBase,
      population === "needs human confirmation" ? "population or workforce size" : "",
      geography === "needs human confirmation" ? "geography" : "",
      containsAny(text, ["not yet know", "no agreed", "not been designed"])
        ? "deployment priority and operating model"
        : ""
    ];

    return unique(missing.filter(Boolean));
  }

  private extractTags(text: string, scenarioType: ScenarioId): string[] {
    return unique(
      [
        scenarioType,
        containsAny(text, ["outbreak", "infectious"]) ? "infectious-disease" : "",
        containsAny(text, ["remote", "difficult-to-reach"]) ? "remote" : "",
        containsAny(text, ["retrieval", "evacuation", "transport"]) ? "retrieval" : "",
        containsAny(text, ["occupational", "return-to-duty", "rehabilitation"]) ? "workforce-health" : "",
        containsAny(text, ["train", "capability"]) ? "capability-strengthening" : "",
        containsAny(text, ["governance", "oversight", "reporting"]) ? "governance" : ""
      ].filter(Boolean)
    );
  }
}
