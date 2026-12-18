import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProductIcon } from "@/components/site/product-icon";
import { CardLinkFooter } from "@/components/site/card-link-footer";
import { products } from "@/data/products";

const PRINCIPLE_COLORS = [
  "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
];

const PRINCIPLES = [
  {
    title: "Capture once",
    body: "One canonical operational fact — Trace, Activity, Artifact, Resource, Lineage — observed from your AI system, regardless of framework.",
  },
  {
    title: "Project many times",
    body: "Governance, FinOps, Operational & Agent Intelligence and the rest are interpretations of the same captured facts — not separate re-instrumentation projects.",
  },
  {
    title: "Observe, never intervene",
    body: "Facet never blocks, enforces, approves or changes anything in your system. It observes, analyses, explains and notifies — people and your own controls decide.",
  },
];

const FRAMEWORKS = [
  "LangGraph",
  "LangChain",
  "OpenAI Agents SDK",
  "Semantic Kernel",
  "CrewAI",
  "Pydantic AI",
  "AWS Strands Agents",
  "Vercel AI SDK",
  "Custom orchestrators",
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_20%_-10%,theme(colors.indigo.500/0.18),transparent)]"
        />
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <Badge variant="secondary" className="mb-6 border-primary/30 bg-primary/10 text-primary">
            Patent-pending · AI Operational Intelligence (AIOI)
          </Badge>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            One captured fact.{" "}
            <span className="bg-gradient-to-r from-primary to-violet-500 bg-clip-text text-transparent">
              Six ways
            </span>{" "}
            to put it to work.
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">
            Facet observes any AI system — agentic or not, any framework, any
            domain — and builds one canonical fact plane from it. Governance,
            FinOps, Operational &amp; Agent Intelligence, AI Safety &amp; Oversight
            Intelligence, Risk &amp; Threat Intelligence and Executive
            Intelligence are all
            projections over those same facts, not separate integrations.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button render={<Link href="/fit" />} nativeButton={false} size="lg">
              Check your integration fit <ArrowRight className="ml-1 size-4" />
            </Button>
            <Button render={<Link href="/demo" />} nativeButton={false} size="lg" variant="outline">
              Try the live demo
            </Button>
            <Button render={<Link href="/products" />} nativeButton={false} size="lg" variant="ghost">
              Explore products
            </Button>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-border/60 bg-muted/20 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <div key={p.title}>
                <span
                  className={`mb-3 inline-flex size-9 items-center justify-center rounded-lg text-sm font-semibold ${PRINCIPLE_COLORS[i % PRINCIPLE_COLORS.length]}`}
                >
                  {i + 1}
                </span>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-2 text-base text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section id="products" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <p className="mb-2 text-sm font-semibold tracking-wide text-primary uppercase">
            Products
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Six products, one captured fact
          </h2>
          <p className="mt-3 text-muted-foreground">
            Each is sold and used independently by its own buyer — but every
            one is a configuration, not a re-integration.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <Link key={p.slug} href={`/products/${p.slug}`} className="group">
              <Card className="h-full border-border/60 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                <CardHeader className="flex flex-row items-start justify-between gap-2">
                  <ProductIcon icon={p.icon} color={p.color} />
                  {p.status === "meta" && (
                    <Badge variant="outline" className="border-indigo-500/30 bg-indigo-500/10 text-[10px] text-indigo-600 dark:text-indigo-400">
                      meta
                    </Badge>
                  )}
                </CardHeader>
                <CardContent className="flex flex-col">
                  <CardTitle className="mb-2 text-lg transition-colors group-hover:text-primary">{p.name}</CardTitle>
                  <p className="line-clamp-3 text-base text-muted-foreground">{p.tagline}</p>
                  <CardLinkFooter label="Explore product" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Ask Facet teaser */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-rose-500/20 bg-gradient-to-br from-rose-500/10 via-background to-background p-8 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Badge
                variant="outline"
                className="mb-3 border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400"
              >
                New &middot; Premium add-on &middot; opt-in
              </Badge>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Ask Facet: every fact, finally in plain English
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                A must-try layer on top of any domain you license — alert
                narration, a cross-domain digest, and &ldquo;explain this
                decision&rdquo; answers, delivered in the Slack, Teams or
                email channel you already watch. AI-driven output can make
                mistakes, so every sentence cites a specific fact Facet
                already captured — it is never a governed fact, and it never
                acts on your systems.
              </p>
            </div>
            <Button
              render={<Link href="/ask-facet" />}
              nativeButton={false}
              size="lg"
              className="shrink-0 bg-rose-600 text-white hover:bg-rose-600/90"
            >
              Meet Ask Facet <ArrowRight className="ml-1 size-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Honest labeling */}
      <section className="border-y border-border/60 bg-muted/20 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="mb-2 text-sm font-semibold tracking-wide text-primary uppercase">
            Honesty by design
          </p>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            We never call your code something it isn&apos;t
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="flex gap-3 rounded-lg border border-emerald-600/20 bg-emerald-600/5 p-4">
              <Check className="mt-0.5 size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <p className="text-base text-muted-foreground">
                A unit is labeled <strong className="text-foreground">&quot;agent&quot;</strong>{" "}
                only when your own framework genuinely exposes a first-class
                agent construct (e.g. the OpenAI Agents SDK&apos;s{" "}
                <code>agents.Agent</code>).
              </p>
            </div>
            <div className="flex gap-3 rounded-lg border border-destructive/20 bg-destructive/5 p-4">
              <X className="mt-0.5 size-5 shrink-0 text-destructive" />
              <p className="text-base text-muted-foreground">
                A plain node graph, a direct LLM call, or any framework without
                an agent concept is shown honestly as a{" "}
                <strong className="text-foreground">&quot;step&quot;</strong> or{" "}
                <strong className="text-foreground">&quot;execution unit&quot;</strong>{" "}
                — never a fabricated agent claim.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Framework coverage */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <p className="mb-2 text-sm font-semibold tracking-wide text-primary uppercase">
          Coverage
        </p>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Framework-agnostic by design
        </h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Facet treats everything customer-owned as opaque: no assumptions
          about your domain, state structure, naming conventions or code
          quality.
        </p>
        <div className="mt-8 flex flex-wrap gap-2">
          {FRAMEWORKS.map((f) => (
            <Badge
              key={f}
              variant="secondary"
              className="border-primary/20 bg-primary/5 px-3 py-1 text-sm font-normal text-foreground"
            >
              {f}
            </Badge>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border/60 bg-gradient-to-br from-primary via-primary to-violet-700 text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-4 py-16 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Not sure which products fit your system?
            </h2>
            <p className="mt-2 text-primary-foreground/80">
              The integration-fit wizard walks through the same decision tree
              our own sales engineering uses.
            </p>
          </div>
          <Button
            render={<Link href="/fit" />}
            nativeButton={false}
            size="lg"
            className="bg-white text-primary hover:bg-white/90"
          >
            Start the fit check <ArrowRight className="ml-1 size-4" />
          </Button>
        </div>
      </section>
    </div>
  );
}
