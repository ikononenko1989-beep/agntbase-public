# Agntbase

Agntbase is a public reference kit for making businesses easier for AI systems and agents to understand.

The idea is simple: a website can be clear to people and still be ambiguous to machines. Agntbase focuses on the missing machine-readable layer around official facts, proof, source priority, freshness, and safe action boundaries.

This repository is the public, sanitized slice of the work. It does not contain the private Control Room app, client reports, outreach data, production configuration, or internal operating history.

## What This Repo Contains

```text
schema/
  agntbase-profile.schema.json       Machine-readable profile schema
examples/
  company-profile.json               Example public source-of-truth profile
  agent-source-map.json              Example official/third-party source policy
  ai-visibility-benchmark.json       Example benchmark result shape
  agent-action-policy.json           Example safe action boundaries
docs/
  architecture.md                    How the public layer fits together
  public-roadmap.md                  Near-term public roadmap
scripts/
  validate-examples.mjs              Lightweight local validator
```

## Why This Exists

AI answers often mix official pages, old third-party summaries, marketplace listings, reviews, and scraped fragments. Humans can usually tell which source is more trustworthy. Agents need that context made explicit.

Agntbase treats the business as the publisher of a source layer:

- official facts about the entity, products, services, locations, and policies;
- evidence and proof links for claims agents may repeat;
- source priority rules when public sources conflict;
- freshness timestamps and review status;
- action rules for what an agent may prepare, route, or refuse without human confirmation.

The goal is not to trick AI systems or guarantee visibility. The goal is to reduce ambiguity and make machine interpretation safer and more auditable.

## Relationship To Agent Commerce

This repo pairs with the smaller open-source schema kit:

[agntbase-agent-commerce-layer](https://github.com/ikononenko1989-beep/agntbase-agent-commerce-layer)

That project focuses on product facts, claim ledgers, proof indexes, marketplace consistency, and safe commerce actions. This repo presents the broader source-of-truth layer around a business.

## Quick Start

```bash
npm install
npm test
```

Validate the bundled examples:

```bash
node scripts/validate-examples.mjs
```

Validate one profile:

```bash
node scripts/validate-examples.mjs examples/company-profile.json
```

## Status

Early public reference. The private Agntbase product is broader than this repository. This repo is intentionally small so the public concepts can be inspected, copied, discussed, and improved without exposing private client work.

## Safety Position

Agntbase uses conservative defaults:

- do not invent pricing, availability, compliance, certification, legal, medical, warranty, or performance claims;
- do not treat third-party summaries as canonical when they conflict with owner-approved sources;
- do not submit private data, place orders, sign contracts, or complete payments without explicit human confirmation;
- route stale, unsupported, regulated, or high-risk claims to human review;
- record uncertainty instead of hiding it.

## License

MIT
