import { Router } from "express";
import { db, settingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

router.get("/settings", async (req, res) => {
  try {
    let [row] = await db.select().from(settingsTable).limit(1);
    if (!row) {
      [row] = await db.insert(settingsTable).values({}).returning();
    }
    res.json(row);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to load settings" });
  }
});

router.patch("/settings", async (req, res) => {
  try {
    let [row] = await db.select().from(settingsTable).limit(1);
    if (!row) {
      [row] = await db.insert(settingsTable).values({}).returning();
    }
    const [updated] = await db
      .update(settingsTable)
      .set(req.body)
      .where(eq(settingsTable.id, row.id))
      .returning();
    res.json(updated);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "Failed to update settings" });
  }
});

let cachedRates: Record<string, number> | null = null;
let cacheTime = 0;

router.get("/rates", async (_req, res) => {
  const fallback = { USD: 1, SAR: 3.75, AED: 3.67, KWD: 0.31, QAR: 3.64, OMR: 0.385, BHD: 0.376 };
  try {
    if (!cachedRates || Date.now() - cacheTime > 3600_000) {
      const r = await fetch("https://open.er-api.com/v6/latest/USD");
      if (r.ok) {
        const data = await r.json() as { rates: Record<string, number> };
        const all = data.rates;
        cachedRates = {
          USD: 1,
          SAR: all["SAR"] ?? fallback.SAR,
          AED: all["AED"] ?? fallback.AED,
          KWD: all["KWD"] ?? fallback.KWD,
          QAR: all["QAR"] ?? fallback.QAR,
          OMR: all["OMR"] ?? fallback.OMR,
          BHD: all["BHD"] ?? fallback.BHD,
        };
        cacheTime = Date.now();
      }
    }
    res.json({ rates: cachedRates ?? fallback });
  } catch {
    res.json({ rates: cachedRates ?? fallback });
  }
});

export default router;
