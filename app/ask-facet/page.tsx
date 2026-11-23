import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Sparkles, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MarkdownBody } from "@/components/site/markdown-body";
import { getProductContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Ask Facet",
  description:
    "Ask Facet is a premium, opt-in generative-AI layer that narrates your existing Facet facts in plain English -- in the Slack, Teams or email channel you already watch. Not one of Facet's seven fact-based products -- a distinct, clearly badged add-on.",
};

export default async function AskFacetPage() {
  const content = await getProductContent("ask-facet");

  return (
    <div>
      <section className="border-b border-border/60 bg-gradient-to-br from-rose-500/10 via-background to-background">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
          <Link
            href="/products"
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80 hover:underline"
          >
            <ArrowLeft className="size-3.5" /> All products
          </Link>
          <div className="flex items-start gap-4">
            <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <Sparkles className="size-7" />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ask Facet
                </h1>
                <Badge
                  variant="outline"
                  className="border-rose-500/30 bg-rose-500/10 text-rose-600 dark:text-rose-400"
                >
                  Premium add-on &middot; opt-in
                </Badge>
              </div>
              <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
                Everything you already see in Facet — now explained in plain
                English, in the channel you already watch.
              </p>
            </div>
          </div>

          <div className="mt-8 flex gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 p-4">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-600 dark:text-amber-400" />
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Generative AI can make mistakes.</strong>{" "}
              Ask Facet is narration, not a governed fact — every sentence
              cites a specific fact Facet already captured, and it is never
              required for Governance, Compliance, or Audit output. It is
              also a distinct security surface: it calls an external or
              on-prem LLM you choose. See the disclosures below before you
              enable it.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        {content ? (
          <MarkdownBody markdown={content.body} />
        ) : (
          <p className="text-muted-foreground">
            Content for Ask Facet is not available yet. Run{" "}
            <code>npm run sync-content</code> with <code>adg_prod</code>{" "}
            checked out as a sibling repository.
          </p>
        )}
      </section>

      <section className="border-t border-border/60 bg-muted/20 py-10">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Button render={<Link href="/products" />} nativeButton={false} variant="outline">
            Explore the seven fact-based products <ArrowRight className="ml-1 size-4" />
          </Button>
          <Button render={<Link href="/contact" />} nativeButton={false}>
            Ask about enabling Ask Facet
          </Button>
        </div>
      </section>
    </div>
  );
}
