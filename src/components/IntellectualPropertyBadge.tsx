import {
  intellectualPropertyBadgeLabels,
  intellectualPropertyStatus
} from "../config/intellectualProperty";

interface TrademarkedMarkProps {
  uppercase?: boolean;
}

export function TrademarkedMark({ uppercase = false }: TrademarkedMarkProps) {
  const markName = uppercase
    ? intellectualPropertyStatus.markName.toUpperCase()
    : intellectualPropertyStatus.markName;

  return (
    <span className="trademarked-mark">
      {markName}
      {intellectualPropertyStatus.useTrademarkSymbol ? (
        <sup className="trademark-symbol" aria-label="trademark">
          &trade;
        </sup>
      ) : null}
    </span>
  );
}

export function IntellectualPropertyBadge() {
  const labels = intellectualPropertyBadgeLabels();

  return (
    <div className="ip-badge" aria-label="Intellectual property status">
      <span>{labels[0]}</span>
      <span>
        <TrademarkedMark uppercase />
      </span>
      {intellectualPropertyStatus.patentPending === true ? (
        <span>PATENT PENDING</span>
      ) : null}
    </div>
  );
}
