import { scenarios } from "../data/scenarios";
import type { ScenarioId } from "../types";

interface MissionInputProps {
  missionText: string;
  selectedScenario: ScenarioId;
  isProcessing: boolean;
  onMissionTextChange: (value: string) => void;
  onScenarioSelect: (scenarioId: ScenarioId) => void;
  onBuildResponse: () => void;
}

export function MissionInput({
  missionText,
  selectedScenario,
  isProcessing,
  onMissionTextChange,
  onScenarioSelect,
  onBuildResponse
}: MissionInputProps) {
  return (
    <div className="demo-shell">
      <div className="demo-heading">
        <p className="eyebrow">STEP 2</p>
        <h2 id="demo-heading">A BUYER ASKS AI FOR HELP.</h2>
        <p>This is the moment Aspen needs a clear answer.</p>
        <p className="notice">
          Choose a sample buyer request or write your own.
        </p>
      </div>

      <div className="scenario-grid" aria-label="Mission scenarios">
        {scenarios.map((scenario) => (
          <button
            className="scenario-button"
            type="button"
            key={scenario.id}
            aria-pressed={selectedScenario === scenario.id}
            onClick={() => onScenarioSelect(scenario.id)}
          >
            {scenario.label}
          </button>
        ))}
        <button
          className="scenario-button"
          type="button"
          aria-pressed={selectedScenario === "custom"}
          onClick={() => onScenarioSelect("custom")}
        >
          Describe another mission
        </button>
      </div>

      <div className="mission-field">
        <label htmlFor="mission-text">Buyer request</label>
        <textarea
          id="mission-text"
          value={missionText}
          onChange={(event) => onMissionTextChange(event.target.value)}
          rows={9}
          placeholder="Describe what the buyer needs, where they need help and what is still unclear..."
        />
      </div>

      <div className="action-row">
        <button
          className="primary-button"
          type="button"
          onClick={onBuildResponse}
          disabled={isProcessing || !missionText.trim()}
        >
          SHOW ASPEN'S RESPONSE
        </button>
      </div>
    </div>
  );
}
