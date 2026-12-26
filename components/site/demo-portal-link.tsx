"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

// The website and the Customer Portal are co-located on the same
// ephemeral EC2 instance (see ai-decision-governance's infra/demo/ and
// this repo's README "Deployment" section) -- "transactional, monolithic
// up/down together". That means there is no fixed, build-time portal URL
// to bake in: this image is built once and reused across many instance
// replacements, each with a different public DNS name. Instead, compute
// the portal URL from whatever host served this page (it's always the
// same instance) and probe it client-side at runtime.
const PORTAL_PORT = 8502;
// A single 4 s probe is too strict for a demo that was just (re)started or
// sits behind a busy edge: the first request can be slow or reset even though
// the portal is up. Try a few times, wait longer each time, and keep
// re-checking in the background until it answers.
const PROBE_TIMEOUT_MS = 8000;
const PROBE_ATTEMPTS = 3;
const PROBE_RETRY_DELAY_MS = 1500;
const RECHECK_INTERVAL_MS = 15000;

// Behind Cloudflare (facet-oi.com) the portal lives on the "portal."
// subdomain: Cloudflare doesn't proxy :8502, an Origin Rule maps that
// hostname to it. Anywhere else (raw EC2 host), fall back to :8502.
function portalUrlFor(loc: Location): string {
  const host = loc.hostname.replace(/^www\./, "");
  if (host === "facet-oi.com") return `${loc.protocol}//portal.${host}`;
  return `${loc.protocol}//${loc.hostname}:${PORTAL_PORT}`;
}

type Status = "checking" | "live" | "unreachable";

export function DemoPortalLink() {
  const [status, setStatus] = useState<Status>("checking");
  const [portalUrl] = useState<string | null>(() =>
    typeof window === "undefined"
      ? null
      : portalUrlFor(window.location)
  );

  const [recheck, setRecheck] = useState(0);

  useEffect(() => {
    if (!portalUrl) return;

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const controllers = new Set<AbortController>();

    // Same-origin liveness signal: the website's own nginx asks the portal
    // server-side (see nginx.conf, location /demo-live) and returns a normal,
    // readable HTTP status -- 200 when the portal answers, 502/503/504 when it
    // does not. No cross-subdomain request from the visitor's browser, so
    // nothing here depends on that browser reaching the portal's own host.
    async function probeOnce(): Promise<boolean> {
      const controller = new AbortController();
      controllers.add(controller);
      const timeout = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
      try {
        const res = await fetch("/demo-live", {
          cache: "no-store",
          signal: controller.signal,
        });
        return res.ok;
      } catch {
        return false;
      } finally {
        clearTimeout(timeout);
        controllers.delete(controller);
      }
    }

    async function probe() {
      for (let attempt = 0; attempt < PROBE_ATTEMPTS && !cancelled; attempt++) {
        if (await probeOnce()) {
          if (!cancelled) setStatus("live");
          return;
        }
        if (attempt < PROBE_ATTEMPTS - 1) {
          await new Promise((r) => setTimeout(r, PROBE_RETRY_DELAY_MS));
        }
      }
      if (cancelled) return;
      setStatus("unreachable");
      // Keep checking quietly: the demo may simply still be starting.
      timer = setTimeout(probe, RECHECK_INTERVAL_MS);
    }

    probe();

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
      controllers.forEach((c) => c.abort());
    };
  }, [portalUrl, recheck]);

  if (status === "checking") {
    return (
      <div className="mt-8 rounded-lg border border-border/60 bg-muted/20 p-6">
        <p className="font-medium text-muted-foreground">Checking for a live demo session…</p>
      </div>
    );
  }

  if (status === "live" && portalUrl) {
    return (
      <div className="mt-8 rounded-lg border border-emerald-600/30 bg-emerald-600/10 p-6">
        <p className="font-medium">A demo session is live right now.</p>
        <Button
          render={<a href={portalUrl} target="_blank" rel="noreferrer" />}
          nativeButton={false}
          className="mt-4"
        >
          Open the Customer Portal
        </Button>
      </div>
    );
  }

  return (
    <div className="mt-8 rounded-lg border border-border/60 bg-muted/20 p-6">
      <p className="font-medium">No demo session detected yet.</p>
      <p className="mt-2 text-sm text-muted-foreground">
        Request a live walkthrough and we&apos;ll schedule one, or spin up a
        session for you. This page keeps checking, and switches to the portal
        link as soon as a session answers.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button render={<Link href="/contact" />} nativeButton={false}>
          Request a live walkthrough
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            setStatus("checking");
            setRecheck((n) => n + 1);
          }}
        >
          Check again
        </Button>
      </div>
      {portalUrl && (
        <p className="mt-4 text-sm text-muted-foreground">
          Direct link:{" "}
          <a
            href={portalUrl}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            {portalUrl.replace(/^https?:\/\//, "")}
          </a>
          . If this page says no session was detected but the demo is running,
          your network or browser may be blocking this check, so open the link
          directly. If it does not load, a corporate proxy or DNS filter may be
          blocking the portal address.
        </p>
      )}
    </div>
  );
}
