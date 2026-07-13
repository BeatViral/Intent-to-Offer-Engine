interface HeroProps {
  onSeeItWork: () => void;
}

export function Hero({ onSeeItWork }: HeroProps) {
  return (
    <header className="hero">
      <div className="hero-horizon" aria-hidden="true" />
      <div className="section-inner hero-inner">
        <p className="concept-label">Aspen Medical - Independent Concept Demonstration</p>
        <p className="eyebrow">ASPEN MISSION RESPONSE ENGINE</p>
        <p className="supporting-line">Powered by the Intent-to-Offer Engine</p>
        <h1>
          ASPEN IS NOW PREPARED FOR HOW ORGANISATIONS ARE STARTING TO BUY WITH
          AI - TODAY AND INTO THE FUTURE
        </h1>
        <p className="hero-copy">
          A client describes the mission.
          <span>The engine shapes the clearest Aspen response.</span>
        </p>
        <div className="transformation" aria-label="Core transformation">
          <span>MESSY MISSION IN.</span>
          <span>CLEAR ASPEN RESPONSE OUT.</span>
        </div>
        <button className="primary-button" type="button" onClick={onSeeItWork}>
          SEE IT WORK
        </button>
      </div>
    </header>
  );
}
