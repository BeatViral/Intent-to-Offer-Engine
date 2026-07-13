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
        <h1>ASPEN CAN BE UNDERSTOOD WHEN BUYERS ASK AI</h1>
        <p className="hero-copy">
          The <TrademarkedMark /> turns Aspen's published capabilities into
          clear, evidence-backed answers that people and approved AI systems can
          understand.
        </p>
        <ol className="plain-steps" aria-label="Simple product flow">
          <li>
            <span>1</span>
            Aspen's website explains what Aspen can do.
          </li>
          <li>
            <span>2</span>
            A buyer asks AI for help.
          </li>
          <li>
            <span>3</span>
            The engine matches Aspen and creates a clear response.
          </li>
        </ol>
        <div className="transformation" aria-label="Core transformation">
          <span>ASPEN INFORMATION IN. CLEAR ANSWER OUT.</span>
          <span>BUYER QUESTION IN. ASPEN RESPONSE OUT.</span>
        </div>
        <button className="primary-button" type="button" onClick={onSeeItWork}>
          SEE IT WORK
        </button>
      </div>
    </header>
  );
}
