export interface IntellectualPropertyStatus {
  inventor: string;
  markName: string;
  useTrademarkSymbol: boolean;
  patentPending: boolean;
  patentApplicationNumber: string;
}

export const intellectualPropertyStatus: IntellectualPropertyStatus = {
  inventor: "Mahmood Matloob",
  markName: "Intent-to-Offer Engine",
  useTrademarkSymbol: true,
  patentPending: false,
  patentApplicationNumber: ""
};

export const formatTrademarkName = (
  status: IntellectualPropertyStatus = intellectualPropertyStatus,
  options: { uppercase?: boolean } = {}
) => {
  const markName = options.uppercase ? status.markName.toUpperCase() : status.markName;
  const trademarkSymbol = status.useTrademarkSymbol ? "\u2122" : "";

  return `${markName}${trademarkSymbol}`;
};

export const intellectualPropertyBadgeLabels = (
  status: IntellectualPropertyStatus = intellectualPropertyStatus
) => [
  "ORIGINAL INVENTION",
  formatTrademarkName(status, { uppercase: true }),
  ...(status.patentPending === true ? ["PATENT PENDING"] : [])
];
