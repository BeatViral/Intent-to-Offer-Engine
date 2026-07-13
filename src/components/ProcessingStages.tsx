const stages = [
  "Understanding the mission",
  "Separating the needs",
  "Matching Aspen's capabilities",
  "Building the response"
];

interface ProcessingStagesProps {
  active: boolean;
}

export function ProcessingStages({ active }: ProcessingStagesProps) {
  if (!active) {
    return null;
  }

  return (
    <div className="processing" role="status" aria-live="polite">
      <div className="progress-line" aria-hidden="true">
        <span />
      </div>
      <ol>
        {stages.map((stage) => (
          <li key={stage}>{stage}</li>
        ))}
      </ol>
    </div>
  );
}
