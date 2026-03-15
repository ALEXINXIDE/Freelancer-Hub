import { Router } from "express";
import { db, usersTable, historyTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { requireAuth, type AuthRequest } from "../lib/auth.js";
import { generateProposal, generateInvoice, generateEmail } from "../lib/gemini.js";
import { GenerateBody } from "@workspace/api-zod";

const router = Router();

const FREE_LIMIT = 5;

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  const user = req.user!;

  // Reset usage on new month
  const currentMonth = new Date().getMonth();
  if (user.usageResetMonth !== currentMonth) {
    await db.update(usersTable)
      .set({ usageThisMonth: 0, usageResetMonth: currentMonth })
      .where(eq(usersTable.id, user.id));
    user.usageThisMonth = 0;
    user.usageResetMonth = currentMonth;
  }

  // Check usage limit for free users
  if (user.plan === "free" && user.usageThisMonth >= FREE_LIMIT) {
    res.status(403).json({ error: `Free plan limit of ${FREE_LIMIT} generations per month reached. Upgrade to Pro for unlimited generations.` });
    return;
  }

  const parsed = GenerateBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }

  const { type } = parsed.data;
  let result = "";

  try {
    if (type === "proposal") {
      const payload = parsed.data.proposal;
      if (!payload) {
        res.status(400).json({ error: "Missing proposal payload" });
        return;
      }
      result = await generateProposal(payload);
    } else if (type === "invoice") {
      const payload = parsed.data.invoice;
      if (!payload) {
        res.status(400).json({ error: "Missing invoice payload" });
        return;
      }
      result = await generateInvoice(payload);
    } else if (type === "email") {
      const payload = parsed.data.email;
      if (!payload) {
        res.status(400).json({ error: "Missing email payload" });
        return;
      }
      result = await generateEmail(payload);
    } else {
      res.status(400).json({ error: "Invalid type" });
      return;
    }
  } catch (err) {
    console.error("AI generation error:", err);
    res.status(500).json({ error: "Failed to generate content. Please try again." });
    return;
  }

  // Increment usage
  const newUsage = user.usageThisMonth + 1;
  await db.update(usersTable)
    .set({ usageThisMonth: newUsage })
    .where(eq(usersTable.id, user.id));

  // Save to history
  const preview = result.slice(0, 120).replace(/\n/g, " ") + (result.length > 120 ? "..." : "");
  await db.insert(historyTable).values({
    userId: user.id,
    type,
    preview,
    content: result,
  });

  res.json({ result, usageThisMonth: newUsage });
});

export default router;
