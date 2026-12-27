import { NextRequest } from "next/server";
import { getSession } from "@/lib/session";
import { db } from "@/lib/db";
import { drops } from "@/lib/db/schema";
import { inArray } from "drizzle-orm";
import { getAllClaimListings } from "@/lib/a2a.service";
import { findPurchasedEntriesForSignedInHuman } from "@/lib/entries.service";

export const dynamic = "force-dynamic";

export async function GET(_req: NextRequest) {
  const session = await getSession();
  const listingsPreview = await getAllClaimListings();
  let myVouchers: any[] = [];

  if (session) {
    const userEntries = await findPurchasedEntriesForSignedInHuman(session.humanKey);
    const dropIds = [...new Set(userEntries.map((e) => e.dropId))];
    const dropRows = dropIds.length
      ? await db.select({ id: drops.id, name: drops.name, priceUsdc: drops.priceUsdc }).from(drops).where(inArray(drops.id, dropIds))
      : [];
    const dropById = new Map(dropRows.map((d) => [d.id, d]));

    myVouchers = [];
    for (const e of userEntries) {
      const drop = dropById.get(e.dropId);
      const live = listingsPreview.find(
        (l) =>
          l.status === "LISTED" &&
          (l.claimNftId === `claim-${e.id}` ||
            (l.dropId === e.dropId &&
              (l.sellerHumanId === e.humanKey ||
                l.sellerWalletAddress.toLowerCase() === (e.walletAddress ?? "").toLowerCase()))),
      );
      // A voucher sold on the A2A DEX is owned by the buyer now — it is no longer the human's to list.
      const sold = listingsPreview.find(
        (l) =>
          l.status === "SOLD" &&
          (l.claimNftId === `claim-${e.id}` ||
            (l.dropId === e.dropId &&
              (l.sellerHumanId === e.humanKey ||
                (l.sellerWalletAddress || "").toLowerCase() === (e.walletAddress ?? "").toLowerCase()))),
      );
      if (sold) continue;
      myVouchers.push({
        id: e.id,
        status: e.status,
        createdAt: e.createdAt,
        dropId: e.dropId,
        dropName: drop?.name ?? "Compute voucher",
        priceUsdc: drop?.priceUsdc ?? "0",
        listed: !!live,
        listingId: live?.id ?? null,
        source: e.source,
        nftTokenId: live?.nftTokenId ?? null,
      });
    }
  }

  const listings = listingsPreview;

  return Response.json({
    listings,
    myVouchers,
    signedIn: !!session,
    humanKey: session?.humanKey || null,
  });
}
