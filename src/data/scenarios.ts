import type { Scenario } from "../types";

export const scenarios: Scenario[] = [
  {
    id: "humanitarian-health-emergency",
    label: "Humanitarian health emergency",
    prompt:
      "We have been asked to support a region where an infectious-disease outbreak has overwhelmed the health system. Some hospitals are still operating, but staffing, isolation capacity, supplies and referral pathways are breaking down. We may need temporary treatment facilities, clinical teams, infection-control support and help rebuilding local capability, but we do not yet know what must be deployed first or how long the response will last."
  },
  {
    id: "remote-complex-operation",
    label: "Remote complex operation",
    prompt:
      "We are preparing a major operation in a remote country with limited local healthcare. Around 1,200 staff and contractors may be spread across several difficult-to-reach sites. We need routine health issues managed without disrupting the operation, but we also need a credible response when somebody is seriously injured. We may need a clinic, virtual support, transport, local hospital agreements and medical evacuation, but the operating model has not been designed."
  },
  {
    id: "operational-medical-readiness",
    label: "Operational medical readiness",
    prompt:
      "We have several thousand personnel working across training locations and occasional deployments. Medical support has developed differently at each location, trauma readiness is inconsistent and retrieval arrangements depend too much on local relationships. We also need better rehabilitation and return-to-duty coordination. We know there are gaps, but we do not yet have one clear future medical model."
  },
  {
    id: "health-system-recovery",
    label: "Health-system recovery",
    prompt:
      "The immediate crisis is beginning to stabilise, but the local health system has lost staff, equipment and confidence. International teams are still providing emergency support, but that model cannot continue indefinitely. We need to restore primary and emergency care, train local clinicians, improve trauma capability and gradually hand services back, but there is no agreed recovery plan."
  },
  {
    id: "existing-mission-expansion",
    label: "Existing mission expansion",
    prompt:
      "An existing operation is expanding from two locations to six and the workforce will almost double. Several new sites are remote, night operations are increasing and the current health arrangements were designed for a much smaller mission. We need to understand what must change across routine care, occupational health, emergency response, transport, reporting and clinical oversight before the expansion begins."
  }
];

export const emptyMissionPrompt = "";
