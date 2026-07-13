import type {
  AspenCapability,
  CapabilityMatch,
  MissionWorkstream,
  ParsedIntent,
  RelevanceLabel
} from "../types";
import { containsAny, countMatches, unique } from "../utils/text";
import { EvidenceValidator } from "./EvidenceValidator";

export class CapabilityMatcher {
  private readonly evidenceValidator = new EvidenceValidator();

  match(
    intent: ParsedIntent,
    workstreams: MissionWorkstream[],
    capabilities: AspenCapability[]
  ): CapabilityMatch[] {
    const missionText = [
      intent.sourceRequest,
      ...intent.explicitNeeds,
      ...intent.interpretedNeeds,
      ...intent.operatingEnvironment,
      ...intent.tags
    ].join(" ");

    const matches = capabilities
      .map((capability) => {
        const keywordScore = countMatches(missionText, capability.keywords);
        const needScore = countMatches(
          [...intent.explicitNeeds, ...intent.interpretedNeeds].join(" "),
          capability.supportedNeeds
        );
        const workstreamHits = capability.workstreams.filter((workstream) =>
          workstreams.some((item) => item.id === workstream)
        );
        const environmentScore = countMatches(
          intent.operatingEnvironment.join(" "),
          capability.environments
        );
        const sectorScore = containsAny(intent.sector, capability.sectors) ? 1 : 0;
        const evidenceScore = this.evidenceValidator.isSupported(capability) ? 2 : -6;
        const internalScore =
          keywordScore * 2 +
          needScore * 2 +
          workstreamHits.length * 3 +
          environmentScore +
          sectorScore +
          evidenceScore;

        return {
          capability,
          clientNeed: this.findClientNeed(intent, capability),
          reason: this.reasonFor(capability, workstreamHits, intent),
          whyMatched: unique([
            keywordScore > 0 ? "mission language matched supported capability terms" : "",
            needScore > 0 ? "client need mapped to a supported Aspen need" : "",
            workstreamHits.length > 0
              ? `workstream match: ${workstreamHits.join(", ")}`
              : "",
            environmentScore > 0
              ? "operating environment matched the evidence scope"
              : "",
            "capability has an official Aspen public evidence record"
          ].filter(Boolean)),
          relevance: this.labelFor(internalScore),
          evidence: capability.evidence[0],
          limitation: capability.limitations[0],
          internalScore
        } satisfies CapabilityMatch;
      })
      .filter((match) => match.internalScore >= 5)
      .sort((left, right) => right.internalScore - left.internalScore);

    return this.evidenceValidator.filterSupported(matches).slice(0, 8);
  }

  private findClientNeed(intent: ParsedIntent, capability: AspenCapability): string {
    const needs = [...intent.explicitNeeds, ...intent.interpretedNeeds];
    return (
      needs.find((need) =>
        containsAny(need, [...capability.supportedNeeds, ...capability.keywords])
      ) ??
      needs[0] ??
      "mission support"
    );
  }

  private reasonFor(
    capability: AspenCapability,
    workstreamHits: string[],
    intent: ParsedIntent
  ): string {
    if (workstreamHits.length > 0) {
      return `${capability.name} supports the ${workstreamHits[0].replace(/-/g, " ")} need in this mission.`;
    }

    if (containsAny(intent.sourceRequest, capability.keywords)) {
      return `${capability.name} appears relevant to the mission language and supporting evidence.`;
    }

    return `${capability.name} may support the response after Aspen confirms scope.`;
  }

  private labelFor(score: number): RelevanceLabel {
    if (score >= 13) {
      return "directly relevant";
    }
    if (score >= 9) {
      return "supporting capability";
    }
    if (score >= 5) {
      return "potentially relevant";
    }
    return "not supported";
  }
}
