import type {
  CapabilityMatch,
  CompiledResponse,
  OpportunityBrief,
  ParsedIntent
} from "../types";
import { unique } from "../utils/text";

export class OpportunityCompiler {
  compile(
    intent: ParsedIntent,
    matches: CapabilityMatch[],
    response: CompiledResponse
  ): OpportunityBrief {
    const relevantCapabilities = matches.map((match) => ({
      name: match.capability.name,
      sourceUrl: match.evidence.sourceUrl,
      supportedClaim: match.evidence.supportedClaim
    }));
    const questionsAspenShouldAskNext = this.questionsFor(intent);
    const mission = `${response.title}: ${response.summary}`;

    return {
      mission,
      clientProfile: {
        organisationType: intent.organisationType,
        population: intent.population,
        geography: intent.geography,
        operatingEnvironment: intent.operatingEnvironment
      },
      needAreas: unique([...intent.explicitNeeds, ...intent.interpretedNeeds]).slice(0, 10),
      relevantCapabilities,
      questionsAspenShouldAskNext,
      sourceRequirement: intent.sourceRequest,
      markdown: this.toMarkdown(
        mission,
        intent,
        relevantCapabilities,
        questionsAspenShouldAskNext
      )
    };
  }

  private questionsFor(intent: ParsedIntent): string[] {
    return unique([
      "Which locations and populations are in scope first?",
      "What current clinical capacity, partners and referral pathways already exist?",
      "Which needs are urgent, and which can be phased?",
      "What permissions, data rules and operating constraints apply?",
      intent.population === "needs human confirmation"
        ? "What is the affected population or workforce size?"
        : "",
      intent.geography === "needs human confirmation"
        ? "Which countries, regions or sites are involved?"
        : ""
    ].filter(Boolean));
  }

  private toMarkdown(
    mission: string,
    intent: ParsedIntent,
    relevantCapabilities: OpportunityBrief["relevantCapabilities"],
    questions: string[]
  ): string {
    const capabilities = relevantCapabilities
      .map((item) => `- ${item.name}: ${item.sourceUrl}`)
      .join("\n");
    const questionList = questions.map((question) => `- ${question}`).join("\n");
    const needs = unique([...intent.explicitNeeds, ...intent.interpretedNeeds])
      .map((need) => `- ${need}`)
      .join("\n");

    return [
      "## Mission",
      mission,
      "",
      "## Client profile",
      `- Organisation type: ${intent.organisationType}`,
      `- Population: ${intent.population}`,
      `- Geography: ${intent.geography}`,
      `- Operating environment: ${intent.operatingEnvironment.join(", ") || "needs human confirmation"}`,
      "",
      "## Need areas",
      needs,
      "",
      "## Relevant Aspen capabilities",
      capabilities,
      "",
      "## Questions Aspen should ask next",
      questionList,
      "",
      "## Source requirement",
      intent.sourceRequest
    ].join("\n");
  }
}
