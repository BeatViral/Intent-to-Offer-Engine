import { describe, expect, it } from "vitest";
import {
  formatTrademarkName,
  intellectualPropertyBadgeLabels,
  intellectualPropertyStatus
} from "../config/intellectualProperty";

describe("intellectual property branding", () => {
  it("keeps patent pending hidden in the current public build", () => {
    expect(intellectualPropertyStatus.patentPending).toBe(false);
    expect(intellectualPropertyBadgeLabels()).not.toContain("PATENT PENDING");
  });

  it("renders patent pending only when the status is enabled", () => {
    const labels = intellectualPropertyBadgeLabels({
      ...intellectualPropertyStatus,
      patentPending: true
    });

    expect(labels).toContain("PATENT PENDING");
  });

  it("formats the mark with the trademark symbol", () => {
    expect(formatTrademarkName()).toBe("Intent-to-Offer Engine\u2122");
    expect(formatTrademarkName(intellectualPropertyStatus, { uppercase: true })).toBe(
      "INTENT-TO-OFFER ENGINE\u2122"
    );
  });
});
