import { Router } from "express";
import { db, historyTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";
import { requireAuth, type AuthRequest } from "../lib/auth.js";

const router = Router();

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const items = await db.query.historyTable.findMany({
    where: eq(historyTable.userId, userId),
    orderBy: [desc(historyTable.createdAt)],
    limit: 100,
  });

  res.json(items.map(item => ({
    id: item.id,
    type: item.type,
    preview: item.preview,
    content: item.content,
    createdAt: item.createdAt.toISOString(),
  })));
});

router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const id = parseInt(req.params["id"] ?? "0");

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const item = await db.query.historyTable.findFirst({
    where: and(eq(historyTable.id, id), eq(historyTable.userId, userId)),
  });

  if (!item) {
    res.status(404).json({ error: "History item not found" });
    return;
  }

  await db.delete(historyTable).where(eq(historyTable.id, id));
  res.json({ ok: true });
});

export default router;
