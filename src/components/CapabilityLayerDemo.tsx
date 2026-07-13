import type { CapabilityLayerResult } from "../types";

const layerStages = [
  "Reading Aspen's public information",
  "Keeping the evidence attached",
  "Marking what Aspen must confirm",
  "Preparing the answer for people and AI systems"
];

interface CapabilityLayerDemoProps {
  capabilityLayer: CapabilityLayerResult;
  isStructuring: boolean;
  capabilityBuilt: boolean;
  onBuildLayer: () => void;
  onTestMission: () => void;
}

export function CapabilityLayerDemo({
  capabilityLayer,
  isStructuring,
  capabilityBuilt,
  onBuildLayer,
  onTestMission
}: CapabilityLayerDemoProps) {
  const sources = capabilityLayer.diagnostic.publicSourceAreas.slice(0, 10);

  return (
    <div className="capability-layer-shell">
      <div className="layer-heading">
        <p className="eyebrow">STEP 1</p>
        <h2 id="capability-heading">TURN ASPEN'S WEBSITE INTO CLEAR ANSWERS.</h2>
        <p>
          The engine reads Aspen's public capability information and keeps the
          supporting evidence attached.
        </p>
        <p className="notice">Demonstration using curated public Aspen information.</p>
      </div>

      <div className="source-flow" aria-label="Product workflow">
        <span>ASPEN WEBSITE</span>
        <span>CLEAR ASPEN CAPABILITIES</span>
        <span>AGENT-READY ANSWER</span>
        <span>BUYER ASKS AI</span>
        <span>ENGINE MATCHES ASPEN</span>
        <span>AI SHOWS ASPEN'S RESPONSE</span>
      </div>

      <div className="source-list" aria-label="Aspen public information areas">
        {sources.map((source) => (
          <span key={source.sourceUrl}>{source.name}</span>
        ))}
      </div>

      <button
        className="primary-button"
        type="button"
        onClick={onBuildLayer}
        disabled={isStructuring}
      >
        BUILD THE ASPEN ANSWER LAYER
      </button>

      {isStructuring ? (
        <div className="processing layer-processing" role="status" aria-live="polite">
          <div className="progress-line" aria-hidden="true">
            <span />
          </div>
          <ol>
            {layerStages.map((stage) => (
              <li key={stage}>{stage}</li>
            ))}
          </ol>
        </div>
      ) : null}

      {capabilityBuilt ? (
        <div className="layer-result" aria-live="polite">
          <div>
            <h2>ASPEN'S INFORMATION IS READY FOR AI TO UNDERSTAND.</h2>
            <p>
              Each capability is now clear, evidence-backed and bounded by what
              Aspen must confirm.
            </p>
          </div>

          <div className="layer-examples">
            {capabilityLayer.examples.map((example) => (
              <div className="layer-example-row" key={example.capabilityId}>
                <div>
                  <h3>{example.name}</h3>
                  <p>{example.purpose}</p>
                </div>
                <div>
                  <span className="row-label">Evidence</span>
                  <a href={example.sourceUrl} target="_blank" rel="noreferrer">
                    {example.evidenceLabel}
                  </a>
                </div>
                <div>
                  <span className="row-label">Relevant when</span>
                  <p>{example.relevantWhen}</p>
                </div>
                <div>
                  <span className="row-label">Aspen must confirm</span>
                  <p>{example.aspenMustConfirm}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="secondary-button" type="button" onClick={onTestMission}>
            NOW LET A BUYER ASK AI
          </button>
        </div>
      ) : null}
    </div>
  );
}
