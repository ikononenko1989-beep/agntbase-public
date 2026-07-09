# Public Architecture

Agntbase separates human-facing websites from the machine-readable source layer that agents can inspect before answering or acting.

## Layers

1. Human website

   The public pages people read: homepage, product pages, service pages, pricing, support, legal pages, location pages, and articles.

2. Machine-readable profile

   A compact JSON profile with official facts, canonical URLs, owner-approved claims, freshness, source priority, and review status.

3. Evidence and proof index

   Links to the documents, pages, certificates, policies, tests, or owner confirmations that support claims.

4. Source conflict map

   Rules for deciding what wins when official pages, social profiles, directories, marketplaces, AI summaries, or old public sources disagree.

5. Agent action policy

   Boundaries for what an agent may do: answer, quote, prepare checkout, route a request, require human review, or refuse unsafe action.

6. Benchmark output

   Prompt-and-answer captures that show how AI systems describe the business before and after source-layer improvements.

## Data Flow

```mermaid
flowchart LR
  A["Human website"] --> B["Machine-readable profile"]
  C["Official docs and policies"] --> B
  D["Proof index"] --> B
  E["Source conflict map"] --> B
  B --> F["AI answer checks"]
  B --> G["Agent action policy"]
  F --> H["Visibility benchmark"]
  G --> I["Human-confirmed next steps"]
```

## Conservative Defaults

The source layer should make uncertainty explicit. If a field is stale, unsupported, regulated, or business-critical, an agent should route to review instead of guessing.

The public examples in this repository use fictional companies and intentionally conservative policies.
