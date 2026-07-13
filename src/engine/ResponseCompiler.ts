import type {
  CapabilityMatch,
  CompiledResponse,
  ParsedIntent,
  ResponseComponent,
  ScenarioId
} from "../types";
import { unique } from "../utils/text";

const titleByScenario: Record<ScenarioId, string> = {
  "humanitarian-health-emergency":
    "ASPEN HUMANITARIAN HEALTH STABILISATION RESPONSE",
  "remote-complex-operation": "ASPEN REMOTE MISSION HEALTH SUPPORT MODEL",
  "operational-medical-readiness":
    "ASPEN OPERATIONAL MEDICAL READINESS MODEL",
  "health-system-recovery":
    "ASPEN HEALTH-SYSTEM RECOVERY AND TRANSITION RESPONSE",
  "existing-mission-expansion": "ASPEN MISSION EXPANSION HEALTH PLAN",
  custom: "ASPEN MISSION RESPONSE MODEL"
};

const titleDisclaimer =
  "Engine-generated working title - not an existing or Aspen-approved service name.";

export class ResponseCompiler {
  compile(intent: ParsedIntent, matches: CapabilityMatch[]): CompiledResponse {
    const stages = matches.map((match) => this.toComponent(intent, match));

    return {
      title: titleByScenario[intent.scenarioType],
      titleDisclaimer,
      summary: this.summaryFor(intent),
      stages,
      unsupportedRequests: intent.unsupportedRequirements,
      confirmationRequirements: this.confirmationRequirements(intent, stages),
      verificationStatus: "generated_interpretation_supported_by_public_evidence"
    };
  }

  private summaryFor(intent: ParsedIntent): string {
    const need = intent.explicitNeeds[0] ?? intent.interpretedNeeds[0] ?? "mission need";
    const place =
      intent.geography === "needs human confirmation"
        ? "the operating environment"
        : intent.geography;

    return `The client needs a clear health support model for ${place}, starting with ${need}. The response below combines only capability areas supported by public Aspen information and leaves commercial, clinical and operational details for Aspen confirmation.`;
  }

  private toComponent(intent: ParsedIntent, match: CapabilityMatch): ResponseComponent {
    return {
      stage: this.stageFor(match),
      componentTitle: match.capability.name,
      clientNeed: match.clientNeed,
      matchedCapability: match.capability.name,
      capabilityId: match.capability.id,
      evidence: match.evidence,
      limitation: match.limitation,
      confirmationRequirement: this.confirmationFor(intent, match)
    };
  }

  private stageFor(match: CapabilityMatch): string {
    const id = match.capability.id;
    if (id.includes("humanitarian") || id.includes("infrastructure") || id.includes("logistics")) {
      return "Stabilise";
    }
    if (id.includes("retrieval") || id.includes("remote")) {
      return "Mobilise";
    }
    if (id.includes("primary") || id.includes("virtual") || id.includes("occupational")) {
      return "Operate";
    }
    if (id.includes("training") || id.includes("governance") || id.includes("vitaport")) {
      return "Strengthen";
    }
    return "Assess";
  }

  private confirmationFor(intent: ParsedIntent, match: CapabilityMatch): string {
    if (match.capability.id.includes("retrieval")) {
      return "Confirm routes, receiving facilities, permissions, clinical eligibility and transport availability.";
    }
    if (match.capability.id.includes("virtual") || match.capability.id.includes("vitaport")) {
      return "Confirm privacy, data, connectivity, cyber and clinical escalation requirements.";
    }
    if (match.capability.id.includes("infrastructure")) {
      return "Confirm facility type, site conditions, approvals, equipment and operations scope.";
    }
    if (match.capability.id.includes("occupational")) {
      return "Confirm workforce cohorts, risks, regulatory context and return-to-work requirements.";
    }
    if (intent.urgency === "immediate") {
      return "Confirm immediate priorities, permissions, staffing model and mobilisation sequence.";
    }
    return "Confirm scope, location, workforce model, timing and delivery responsibilities.";
  }

  private confirmationRequirements(
    intent: ParsedIntent,
    stages: ResponseComponent[]
  ): string[] {
    return unique([
      ...intent.missingInformation,
      ...stages.map((stage) => stage.confirmationRequirement)
    ]).slice(0, 14);
  }
}
