import type { MissionWorkstream, ParsedIntent } from "../types";
import { containsAny, unique } from "../utils/text";

const workstreamRules: Array<{
  id: string;
  label: string;
  terms: string[];
  rationale: string;
}> = [
  {
    id: "immediate-clinical-response",
    label: "Immediate clinical response",
    terms: ["outbreak", "emergency", "overwhelmed", "stabilise", "stabilize"],
    rationale: "The mission describes urgent pressure on care delivery."
  },
  {
    id: "primary-care",
    label: "Primary care",
    terms: ["routine health", "primary care", "clinic", "restore primary"],
    rationale: "The request includes routine or first-contact care."
  },
  {
    id: "virtual-care",
    label: "Virtual care",
    terms: ["virtual", "telehealth", "dispersed", "remote support"],
    rationale: "The request needs support across distance."
  },
  {
    id: "occupational-health",
    label: "Occupational health",
    terms: ["occupational", "workforce", "fit", "surveillance"],
    rationale: "The request concerns workforce health risk and continuity."
  },
  {
    id: "pre-hospital-care",
    label: "Pre-hospital and trauma readiness",
    terms: ["seriously injured", "trauma", "emergency response", "advanced life support"],
    rationale: "The request includes urgent injury or trauma readiness."
  },
  {
    id: "retrieval",
    label: "Retrieval",
    terms: ["retrieval", "medical evacuation", "transport", "transfer"],
    rationale: "The request includes escalation or evacuation."
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
    terms: ["facility", "facilities", "field hospital", "clinic", "isolation capacity"],
    rationale: "The request includes physical health capacity."
  },
  {
    id: "medical-logistics",
    label: "Medical logistics",
    terms: ["supplies", "equipment", "ppe", "logistics", "stock"],
    rationale: "The request includes supplies, equipment or delivery pathways."
  },
  {
    id: "clinical-workforce",
    label: "Clinical workforce",
    terms: ["clinical teams", "staffing", "local clinicians"],
    rationale: "The request includes clinical staffing or workforce design."
  },
  {
    id: "training",
    label: "Training",
    terms: ["training", "train", "upskill", "readiness"],
    rationale: "The request includes building capability through training."
  },
  {
    id: "governance",
    label: "Governance and oversight",
    terms: ["governance", "oversight", "reporting", "operating model"],
    rationale: "The request needs accountable clinical control."
  },
  {
    id: "rehabilitation",
    label: "Rehabilitation",
    terms: ["rehabilitation", "return-to-duty", "return to duty"],
    rationale: "The request includes recovery and return to work or duty."
  },
  {
    id: "digital-visibility",
    label: "Digital visibility",
    terms: ["reporting", "visibility", "digital", "data"],
    rationale: "The request implies shared visibility and reporting."
  },
  {
    id: "local-capability-strengthening",
    label: "Local capability strengthening",
    terms: ["local capability", "rebuild", "train local", "hand services back"],
    rationale: "The request includes strengthening local systems."
  },
  {
    id: "transition-and-handover",
    label: "Transition and handover",
    terms: ["transition", "hand services back", "cannot continue indefinitely", "recovery"],
    rationale: "The mission must move from temporary support to a durable model."
  }
];

export class MissionDecomposer {
  decompose(intent: ParsedIntent): MissionWorkstream[] {
    const fullText = [
      intent.sourceRequest,
      ...intent.explicitNeeds,
      ...intent.interpretedNeeds,
      ...intent.currentProblems,
      ...intent.desiredOutcomes,
      ...intent.operatingConstraints
    ].join(" ");

    const explicit = workstreamRules
      .filter((rule) => containsAny(intent.sourceRequest, rule.terms))
      .map<MissionWorkstream>((rule) => ({
        id: rule.id,
        label: rule.label,
        kind: "explicit",
        rationale: rule.rationale
      }));

    const interpreted = workstreamRules
      .filter((rule) => !explicit.some((item) => item.id === rule.id))
      .filter((rule) => containsAny(fullText, rule.terms))
      .map<MissionWorkstream>((rule) => ({
        id: rule.id,
        label: rule.label,
        kind: "interpreted",
        rationale: rule.rationale
      }));

    return unique([...explicit, ...interpreted]).slice(0, 9);
  }
}
