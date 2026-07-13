import { useRef, useState } from "react";
import { Hero } from "./components/Hero";
import { MissionInput } from "./components/MissionInput";
import { OpportunityPanel } from "./components/OpportunityPanel";
import { ProcessingStages } from "./components/ProcessingStages";
import { ResultView } from "./components/ResultView";
import { scenarios } from "./data/scenarios";
import { createMissionResponse } from "./engine";
import type { EngineResult, ScenarioId } from "./types";

type ViewMode = "client" | "team";

const defaultScenario = scenarios[0];

function App() {
  const demoRef = useRef<HTMLElement | null>(null);
  const resultRef = useRef<HTMLElement | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<ScenarioId>(
    defaultScenario.id
  );
  const [missionText, setMissionText] = useState(defaultScenario.prompt);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<EngineResult | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("client");
  const [opportunityOpen, setOpportunityOpen] = useState(false);
  const [structuredOpen, setStructuredOpen] = useState(false);

  const scrollToDemo = () => {
    demoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToResult = () => {
    window.setTimeout(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  };

  const handleScenarioSelect = (scenarioId: ScenarioId) => {
    if (scenarioId === "custom") {
      setSelectedScenario("custom");
      setMissionText("");
      setResult(null);
      setOpportunityOpen(false);
      window.setTimeout(() => {
        document.getElementById("mission-text")?.focus();
      }, 20);
      return;
    }

    const nextScenario = scenarios.find((scenario) => scenario.id === scenarioId);
    if (!nextScenario) {
      return;
    }

    setSelectedScenario(nextScenario.id);
    setMissionText(nextScenario.prompt);
    setResult(null);
    setOpportunityOpen(false);
    setStructuredOpen(false);
  };

  const handleBuildResponse = () => {
    if (!missionText.trim()) {
      document.getElementById("mission-text")?.focus();
      return;
    }

    setIsProcessing(true);
    setResult(null);
    setOpportunityOpen(false);
    setStructuredOpen(false);

    window.setTimeout(() => {
      const nextResult = createMissionResponse(
        missionText,
        selectedScenario
      );
      setResult(nextResult);
      setIsProcessing(false);
      scrollToResult();
    }, 1200);
  };

  const handleStartAgain = () => {
    setSelectedScenario(defaultScenario.id);
    setMissionText(defaultScenario.prompt);
    setResult(null);
    setOpportunityOpen(false);
    setStructuredOpen(false);
    setViewMode("client");
    scrollToDemo();
  };

  const downloadStructuredRecord = () => {
    if (!result) {
      return;
    }

    const payload = JSON.stringify(result.structuredRecord, null, 2);
    const blob = new Blob([payload], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${result.structuredRecord.recordId}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="app">
      <Hero onSeeItWork={scrollToDemo} />

      <main>
        <section className="demo-section" ref={demoRef} aria-labelledby="demo-heading">
          <div className="section-inner">
            <MissionInput
              missionText={missionText}
              selectedScenario={selectedScenario}
              onMissionTextChange={setMissionText}
              onScenarioSelect={handleScenarioSelect}
              onBuildResponse={handleBuildResponse}
              isProcessing={isProcessing}
            />
            <ProcessingStages active={isProcessing} />
          </div>
        </section>

        <section className="result-section" ref={resultRef} aria-live="polite">
          {result ? (
            <>
              <ResultView
                result={result}
                viewMode={viewMode}
                structuredOpen={structuredOpen}
                onViewModeChange={setViewMode}
                onCreateOpportunity={() => setOpportunityOpen(true)}
                onStructuredOpenChange={setStructuredOpen}
              />
              {opportunityOpen ? (
                <OpportunityPanel
                  opportunity={result.opportunity}
                  onDownloadStructuredRecord={downloadStructuredRecord}
                  onStartAgain={handleStartAgain}
                />
              ) : null}
            </>
          ) : null}
        </section>

        <section className="uses-section" aria-labelledby="uses-heading">
          <div className="section-inner">
            <p className="eyebrow">ONE ENGINE. MANY ENTRY POINTS.</p>
            <h2 id="uses-heading">ONE ENGINE. ACROSS ASPEN.</h2>
            <p className="section-lead">
              The same engine can sit wherever a client need first appears.
            </p>
            <div className="use-lines">
              {[
                ["Website enquiries", "Turns an unclear need into a qualified opportunity."],
                ["Tender and RFP intake", "Turns long requirements into a clear mission brief."],
                ["Aspen team workspace", "Helps teams shape a response from supported capabilities."],
                ["Existing client requests", "Understands changing missions, locations and operating needs."],
                ["Secure client portal", "Gives clients a clearer way to begin new requirements."],
                ["CRM and proposal handover", "Moves the opportunity into Aspen's workflow."],
                ["Procurement and approved-agent access", "Publishes structured records for approved systems."]
              ].map(([title, text]) => (
                <div className="use-line" key={title}>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="final-section" aria-labelledby="final-heading">
          <div className="section-inner">
            <h2 id="final-heading">
              TODAY, COMPANIES PUBLISH WEB PAGES.
              <span>TOMORROW, THEY PUBLISH ANSWERS.</span>
            </h2>
            <p>When a client describes the mission, Aspen can respond with clarity.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="section-inner">
          <p>
            This independent concept demonstration uses publicly available Aspen
            Medical information. It is not an official Aspen Medical product,
            proposal or representation.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
