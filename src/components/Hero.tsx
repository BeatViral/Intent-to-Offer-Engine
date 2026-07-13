import {
  IntellectualPropertyBadge,
  TrademarkedMark
} from "./IntellectualPropertyBadge";

interface HeroProps {
  onSeeItWork: () => void;
}

export function Hero({ onSeeItWork }: HeroProps) {
  return (
    <header className="hero">
      <div className="hero-horizon" aria-hidden="true" />
      <div className="section-inner hero-inner">
        <p className="concept-label">Aspen Medical - Independent Concept Demonstration</p>
        <div className="product-heading-row">
          <p className="eyebrow">ASPEN MISSION RESPONSE ENGINE</p>
          <IntellectualPropertyBadge />
        </div>
        <p className="supporting-line">
          Powered by the <TrademarkedMark />
        </p>
        <h1>
          ASPEN IS NOW PREPARED FOR HOW ORGANISATIONS ARE STARTING TO BUY WITH
          AI - TODAY AND INTO THE FUTURE
        </h1>
        <p className="hero-copy">
          We structure what Aspen already publishes, turn each messy client
          request into Aspen's clearest response, and publish that response for
          people, approved agents and procurement systems.
        </p>
        <div className="transformation" aria-label="Core transformation">
          <span>WEBSITE IN. AGENT-READY ASPEN OUT.</span>
          <span>MESSY BUYER REQUEST IN. CLEAR ASPEN RESPONSE OUT.</span>
        </div>
        <button className="primary-button" type="button" onClick={onSeeItWork}>
          SEE IT WORK
        </button>
      </div>
    </header>
  );
}
