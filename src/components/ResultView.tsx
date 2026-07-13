import type { EngineResult } from "../types";

type ViewMode = "client" | "team";

interface ResultViewProps {
  result: EngineResult;
  viewMode: ViewMode;
  structuredOpen: boolean;
  onViewModeChange: (mode: ViewMode) => void;
  onCreateOpportunity: () => void;
  onStructuredOpenChange: (open: boolean) => void;
}

export function ResultView({
  result,
  viewMode,
  structuredOpen,
  onViewModeChange,
  onCreateOpportunity,
  onStructuredOpenChange
}: ResultViewProps) {
  return (
    <div className="section-inner result-wrap">
      <div className="view-switch" role="group" aria-label="Result view">
        <button
          type="button"
          aria-pressed={viewMode === "client"}
          onClick={() => onViewModeChange("client")}
        >
          CLIENT VIEW
        </button>
        <button
          type="button"
          aria-pressed={viewMode === "team"}
          onClick={() => onViewModeChange("team")}
        >
          ASPEN TEAM VIEW
        </button>
      </div>

      {viewMode === "client" ? (
        <ClientView
          result={result}
          structuredOpen={structuredOpen}
          onCreateOpportunity={onCreateOpportunity}
          onStructuredOpenChange={onStructuredOpenChange}
        />
      ) : (
        <TeamView result={result} />
      )}
    </div>
  );
}

interface ClientViewProps {
  result: EngineResult;
  structuredOpen: boolean;
  onCreateOpportunity: () => void;
  onStructuredOpenChange: (open: boolean) => void;
}

