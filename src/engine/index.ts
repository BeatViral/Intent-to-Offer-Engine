import { aspenCapabilities } from "../data/aspenCapabilities";
import { aspenPublishedSources } from "../data/aspenPublishedSources";
import type { Clock, EngineResult, ScenarioId } from "../types";
import { CapabilityMatcher } from "./CapabilityMatcher";
import { CapabilityStructurer } from "./CapabilityStructurer";
import { IntentParser } from "./IntentParser";
import { MissionDecomposer } from "./MissionDecomposer";
import { OpportunityCompiler } from "./OpportunityCompiler";
import { ResponseCompiler } from "./ResponseCompiler";
import { StructuredPublisher } from "./StructuredPublisher";
import { WebsiteDiagnostic } from "./WebsiteDiagnostic";

export const systemClock: Clock = {
  now: () => new Date().toISOString()
};

export const createCapabilityLayer = () => {
  const websiteDiagnostic = new WebsiteDiagnostic();
  const capabilityStructurer = new CapabilityStructurer();
  const diagnostic = websiteDiagnostic.inspect(
    aspenCapabilities,
    aspenPublishedSources
  );

  return capabilityStructurer.structure(diagnostic, aspenCapabilities);
};

export const createMissionResponse = (
  sourceRequest: string,
  scenarioHint: ScenarioId = "custom",
  clock: Clock = systemClock
): EngineResult => {
  const capabilityLayer = createCapabilityLayer();
  const intentParser = new IntentParser();
  const missionDecomposer = new MissionDecomposer();
  const capabilityMatcher = new CapabilityMatcher();
  const responseCompiler = new ResponseCompiler();
  const opportunityCompiler = new OpportunityCompiler();
  const structuredPublisher = new StructuredPublisher();

  const parsedIntent = intentParser.parse(sourceRequest, scenarioHint);
  const workstreams = missionDecomposer.decompose(parsedIntent);
  const matches = capabilityMatcher.match(
    parsedIntent,
    workstreams,
    capabilityLayer.records
  );
  const response = responseCompiler.compile(parsedIntent, matches);
  const opportunity = opportunityCompiler.compile(parsedIntent, matches, response);
  const structuredRecord = structuredPublisher.publish(
    parsedIntent,
    matches,
    response,
    opportunity,
    clock
  );

  return {
    capabilityLayer,
    parsedIntent,
    workstreams,
    matches,
    response,
    opportunity,
    structuredRecord
  };
};
