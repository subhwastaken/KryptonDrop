"use client";

// Client purchase island for the /win/[entryId] winner page (M12). The server component
// renders the static winner context (product, finish, price); this handles the interactive
// purchase click and the post-purchase success state.

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

type Phase = "ready" | "purchasing" | "purchased" | "error";

// MM:SS formatter for the purchase-window countdown.
function fmtMMSS(totalSeconds: number): string {
  const s = Math.max(0, totalSeconds);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

// Live countdown to the winner's purchase deadline. Ticks every second; turns red under 60s.
// At zero it refreshes the server component so the page flips to the honest `expired` state.
function PurchaseCountdown({ deadline }: { deadline: string }) {
  const router = useRouter();
  const deadlineMs = new Date(deadline).getTime();
  // Null until the first effect runs so server and client render the same text.
  const [remaining, setRemaining] = useState<number | null>(null);
  const crossedRef = useRef(false);

  useEffect(() => {
    crossedRef.current = false;
    const tick = () => {
      const left = Math.max(0, Math.round((deadlineMs - Date.now()) / 1000));
      setRemaining(left);
      if (left <= 0 && !crossedRef.current) {
        crossedRef.current = true;
        router.refresh(); // pull the now-expired server state in, once.
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadlineMs, router]);

  const urgent = remaining !== null && remaining <= 60;
  return (
    <div
      className={`flex w-fit items-baseline gap-3 border-[3px] border-ink px-5 py-3 shadow-[4px_4px_0_0_var(--ink)] ${
        urgent ? "bg-destructive text-white" : "bg-white text-ink"
      }`}
    >
      <span className="text-xs font-extrabold uppercase tracking-widest">Buy within</span>
      <span className="display text-3xl tabular-nums sm:text-4xl">
        {remaining === null ? "--:--" : fmtMMSS(remaining)}
      </span>
    </div>
  );
}

export default function WinnerPurchase({
  dropId,
  entryId,
  priceUsdc,
  purchaseDeadline = null,
  initialTxHash = null,
  initialExplorerUrl = null,
}: {
  dropId: string;
  entryId: string;
  priceUsdc: string;
  // ISO deadline for the purchase window; null → no countdown shown.
  purchaseDeadline?: string | null;
  initialTxHash?: string | null;
  initialExplorerUrl?: string | null;
}) {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>(
    initialTxHash ? "purchased" : "ready",
  );
  const [txHash, setTxHash] = useState<string | null>(initialTxHash);
  const [explorerUrl, setExplorerUrl] = useState<string | null>(
    initialExplorerUrl,
  );
  const [error, setError] = useState<string>("");

  const purchase = useCallback(async () => {
    setPhase("purchasing");
    setError("");
    try {
      const res = await fetch(`/api/drops/${dropId}/purchase`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ entryId }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(body.error || `purchase failed (${res.status})`);
      }
      setTxHash(body.txHash ?? null);
      setExplorerUrl(body.explorerUrl ?? null);
      setPhase("purchased");
      // Refresh the server component so a reload/back shows the persisted `purchased` state.
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "purchase failed");
      setPhase("error");
    }
  }, [dropId, entryId, router]);

  if (phase === "purchased") {
    return (
      <div className="brutal-lime flex flex-col gap-4 p-5 sm:p-7">
        <div className="display text-2xl sm:text-5xl">COMPUTE VOUCHER CLAIMED ✓</div>
        <p className="text-sm font-bold uppercase">
          {priceUsdc} MON settled on Monad Testnet. Your per-second GPU rental voucher is minted
          and waiting.
        </p>
        <div className="flex flex-wrap gap-4">
          {explorerUrl && (
            <a
              href={explorerUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-[3px] border-ink bg-white px-5 py-3 text-base font-extrabold uppercase text-ink brutal-hover"
            >
              View transaction ↗
            </a>
          )}
          <Link
            href="/marketplace"
            className="inline-flex items-center gap-2 border-[3px] border-ink bg-ink px-5 py-3 text-base font-extrabold uppercase text-cream brutal-hover"
          >
            Resell on A2A DEX ↗
          </Link>
        </div>
        {txHash && (
          <code className="break-all border-[3px] border-ink bg-white px-3 py-2 font-mono text-xs text-ink/70">
            {txHash}
          </code>
        )}
      </div>
    );
  }

  return (
    <div className="brutal-lime flex flex-col gap-4 p-5 sm:p-7">
      <div className="display text-2xl sm:text-6xl">THIS SLOT HAS YOUR NAME ON IT ✦</div>
      <p className="text-base font-bold uppercase">
        One GPU node is reserved for you. Settle {priceUsdc} MON to claim the rental voucher —
        real money on Monad Testnet, no Monopoly bills.
      </p>
      {purchaseDeadline && phase !== "purchasing" && (
        <PurchaseCountdown deadline={purchaseDeadline} />
      )}
      <button
        onClick={purchase}
        disabled={phase === "purchasing"}
        className="inline-flex w-fit items-center gap-2 border-[3px] border-ink bg-ink px-7 py-4 text-lg font-extrabold uppercase text-cream brutal-hover disabled:opacity-60"
      >
        {phase === "purchasing"
          ? "Settling MON — hang tight…"
          : "Claim the voucher — pay MON ↗"}
      </button>
      {error && <p className="text-sm font-bold text-destructive">{error}</p>}
    </div>
  );
}