function ClientView({
  result,
  structuredOpen,
  onCreateOpportunity,
  onStructuredOpenChange
}: ClientViewProps) {
  const needs = [
    ...result.parsedIntent.explicitNeeds,
    ...result.parsedIntent.interpretedNeeds
  ];

  return (
    <div className="result-linear">
      <section className="result-block" aria-labelledby="client-needs">
        <p className="notice">Engine interpretation - requires review.</p>
        <h2 id="client-needs">1. WHAT THE CLIENT NEEDS</h2>
        <p className="mission-summary">
          {result.parsedIntent.missionObjectives.join(". ")}.
        </p>
        <div className="need-list">
          {needs.slice(0, 8).map((need) => (
            <span key={need}>{need}</span>
          ))}
        </div>
        <h3>Still unclear</h3>
        <ul className="compact-list">
          {result.parsedIntent.missingInformation.slice(0, 7).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="result-block" aria-labelledby="aspen-response">
        <h2 id="aspen-response">2. THE ASPEN RESPONSE</h2>
        <h3 className="response-title">{result.response.title}</h3>
        <p className="layer-built-line">
          Built from Aspen capability records supported by public evidence.
        </p>
        <p className="notice">{result.response.titleDisclaimer}</p>
        <p>{result.response.summary}</p>
        <div className="stage-list">
          {result.response.stages.map((stage) => (
            <div className="stage-row" key={`${stage.stage}-${stage.capabilityId}`}>
              <span>{stage.stage}</span>
              <strong>{stage.componentTitle}</strong>
              <p>{stage.clientNeed}</p>
            </div>
          ))}
        </div>
      </section>

      <AgentReadyPublishing
        result={result}
        structuredOpen={structuredOpen}
        onStructuredOpenChange={onStructuredOpenChange}
      />

      <section className="result-block" aria-labelledby="matches-aspen">
        <h2 id="matches-aspen">3. WHY THIS MATCHES ASPEN</h2>
        <CapabilityRows result={result} />
      </section>

      <section className="result-block" aria-labelledby="aspen-confirm">
        <h2 id="aspen-confirm">4. ASPEN MUST CONFIRM</h2>
        <ul className="compact-list columns">
          {result.response.confirmationRequirements.slice(0, 12).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <button className="primary-button" type="button" onClick={onCreateOpportunity}>
          CREATE QUALIFIED OPPORTUNITY
        </button>
      </section>
    </div>
  );
}

function AgentReadyPublishing({
  result,
  structuredOpen,
  onStructuredOpenChange
}: {
  result: EngineResult;
  structuredOpen: boolean;
  onStructuredOpenChange: (open: boolean) => void;
}) {
  return (
    <section className="result-block agent-ready-block" aria-labelledby="agent-ready">
      <h2 id="agent-ready">READY FOR PEOPLE. READY FOR DIGITAL SYSTEMS.</h2>
      <p className="mission-summary">
        The same Aspen response is published in a clear format that people,
        approved AI agents and procurement systems can understand.
      </p>

      <div className="publishing-outputs" aria-label="Published outputs">
        <div>
          <h3>Human response</h3>
          <p>A clear Aspen solution for the client.</p>
        </div>
        <div>
          <h3>Agent-ready response</h3>
          <p>A structured, evidence-linked version of the same solution.</p>
        </div>
        <div>
          <h3>Qualified opportunity</h3>
          <p>A complete enquiry Aspen can review and act on.</p>
        </div>
      </div>

      <button
        className="secondary-button"
        type="button"
        onClick={() => onStructuredOpenChange(!structuredOpen)}
        aria-expanded={structuredOpen}
        aria-controls="agent-ready-record"
      >
        VIEW AGENT-READY RESPONSE
      </button>

      {structuredOpen ? (
        <div className="structured-record" id="agent-ready-record">
          <p className="notice">
            Agent-ready concept record — designed to improve understanding,
            comparison and routing by approved digital systems.
          </p>
          <div className="agent-record-grid">
            <div>
              <h3>Structured JSON</h3>
              <pre>
                <code>{JSON.stringify(result.structuredRecord, null, 2)}</code>
              </pre>
            </div>
            <div>
              <h3>JSON-LD</h3>
              <pre>
                <code>{JSON.stringify(result.structuredRecord.jsonLd, null, 2)}</code>
              </pre>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function CapabilityRows({ result }: { result: EngineResult }) {
  return (
    <div className="capability-table">
      {result.matches.map((match) => (
        <div className="capability-row" key={match.capability.id}>
          <div>
            <span className="row-label">Client need</span>
            <strong>{match.clientNeed}</strong>
          </div>
          <div>
            <span className="row-label">Aspen capability</span>
            <strong>{match.capability.name}</strong>
          </div>
          <div>
            <span className="row-label">Match reason</span>
            <p>{match.reason}</p>
          </div>
          <div>
            <span className="status-pill">Supported by public Aspen information</span>
            <a href={match.evidence.sourceUrl} target="_blank" rel="noreferrer">
              View source
            </a>
          </div>
          <details>
            <summary>Why this matched</summary>
            <ul>
              {match.whyMatched.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>{match.evidence.evidenceScope}</p>
          </details>
        </div>
      ))}
    </div>
  );
}

function TeamView({ result }: { result: EngineResult }) {
  return (
    <div className="result-linear team-view">
      <section className="result-block" aria-labelledby="team-request">
        <h2 id="team-request">Original client request</h2>
        <p>{result.parsedIntent.sourceRequest}</p>
      </section>

      <section className="result-block" aria-labelledby="team-needs">
        <h2 id="team-needs">Needs and constraints</h2>
        <div className="team-grid">
          <InfoList title="Explicit needs" items={result.parsedIntent.explicitNeeds} />
          <InfoList title="Interpreted needs" items={result.parsedIntent.interpretedNeeds} />
          <InfoList title="Operational constraints" items={result.parsedIntent.operatingConstraints} />
          <InfoList title="Missing information" items={result.parsedIntent.missingInformation.slice(0, 8)} />
        </div>
      </section>

      <section className="result-block" aria-labelledby="team-workstreams">
        <h2 id="team-workstreams">Mission workstreams</h2>
        <div className="workstream-list">
          {result.workstreams.map((workstream) => (
            <div key={workstream.id}>
              <strong>{workstream.label}</strong>
              <span>{workstream.kind}</span>
              <p>{workstream.rationale}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="result-block" aria-labelledby="team-source-layer">
        <h2 id="team-source-layer">Source capability layer</h2>
        <SourceCapabilityLayer result={result} />
      </section>

      <section className="result-block" aria-labelledby="team-capabilities">
        <h2 id="team-capabilities">Matched capabilities and evidence</h2>
        <CapabilityRows result={result} />
      </section>

      <section className="result-block" aria-labelledby="team-brief">
        <h2 id="team-brief">Draft opportunity brief</h2>
        <pre className="brief-preview">
          <code>{result.opportunity.markdown}</code>
        </pre>
      </section>
    </div>
  );
}

function SourceCapabilityLayer({ result }: { result: EngineResult }) {
  const capabilityRecordsUsed = result.matches.map((match) => match.capability.name);
  const officialSourcesUsed = result.matches.map((match) => match.evidence.sourceTitle);
  const clientNeedsMatched = result.matches.map((match) => match.clientNeed);
  const limitationsRetained = result.matches.map((match) => match.limitation);

  return (
    <div className="source-layer-grid">
      <InfoList title="Capability records used" items={capabilityRecordsUsed} />
      <InfoList title="Official sources used" items={officialSourcesUsed} />
      <InfoList title="Client needs matched" items={clientNeedsMatched} />
      <InfoList title="Limitations retained" items={limitationsRetained} />
      <InfoList
        title="Unsupported requests"
        items={result.parsedIntent.unsupportedRequirements}
      />
      <InfoList
        title="Aspen confirmation required"
        items={result.response.confirmationRequirements.slice(0, 6)}
      />
    </div>
  );
}

function InfoList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="info-list">
      <h3>{title}</h3>
      {items.length > 0 ? (
        <ul>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p>None identified.</p>
      )}
    </div>
  );
}
