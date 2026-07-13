import type { AspenCapability, CapabilityMatch } from "../types";

export class EvidenceValidator {
  isSupported(capability: AspenCapability): boolean {
    return (
      capability.verificationStatus === "supported_by_public_aspen_source" &&
      capability.evidence.length > 0 &&
      capability.evidence.every((item) => item.sourceUrl.startsWith("https://www.aspenmedical.com/"))
    );
  }

  filterSupported(matches: CapabilityMatch[]): CapabilityMatch[] {
    return matches.filter((match) => this.isSupported(match.capability));
  }
}
