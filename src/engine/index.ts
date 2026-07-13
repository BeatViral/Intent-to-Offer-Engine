import { aspenCapabilities } from "../data/aspenCapabilities";
import type { Clock, EngineResult, ScenarioId } from "../types";
import { CapabilityMatcher } from "./CapabilityMatcher";
import { IntentParser } from "./IntentParser";
import { MissionDecomposer } from "./MissionDecomposer";
import { OpportunityCompiler } from "./OpportunityCompiler";
import { ResponseCompiler } from "./ResponseCompiler";
import { StructuredPublisher } from "./StructuredPublisher";

export const systemClock: Clock = {
  now: () => new Date().toISOString()
};

export const createMissionResponse = (
  sourceRequest: string,
  scenarioHint: ScenarioId = "custom",
  clock: Clock = systemClock
): EngineResult => {
  const intentParser = new IntentParser();
  const missionDecomposer = new MissionDecomposer();
  const capabilityMatcher = new CapabilityMatcher();
  const responseCompiler = new ResponseCompiler();
  const opportunityCompiler = new OpportunityCompiler();
  const structuredPublisher = new StructuredPublisher();

  const parsedIntent = intentParser.parse(sourceRequest, scenarioHint);
  const workstreams = missionDecomposer.decompose(parsedIntent);
  const matches = capabilityMatcher.match(parsedIntent, workstreams, aspenCapabilities);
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
    parsedIntent,
    workstreams,
    matches,
    response,
    opportunity,
    structuredRecord
  };
};
