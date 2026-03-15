import { Router } from "express";
import { db, templatesTable } from "@workspace/db";
import { eq, and, desc } from "drizzle-orm";
import { requireAuth, type AuthRequest } from "../lib/auth.js";
import { CreateTemplateBody } from "@workspace/api-zod";

const router = Router();

router.get("/", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const items = await db.query.templatesTable.findMany({
    where: eq(templatesTable.userId, userId),
    orderBy: [desc(templatesTable.createdAt)],
  });

  res.json(items.map(item => ({
    id: item.id,
    name: item.name,
    type: item.type,
    content: item.content,
    createdAt: item.createdAt.toISOString(),
  })));
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const parsed = CreateTemplateBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid input" });
    return;
  }

  const [template] = await db.insert(templatesTable).values({
    userId,
    name: parsed.data.name,
    type: parsed.data.type,
    content: parsed.data.content,
  }).returning();

  res.status(201).json({
    id: template.id,
    name: template.name,
    type: template.type,
    content: template.content,
    createdAt: template.createdAt.toISOString(),
  });
});

router.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  const userId = req.userId!;
  const id = parseInt(req.params["id"] ?? "0");

  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  const template = await db.query.templatesTable.findFirst({
    where: and(eq(templatesTable.id, id), eq(templatesTable.userId, userId)),
  });

  if (!template) {
    res.status(404).json({ error: "Template not found" });
    return;
  }

  await db.delete(templatesTable).where(eq(templatesTable.id, id));
  res.json({ ok: true });
});

export default router;
