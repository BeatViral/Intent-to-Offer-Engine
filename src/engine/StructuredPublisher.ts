import type {
  CapabilityMatch,
  Clock,
  CompiledResponse,
  OpportunityBrief,
  ParsedIntent,
  StructuredRecord
} from "../types";
import { simpleHash, unique } from "../utils/text";

export class StructuredPublisher {
  publish(
    intent: ParsedIntent,
    matches: CapabilityMatch[],
    response: CompiledResponse,
    opportunity: OpportunityBrief,
    clock: Clock
  ): StructuredRecord {
    const generationTimestamp = clock.now();
    const matchedAspenCapabilities = matches.map((match) => ({
      capabilityId: match.capability.id,
      name: match.capability.name,
      clientNeed: match.clientNeed,
      supportedClaim: match.evidence.supportedClaim,
      sourceUrl: match.evidence.sourceUrl,
      evidenceScope: match.evidence.evidenceScope,
      limitation: match.limitation
    }));
    const evidenceUrls = unique(matches.map((match) => match.evidence.sourceUrl));
    const recordId = `aspen-concept-${simpleHash(
      `${intent.sourceRequest}:${generationTimestamp}`
    )}`;

    return {
      recordId,
      sourceRequest: intent.sourceRequest,
      scenarioType: intent.scenarioType,
      organisationType: intent.organisationType,
      population: intent.population,
      geography: intent.geography,
      missionObjectives: intent.missionObjectives,
      explicitNeeds: intent.explicitNeeds,
      interpretedNeeds: intent.interpretedNeeds,
      operatingConstraints: intent.operatingConstraints,
      missingInformation: intent.missingInformation,
      matchedAspenCapabilities,
      evidenceUrls,
      unsupportedRequirements: intent.unsupportedRequirements,
      proposedResponse: response,
      confirmationRequirements: response.confirmationRequirements,
      suggestedNextQuestions: opportunity.questionsAspenShouldAskNext,
      nextAction: "Create qualified opportunity for Aspen review",
      verificationStatus:
        "Agent-ready concept record — designed to improve understanding, comparison and routing by approved digital systems; not an official Aspen proposal or quotation.",
      generationTimestamp,
      jsonLd: this.toJsonLd(response, intent, matches)
    };
  }

  private toJsonLd(
    response: CompiledResponse,
    intent: ParsedIntent,
    matches: CapabilityMatch[]
  ): Record<string, unknown> {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: response.title,
      description: response.summary,
      serviceType:
        "Independent generated concept response based on public capability evidence",
      provider: {
        "@type": "Organization",
        name: "Aspen Medical",
        url: "https://www.aspenmedical.com/",
        sameAs: matches.map((match) => match.evidence.sourceUrl)
      },
      audience: {
        "@type": "Audience",
        audienceType: intent.organisationType
      },
      areaServed: intent.geography,
      additionalProperty: [
        {
          "@type": "PropertyValue",
          name: "Concept status",
          value:
            "Agent-ready concept demonstration; not an official offer, quotation or approved Aspen product."
        },
        {
          "@type": "PropertyValue",
          name: "Confirmation required",
          value: response.confirmationRequirements.join("; ")
        }
      ]
    };
  }
}
