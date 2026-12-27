import "dotenv/config";
import { findDropByName, resetDrop } from "@/lib/drops.service";

const drop = await findDropByName("NVIDIA H100 SXM5 Cluster");
if (!drop) throw new Error("drop not found");
const r = await resetDrop(drop.id, { countdownSeconds: 120 });
console.log(JSON.stringify({ id: r.id, name: r.name, status: r.status, opensAt: r.opensAt, closesAt: r.closesAt }, null, 2));
process.exit(0);
