import type {
  AspenCapability,
  AspenPublishedSourceArea,
  WebsiteDiagnosticResult,
  WebsiteDiagnosticSource
} from "../types";
import { unique } from "../utils/text";

const missingOrUnconfirmedInformation = [
  "availability",
  "location",
  "delivery model",
  "scope",
  "pricing",
  "contractual terms"
];

export class WebsiteDiagnostic {
  inspect(
    capabilities: AspenCapability[],
    publishedSources: AspenPublishedSourceArea[] = []
  ): WebsiteDiagnosticResult {
    const sourceMap = new Map<string, WebsiteDiagnosticSource>();

    publishedSources.forEach((source) => {
      sourceMap.set(source.sourceUrl, {
        name: source.name,
        sourceTitle: source.sourceTitle,
        sourceUrl: source.sourceUrl,
        sourceType: source.sourceType,
        capabilityIds: [...source.capabilityIds]
      });
    });

    capabilities.forEach((capability) => {
      capability.evidence.forEach((evidence) => {
        const existing = sourceMap.get(evidence.sourceUrl);
        if (existing) {
          existing.capabilityIds.push(capability.id);
          return;
        }

        sourceMap.set(evidence.sourceUrl, {
          name: evidence.sourceTitle.replace(" | Aspen Medical", ""),
          sourceTitle: evidence.sourceTitle,
          sourceUrl: evidence.sourceUrl,
          sourceType: evidence.sourceType,
          capabilityIds: [capability.id]
        });
      });
    });

    return {
      publicSourceAreas: Array.from(sourceMap.values()).map((source) => ({
        ...source,
        capabilityIds: unique(source.capabilityIds)
      })),
      capabilityAreas: capabilities.map((capability) => ({
        capabilityId: capability.id,
        name: capability.name,
        purpose: capability.shortDescription,
        publicEvidence: capability.evidence,
        sectors: capability.sectors,
        missionEnvironments: capability.environments,
        limitations: capability.limitations,
        missingOrUnconfirmedInformation
      })),
      limitations: unique(capabilities.flatMap((capability) => capability.limitations)),
      confirmationRequirements: missingOrUnconfirmedInformation,
      demonstrationStatus:
        "Demonstration using curated public Aspen information. No live Aspen website scraping is performed.",
      liveScrapingPerformed: false
    };
  }
}
