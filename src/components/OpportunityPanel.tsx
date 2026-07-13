import { useState } from "react";
import type { OpportunityBrief } from "../types";

interface OpportunityPanelProps {
  opportunity: OpportunityBrief;
  onDownloadStructuredRecord: () => void;
  onStartAgain: () => void;
}

export function OpportunityPanel({
  opportunity,
  onDownloadStructuredRecord,
  onStartAgain
}: OpportunityPanelProps) {
  const [copyStatus, setCopyStatus] = useState("Copy enquiry brief");

  const copyBrief = async () => {
    await navigator.clipboard.writeText(opportunity.markdown);
    setCopyStatus("Brief copied");
    window.setTimeout(() => setCopyStatus("Copy enquiry brief"), 1800);
  };

  return (
    <section className="section-inner opportunity" aria-labelledby="opportunity-heading">
      <p className="eyebrow">OPTIONAL HANDOFF</p>
      <h2 id="opportunity-heading">ENQUIRY FOR ASPEN</h2>
      <p className="notice">
        This is only a handoff for Aspen to review. The buyer intent remains
        the opportunity.
      </p>
      <p>{opportunity.mission}</p>

      <div className="opportunity-grid">
        <div>
          <h3>Buyer profile</h3>
          <ul>
            <li>{opportunity.clientProfile.organisationType}</li>
            <li>{opportunity.clientProfile.population}</li>
            <li>{opportunity.clientProfile.geography}</li>
            <li>
              {opportunity.clientProfile.operatingEnvironment.join(", ") ||
                "operating environment needs confirmation"}
            </li>
          </ul>
        </div>
        <div>
          <h3>What they need</h3>
          <ul>
            {opportunity.needAreas.map((need) => (
              <li key={need}>{need}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="opportunity-grid">
        <div>
          <h3>Aspen evidence</h3>
          <ul>
            {opportunity.relevantCapabilities.map((capability) => (
              <li key={capability.name}>
                <a href={capability.sourceUrl} target="_blank" rel="noreferrer">
                  {capability.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Questions for Aspen</h3>
          <ul>
            {opportunity.questionsAspenShouldAskNext.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="source-requirement">
        <h3>Original request</h3>
        <p>{opportunity.sourceRequirement}</p>
      </div>

      <div className="opportunity-actions">
        <button className="secondary-button" type="button" onClick={copyBrief}>
          {copyStatus}
        </button>
        <button
          className="secondary-button"
          type="button"
          onClick={onDownloadStructuredRecord}
        >
          Download agent-ready record
        </button>
        <button className="ghost-button" type="button" onClick={onStartAgain}>
          Start again
        </button>
      </div>
    </section>
  );
}
