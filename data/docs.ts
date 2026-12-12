/**
 * Public developer-docs manifest. Pairs each synced doc slug (see
 * `scripts/sync-content.ts`'s DOC_SOURCES) with a human title/description
 * for navigation and the /docs index. Content bodies are synced markdown,
 * not hand-written here.
 */

export interface DocEntry {
  slug: string;
  title: string;
  description: string;
  group: string;
}

export const docs: DocEntry[] = [
  {
    slug: "dev-integration-points",
    title: "Developer Integration Points (the venue map)",
    description:
      "The canonical inventory of every way your own code, team, or data can integrate with Facet — framework adapters, direct SDK calls, config-only ontology mapping, and external-source connectors — with a worked example for each.",
    group: "Getting started",
  },
  {
    slug: "ontology-mapping-decision-guide",
    title: "Ontology Mapping Decision Guide",
    description:
      "How to map your own objects/calls to Trace, Activity, Artifact, Resource and Lineage — read this first if your framework doesn't already structure that for you.",
    group: "Getting started",
  },
  {
    slug: "customer-runtime-integration",
    title: "Customer Runtime Integration Paths",
    description:
      "The four supported ways to get your own runtime data into Facet — framework adapter, programmatic SDK, config-only ontology mapping, and external-source connector — and how to choose between them.",
    group: "Getting started",
  },
  {
    slug: "glossary",
    title: "Glossary",
    description:
      "Plain-language definitions for every ontology and platform term used across these docs: Trace, Activity, Artifact, Resource, Lineage, and more.",
    group: "Getting started",
  },
  {
    slug: "artifact-type-mapping-guide",
    title: "Artifact Type Mapping",
    description:
      "Classifying your own outcome Artifacts as Decisions, Approvals, Policy Evaluations, Risk Assessments, and more, so Governance dashboards recognize them.",
    group: "Mapping & configuration",
  },
  {
    slug: "field-mapping-guide",
    title: "Field Mapping Guide",
    description:
      "Aliasing your own field names onto the canonical fields Governance, Analytics, and FinOps already expect — no code changes to your business logic required.",
    group: "Mapping & configuration",
  },
  {
    slug: "semantic-mapping-guide",
    title: "Semantic Mapping Guide",
    description:
      "Declaring business-meaning classifications (e.g. \"sensitive\", \"approver\", \"high-risk\") over data ADG has already observed.",
    group: "Mapping & configuration",
  },
  {
    slug: "ontology-mapping-config-guide",
    title: "Ontology Mapping Guide (config-only, no code)",
    description:
      "How to author, publish, and load a declarative ontology mapping spec so a raw record from your system — log line, DB row, webhook, batch export — maps onto Trace/Activity/Artifact/Resource/Lineage with zero code changes.",
    group: "Mapping & configuration",
  },
  {
    slug: "semantic-mapping-config-guide",
    title: "Semantic Mapping Guide (authoring rules)",
    description:
      "The practical, rule-authoring counterpart to the Semantic Mapping Guide above: declaring business-meaning classifications over already-observed data.",
    group: "Mapping & configuration",
  },
  {
    slug: "trace-naming-guide",
    title: "Trace Naming Guide",
    description:
      "How Trace.trace_name gets its value with zero code changes, what you can configure, and when you actually should.",
    group: "Mapping & configuration",
  },
  {
    slug: "data-redaction-and-dry-run-guide",
    title: "Data Redaction, Dry-Run & Config File",
    description:
      "Stop a specific field from ever leaving your process, verify your instrumentation completely offline before going live, and configure everything from one version-controllable file.",
    group: "Mapping & configuration",
  },
  {
    slug: "sdk-platform-compatibility-guide",
    title: "SDK & Platform Compatibility Guide",
    description:
      "Whether it's safe to upgrade your SDK independently of your platform tenant, what happens if they drift apart, and what (if anything) you need to do about it.",
    group: "Reference",
  },
  {
    slug: "ontology-layer",
    title: "Ontology Mapping Layer (architecture)",
    description:
      "How an arbitrary application maps its own raw runtime data onto the canonical ontology declaratively — zero code changes, zero framework dependency, zero business-semantics guessing by the platform.",
    group: "Reference",
  },
  {
    slug: "sandbox-kit-trial-walkthrough",
    title: "Sandbox Kit Trial Walkthrough",
    description:
      "End-to-end trial walkthrough: download the sandbox integration kit, issue a trial license, bootstrap a sample app against Facet, and verify the resulting intelligence report.",
    group: "Reference",
  },
  {
    slug: "langchain-integration-guide",
    title: "LangChain — Integration Guide",
    description: "Step-by-step developer guide for instrumenting a LangChain application.",
    group: "LangChain",
  },
  {
    slug: "openai-agents-integration-guide",
    title: "OpenAI Agents SDK — Integration Guide",
    description: "Step-by-step developer guide for instrumenting an OpenAI Agents SDK application.",
    group: "OpenAI Agents SDK",
  },
  {
    slug: "pydantic-ai-integration-guide",
    title: "Pydantic AI — Integration Guide",
    description: "Step-by-step developer guide for instrumenting a Pydantic AI application.",
    group: "Pydantic AI",
  },
  {
    slug: "strands-agents-integration-guide",
    title: "AWS Strands Agents — Integration Guide",
    description: "Step-by-step developer guide for instrumenting an AWS Strands Agents application.",
    group: "AWS Strands Agents",
  },
  {
    slug: "vercel-ai-integration-guide",
    title: "Vercel AI SDK — Integration Guide",
    description: "Step-by-step developer guide for instrumenting a Vercel AI SDK application.",
    group: "Vercel AI SDK",
  },
  {
    slug: "customer-api-guide",
    title: "REST API — Developer Guide",
    description:
      "Everything you need to build your own UI, dashboard, or automation directly against the REST API: auth, key scoping, pagination, rate limits, errors, and the OpenAPI contract for every endpoint.",
    group: "REST API & MCP",
  },
  {
    slug: "customer-mcp-guide",
    title: "MCP Server — Developer Guide",
    description:
      "Connect your own agent (LangGraph, CrewAI, a custom orchestrator, or anything else) to Facet's MCP server: the same data and API keys as the REST API, surfaced as MCP tools.",
    group: "REST API & MCP",
  },
  {
    slug: "versioning-and-deprecation-policy",
    title: "REST API Versioning & Deprecation Policy",
    description:
      "The contract: how breaking vs. non-breaking changes are defined, how deprecations are announced, and how long old versions stay supported.",
    group: "REST API & MCP",
  },
  {
    slug: "ide-coding-agent-telemetry-integration-guide",
    title: "IDE Coding-Agent Telemetry — Integration Guide",
    description:
      "Point Cursor's or Claude Code's own OpenTelemetry export at Facet — no SDK import required, just vendor-controlled telemetry configuration.",
    group: "IDE & coding agents",
  },
  {
    slug: "python-sdk-readme",
    title: "Python SDK (`adg`) — Reference",
    description:
      "Install, quickstart, and full adapter/transport/configuration reference for the Python SDK.",
    group: "SDKs",
  },
  {
    slug: "typescript-sdk-readme",
    title: "Node.js/TypeScript SDK (`@adg/sdk-node`) — Reference",
    description:
      "Install, quickstart, and full adapter/transport/configuration reference for the Node.js/TypeScript SDK — Vercel AI SDK, direct LLM client, and OTel GenAI adapters.",
    group: "SDKs",
  },
  {
    slug: "langdock-connector-guide",
    title: "External Source Connector — Langdock (reference implementation)",
    description:
      "A complete, runnable Path 4 connector: poll a third-party workflow API, map its runs to the Facet ontology, and push events — with no code running inside the source system at all.",
    group: "Connectors",
  },
];

export function getDoc(slug: string): DocEntry | undefined {
  return docs.find((d) => d.slug === slug);
}
