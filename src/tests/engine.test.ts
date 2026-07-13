import { describe, expect, it } from "vitest";
import { scenarios } from "../data/scenarios";
import { aspenCapabilities } from "../data/aspenCapabilities";
import { CapabilityMatcher } from "../engine/CapabilityMatcher";
import { IntentParser } from "../engine/IntentParser";
import { MissionDecomposer } from "../engine/MissionDecomposer";
import { createMissionResponse } from "../engine";
import type { Clock, ScenarioId } from "../types";

const fixedClock: Clock = {
  now: () => "2026-07-13T00:00:00.000Z"
};

const scenarioText = (id: ScenarioId): string => {
  const scenario = scenarios.find((item) => item.id === id);
  if (!scenario) {
    throw new Error(`Scenario not found: ${id}`);
  }
  return scenario.prompt;
};

describe("IntentParser", () => {
  const parser = new IntentParser();

  it("extracts population figures", () => {
    const intent = parser.parse(
      scenarioText("remote-complex-operation"),
      "remote-complex-operation"
    );

    expect(intent.population).toContain("1,200");
  });

  it("extracts geography", () => {
    const intent = parser.parse(
      scenarioText("remote-complex-operation"),
      "remote-complex-operation"
    );

    expect(intent.geography).toBe("remote country");
  });

  it("identifies remote or austere operating conditions", () => {
    const intent = parser.parse(
      scenarioText("remote-complex-operation"),
      "remote-complex-operation"
    );

    expect(intent.operatingEnvironment).toContain("remote");
  });

  it("detects humanitarian needs", () => {
    const intent = parser.parse(
      scenarioText("humanitarian-health-emergency"),
      "humanitarian-health-emergency"
    );

    expect(intent.explicitNeeds).toEqual(
      expect.arrayContaining([
        "temporary treatment capacity",
        "clinical teams",
        "infection-control support"
      ])
    );
  });

  it("detects operational-readiness needs", () => {
    const intent = parser.parse(
      scenarioText("operational-medical-readiness"),
      "operational-medical-readiness"
    );

    expect(intent.explicitNeeds).toEqual(
      expect.arrayContaining([
        "trauma readiness",
        "rehabilitation and return-to-duty coordination"
      ])
    );
  });

  it("detects health-system recovery needs", () => {
    const intent = parser.parse(
      scenarioText("health-system-recovery"),
      "health-system-recovery"
    );

    expect(intent.scenarioType).toBe("health-system-recovery");
    expect(intent.missionObjectives).toContain("restore primary and emergency care");
  });

  it("puts unknown information under confirmation required", () => {
    const intent = parser.parse(
      "We need help shaping a healthcare response for a new mission.",
      "custom"
    );

    expect(intent.missingInformation).toEqual(
      expect.arrayContaining(["population or workforce size", "geography"])
    );
  });
});

describe("MissionDecomposer", () => {
  it("separates multiple workstreams", () => {
    const parser = new IntentParser();
    const decomposer = new MissionDecomposer();
    const intent = parser.parse(
      scenarioText("humanitarian-health-emergency"),
      "humanitarian-health-emergency"
    );
    const workstreams = decomposer.decompose(intent).map((item) => item.id);

    expect(workstreams).toEqual(
      expect.arrayContaining([
        "immediate-clinical-response",
        "infrastructure",
        "clinical-workforce",
        "medical-logistics"
      ])
    );
  });
});

describe("CapabilityMatcher", () => {
  const parser = new IntentParser();
  const decomposer = new MissionDecomposer();
  const matcher = new CapabilityMatcher();

  const matchIds = (id: ScenarioId) => {
    const intent = parser.parse(scenarioText(id), id);
    const workstreams = decomposer.decompose(intent);
    return matcher
      .match(intent, workstreams, aspenCapabilities)
      .map((match) => match.capability.id);
  };

  it("matches virtual-care capability", () => {
    expect(matchIds("remote-complex-operation")).toContain("virtual-care");
  });

  it("matches occupational-health capability", () => {
    expect(matchIds("existing-mission-expansion")).toContain("occupational-health");
  });

  it("matches retrieval capability", () => {
    expect(matchIds("remote-complex-operation")).toContain("retrieval-medicine");
  });

  it("matches humanitarian-response capability", () => {
    expect(matchIds("humanitarian-health-emergency")).toContain(
      "humanitarian-crisis-response"
    );
  });

  it("matches clinical-governance capability", () => {
    expect(matchIds("existing-mission-expansion")).toContain("clinical-governance");
  });

  it("preserves claim-level evidence links", () => {
    const result = createMissionResponse(
      scenarioText("remote-complex-operation"),
      "remote-complex-operation",
      fixedClock
    );

    expect(result.matches.length).toBeGreaterThan(0);
    expect(
      result.matches.every((match) =>
        match.evidence.sourceUrl.startsWith("https://www.aspenmedical.com/")
      )
    ).toBe(true);
  });
});

describe("Response and publishing integrity", () => {
  it("excludes unsupported claims from the proposed components", () => {
    const result = createMissionResponse(
      "We need a remote clinic, medical evacuation and an exact price guarantee by Friday.",
      "custom",
      fixedClock
    );

    expect(result.parsedIntent.unsupportedRequirements).toEqual(
      expect.arrayContaining(["pricing", "guaranteed outcome"])
    );
    expect(result.response.stages.map((stage) => stage.componentTitle)).not.toContain(
      "Pricing"
    );
  });

  it("produces different outputs for different scenarios", () => {
    const remote = createMissionResponse(
      scenarioText("remote-complex-operation"),
      "remote-complex-operation",
      fixedClock
    );
    const recovery = createMissionResponse(
      scenarioText("health-system-recovery"),
      "health-system-recovery",
      fixedClock
    );

    expect(remote.response.title).not.toBe(recovery.response.title);
  });

  it("produces a valid structured record", () => {
    const result = createMissionResponse(
      scenarioText("humanitarian-health-emergency"),
      "humanitarian-health-emergency",
      fixedClock
    );

    expect(() => JSON.stringify(result.structuredRecord)).not.toThrow();
    expect(result.structuredRecord.recordId).toMatch(/^aspen-concept-/);
    expect(result.structuredRecord.generationTimestamp).toBe(fixedClock.now());
  });

  it("produces a qualified opportunity brief", () => {
    const result = createMissionResponse(
      scenarioText("existing-mission-expansion"),
      "existing-mission-expansion",
      fixedClock
    );

    expect(result.opportunity.markdown).toContain("## Mission");
    expect(result.opportunity.questionsAspenShouldAskNext.length).toBeGreaterThan(0);
  });

  it("ensures no price is invented", () => {
    const result = createMissionResponse(
      "We need a remote clinic and want pricing.",
      "custom",
      fixedClock
    );
    const serialized = JSON.stringify(result.response);

    expect(serialized).not.toMatch(/\$\d|AUD|USD/i);
  });

  it("ensures no official endorsement is implied", () => {
    const result = createMissionResponse(
      scenarioText("remote-complex-operation"),
      "remote-complex-operation",
      fixedClock
    );

    expect(result.response.titleDisclaimer).toContain("not an existing or Aspen-approved");
    expect(result.structuredRecord.verificationStatus).toContain("not an official");
  });
});
