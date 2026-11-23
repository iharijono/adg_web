import Link from "next/link";
import { products } from "@/data/products";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-muted/20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="space-y-2">
          <div className="font-semibold text-primary">Facet</div>
          <p className="text-sm text-muted-foreground">
            AI Operational Intelligence (AIOI) — a fact-based ontology and
            reflection-engine architecture for arbitrary AI systems, agents
            and orchestrators.
          </p>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Products</div>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="hover:text-primary hover:underline hover:underline-offset-4">
                  {p.name.replace(/^Facet /, "")}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/ask-facet" className="hover:text-primary hover:underline hover:underline-offset-4">
                Ask Facet <span className="text-xs text-muted-foreground/70">(premium add-on)</span>
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Resources</div>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>
              <Link href="/fit" className="hover:text-primary hover:underline hover:underline-offset-4">
                Integration fit wizard
              </Link>
            </li>
            <li>
              <Link href="/docs" className="hover:text-primary hover:underline hover:underline-offset-4">
                Developer docs
              </Link>
            </li>
            <li>
              <Link href="/downloads" className="hover:text-primary hover:underline hover:underline-offset-4">
                SDK downloads
              </Link>
            </li>
            <li>
              <Link href="/demo" className="hover:text-primary hover:underline hover:underline-offset-4">
                Live demo
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Company</div>
          <ul className="space-y-1.5 text-sm text-muted-foreground">
            <li>
              <Link href="/contact" className="hover:text-primary hover:underline hover:underline-offset-4">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/40 px-4 py-6 text-center text-xs text-muted-foreground sm:px-6">
        © {new Date().getFullYear()} Facet. Patent-pending. We observe, we
        never intervene.
      </div>
    </footer>
  );
}
