export type ScenarioId =
  | "humanitarian-health-emergency"
  | "remote-complex-operation"
  | "operational-medical-readiness"
  | "health-system-recovery"
  | "existing-mission-expansion"
  | "custom";

export type SourceType =
  | "official_capability_page"
  | "official_service_page"
  | "official_sector_page"
  | "official_region_page";

export type VerificationStatus = "supported_by_public_aspen_source";

export interface CapabilityEvidence {
  sourceTitle: string;
  sourceUrl: string;
  sourceType: SourceType;
  supportedClaim: string;
  sourceParaphrase: string;
  evidenceScope: string;
  retrievedAt: string;
}

export interface AspenCapability {
  id: string;
  name: string;
  shortDescription: string;
  supportedNeeds: string[];
  keywords: string[];
  sectors: string[];
  environments: string[];
  workstreams: string[];
  evidence: CapabilityEvidence[];
  verificationStatus: VerificationStatus;
  limitations: string[];
}

export interface AspenPublishedSourceArea {
  name: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceType: SourceType;
  capabilityIds: string[];
}

export interface WebsiteDiagnosticSource {
  name: string;
  sourceTitle: string;
  sourceUrl: string;
  sourceType: SourceType;
  capabilityIds: string[];
}

export interface WebsiteDiagnosticCapability {
  capabilityId: string;
  name: string;
  purpose: string;
  publicEvidence: CapabilityEvidence[];
  sectors: string[];
  missionEnvironments: string[];
  limitations: string[];
  missingOrUnconfirmedInformation: string[];
}

export interface WebsiteDiagnosticResult {
  publicSourceAreas: WebsiteDiagnosticSource[];
  capabilityAreas: WebsiteDiagnosticCapability[];
  limitations: string[];
  confirmationRequirements: string[];
  demonstrationStatus: string;
  liveScrapingPerformed: false;
}

export interface CapabilityLayerExample {
  capabilityId: string;
  name: string;
  purpose: string;
  evidenceLabel: string;
  relevantWhen: string;
  aspenMustConfirm: string;
  sourceUrl: string;
}

export interface CapabilityLayerResult {
  diagnostic: WebsiteDiagnosticResult;
  records: AspenCapability[];
  examples: CapabilityLayerExample[];
}

export interface Scenario {
  id: ScenarioId;
  label: string;
  prompt: string;
}

export type Urgency = "immediate" | "planned" | "transition" | "unknown";

export interface ParsedIntent {
  sourceRequest: string;
  scenarioType: ScenarioId;
  organisationType: string;
  population: string;
  geography: string;
  sector: string;
  operatingEnvironment: string[];
  urgency: Urgency;
  timeline: string;
  explicitNeeds: string[];
  interpretedNeeds: string[];
  currentProblems: string[];
  desiredOutcomes: string[];
  knownExistingResources: string[];
  operatingConstraints: string[];
  missionObjectives: string[];
  unsupportedRequirements: string[];
  missingInformation: string[];
  tags: string[];
  verificationStatus: "engine_interpretation_requires_review";
}

export interface MissionWorkstream {
  id: string;
  label: string;
  kind: "explicit" | "interpreted";
  rationale: string;
}

export type RelevanceLabel =
  | "directly relevant"
  | "supporting capability"
  | "potentially relevant"
  | "not supported";

export interface CapabilityMatch {
  capability: AspenCapability;
  clientNeed: string;
  reason: string;
  whyMatched: string[];
  relevance: RelevanceLabel;
  evidence: CapabilityEvidence;
  limitation: string;
  internalScore: number;
}

export interface ResponseComponent {
  stage: string;
  componentTitle: string;
  clientNeed: string;
  matchedCapability: string;
  capabilityId: string;
  evidence: CapabilityEvidence;
  limitation: string;
  confirmationRequirement: string;
}

export interface CompiledResponse {
  title: string;
  titleDisclaimer: string;
  summary: string;
  stages: ResponseComponent[];
  unsupportedRequests: string[];
  confirmationRequirements: string[];
  verificationStatus: "generated_interpretation_supported_by_public_evidence";
}

export interface OpportunityBrief {
  mission: string;
  clientProfile: {
    organisationType: string;
    population: string;
    geography: string;
    operatingEnvironment: string[];
  };
  needAreas: string[];
  relevantCapabilities: Array<{
    name: string;
    sourceUrl: string;
    supportedClaim: string;
  }>;
  questionsAspenShouldAskNext: string[];
  sourceRequirement: string;
  markdown: string;
}

export interface StructuredRecord {
  recordId: string;
  sourceRequest: string;
  scenarioType: ScenarioId;
  organisationType: string;
  population: string;
  geography: string;
  missionObjectives: string[];
  explicitNeeds: string[];
  interpretedNeeds: string[];
  operatingConstraints: string[];
  missingInformation: string[];
  matchedAspenCapabilities: Array<{
    capabilityId: string;
    name: string;
    clientNeed: string;
    supportedClaim: string;
    sourceUrl: string;
    evidenceScope: string;
    limitation: string;
  }>;
  evidenceUrls: string[];
  unsupportedRequirements: string[];
  proposedResponse: CompiledResponse;
  confirmationRequirements: string[];
  suggestedNextQuestions: string[];
  nextAction: string;
  verificationStatus: string;
  generationTimestamp: string;
  jsonLd: Record<string, unknown>;
}

export interface EngineResult {
  capabilityLayer: CapabilityLayerResult;
  parsedIntent: ParsedIntent;
  workstreams: MissionWorkstream[];
  matches: CapabilityMatch[];
  response: CompiledResponse;
  opportunity: OpportunityBrief;
  structuredRecord: StructuredRecord;
}

export interface Clock {
  now(): string;
}
