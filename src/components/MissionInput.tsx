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
        <p className="eyebrow">WORKING DEMONSTRATION</p>
        <h2 id="demo-heading">NOW, WHAT IS KEEPING THE CLIENT UP AT NIGHT?</h2>
        <p>Choose a mission or describe another one.</p>
        <p className="notice">
          Uses Aspen's structured capability layer to discover the relevant
          response.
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
        <label htmlFor="mission-text">Describe the situation in your own words</label>
        <textarea
          id="mission-text"
          value={missionText}
          onChange={(event) => onMissionTextChange(event.target.value)}
          rows={9}
          placeholder="Describe the client mission, constraints and unknowns..."
        />
      </div>

      <div className="action-row">
        <button
          className="primary-button"
          type="button"
          onClick={onBuildResponse}
          disabled={isProcessing || !missionText.trim()}
        >
          BUILD THE ASPEN RESPONSE
        </button>
      </div>
    </div>
  );
}
