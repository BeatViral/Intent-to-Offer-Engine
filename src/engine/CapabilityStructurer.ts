import type {
  AspenCapability,
  CapabilityLayerExample,
  CapabilityLayerResult,
  WebsiteDiagnosticResult
} from "../types";

const exampleOrder = [
  "virtual-care",
  "retrieval-medicine",
  "humanitarian-crisis-response",
  "occupational-health"
];

const relevantWhen: Record<string, string> = {
  "virtual-care": "A mission needs remote or after-hours clinical access",
  "retrieval-medicine": "A mission includes remote emergency transfer or evacuation",
  "humanitarian-crisis-response":
    "Health systems are overwhelmed, disrupted or rebuilding",
  "occupational-health": "A client needs workforce-health coordination"
};

const confirmation: Record<string, string> = {
  "virtual-care": "Availability, location and delivery model",
  "retrieval-medicine": "Geography, response model and availability",
  "humanitarian-crisis-response":
    "Mission scope, timing and mobilisation requirements",
  "occupational-health": "Sites, workflow and service scope"
};

export class CapabilityStructurer {
  structure(
    diagnostic: WebsiteDiagnosticResult,
    sourceCapabilities: AspenCapability[]
  ): CapabilityLayerResult {
    const diagnosticIds = new Set(
      diagnostic.capabilityAreas.map((capability) => capability.capabilityId)
    );
    const records = sourceCapabilities.filter((capability) =>
      diagnosticIds.has(capability.id)
    );

    return {
      diagnostic,
      records,
      examples: this.createExamples(records)
    };
  }

  private createExamples(records: AspenCapability[]): CapabilityLayerExample[] {
    return exampleOrder
      .map((id) => records.find((record) => record.id === id))
      .filter((record): record is AspenCapability => Boolean(record))
      .map((record) => ({
        capabilityId: record.id,
        name: record.name,
        purpose: record.shortDescription,
        evidenceLabel: "Official Aspen source",
        relevantWhen: relevantWhen[record.id] ?? record.supportedNeeds[0],
        aspenMustConfirm: confirmation[record.id] ?? record.limitations[0],
        sourceUrl: record.evidence[0]?.sourceUrl ?? ""
      }));
  }
}
