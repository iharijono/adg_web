"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "/products", label: "Products" },
  { href: "/suites", label: "Suites" },
  { href: "/ask-facet", label: "Ask Facet" },
  { href: "/fit", label: "Integration Fit" },
  { href: "/docs", label: "Docs" },
  { href: "/downloads", label: "Downloads" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeaderMobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label="Open menu" />
        }
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-[min(100%,20rem)] gap-0 p-0">
        <SheetHeader className="border-b border-border/60 p-4 text-left">
          <SheetTitle className="font-heading">Facet</SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-1 p-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/90 hover:bg-muted"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-border/60 p-4">
          <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Products
          </p>
          <div className="flex max-h-48 flex-col gap-1 overflow-y-auto">
            {products.map((p) => (
              <Link
                key={p.slug}
                href={`/products/${p.slug}`}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-foreground/80 hover:bg-muted"
              >
                {p.name.replace(/^Facet /, "")}
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-auto border-t border-border/60 p-4">
          <Button
            render={<Link href="/demo" onClick={() => setOpen(false)} />}
            nativeButton={false}
            className="w-full"
          >
            Try the live demo
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}