# Aspen Mission Response Engine

Independent concept demonstration powered by the Intent-to-Offer Engine.

## Product Concept

The demo turns a messy client mission into a clearer Aspen response path:

1. structure curated public Aspen source areas into a capability layer;
2. understand the client mission;
3. separate needs, constraints and unknowns;
4. match public Aspen capability evidence;
5. compile a buyer-specific response;
6. publish an agent-ready response for approved digital systems;
7. create a qualified opportunity brief;
8. preserve a human-readable and machine-readable record.

This is not an official Aspen Medical product, proposal or representation.

## Deterministic Demonstration

The application does not call an external AI API. It uses deterministic TypeScript modules:

- `IntentParser`
- `MissionDecomposer`
- `CapabilityMatcher`
- `EvidenceValidator`
- `WebsiteDiagnostic`
- `CapabilityStructurer`
- `ResponseCompiler`
- `OpportunityCompiler`
- `StructuredPublisher`

Each module is isolated so a future language-model interpreter could be added without rewriting the response, evidence or publishing layers.

## Evidence Model

Capabilities are stored locally in `src/data/aspenCapabilities.ts` and mirrored for public agent access in `public/agent/aspen-capabilities.json`.

Every visible capability match keeps claim-level evidence:

- capability ID;
- client need addressed;
- supported claim;
- official URL;
- evidence scope;
- limitation;
- confirmation requirement.

Official public source areas used:

- https://www.aspenmedical.com/our-capabilities
- https://www.aspenmedical.com/sectors/humanitarian-and-crisis-response
- https://www.aspenmedical.com/sectors/defence-and-national-security
- https://www.aspenmedical.com/sectors/energy-and-resources
- https://www.aspenmedical.com/digital-health/virtual-care
- https://www.aspenmedical.com/health-services/primary-healthcare
- https://www.aspenmedical.com/health-services/occupational-health
- https://www.aspenmedical.com/health-services/retrieval-medicine
- https://www.aspenmedical.com/about/clinical-governance
- https://www.aspenmedical.com/health-technology/vitaport
- https://www.aspenmedical.com/health-services/training
- https://www.aspenmedical.com/health-infrastructure/health-infrastructure
- https://www.aspenmedical.com/health-infrastructure/health-logistics
- https://www.aspenmedical.com/regions/australia

## Scenarios

The working demo includes five preset missions and a custom input:

- humanitarian health emergency;
- remote complex operation;
- operational medical readiness;
- health-system recovery;
- existing mission expansion;
- describe another mission.

The presets and custom input use the same engine.

## Public Structured Files

- `public/agent/aspen-capabilities.json`
- `public/agent/diagnostic-summary.json`
- `public/agent/sample-responses.json`
- `public/robots.txt`
- `public/sitemap.xml`

Use `SITE_URL` or `VITE_SITE_URL` with `npm run sitemap` to rewrite sitemap and robots files for a different hosted URL.

## Local Development

```bash
npm install
npm run dev
```

## Validation

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## GitHub Pages

The default Vite base path is `/Intent-to-Offer-Engine/`, matching the target repository path.

Build for GitHub Pages:

```bash
npm run build
```

Publish the `dist/` output using a GitHub Pages workflow or the repository Pages settings. If the repository name changes, set:

```bash
VITE_BASE_PATH=/new-repository-name/
SITE_URL=https://beatviral.github.io/new-repository-name/
npm run sitemap
npm run build
```

## Vercel

Vercel should build with:

```bash
npm run build
```

Set `VITE_BASE_PATH=/` for Vercel if needed. No server functions or credentials are required.

## Limitations

- No Aspen system was accessed or modified.
- No runtime scraping is performed.
- No external AI API is required.
- No medical advice is provided.
- No price, staffing commitment, mobilisation time, accreditation, clinical outcome, availability or contractual term is invented.
- All generated responses are concept outputs requiring Aspen review.

## Real Implementation Path

A production Aspen implementation could connect the same interfaces to approved internal capability data, CRM records, secure client intake, proposal workflows and authorised publishing systems while keeping the evidence and confirmation rules intact.

Agent-ready publishing is a core stage of the concept. It does not guarantee
selection or recommendation by any AI system; it is designed to improve
understanding, comparison and routing by approved agents and procurement
systems.
