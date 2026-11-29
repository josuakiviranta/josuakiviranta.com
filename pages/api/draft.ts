import { promises as fs } from "fs";
import path from "path";
import type { NextApiRequest, NextApiResponse } from "next";

/* The owner's article drafts, written on the page itself on localhost
   (?edit=1 on an article; ticket 26). Never in production. The folder is
   the dev server's ARTICLE_DRAFTS setting, outside the repository. */
const SAFE = /^[a-z0-9-]+$/;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const dir = process.env.ARTICLE_DRAFTS;
  if (process.env.NODE_ENV === "production" || !dir) return res.status(404).end();
  const id = String(req.query.id ?? "");
  const lang = String(req.query.lang ?? "");
  if (!SAFE.test(id) || !SAFE.test(lang)) return res.status(400).end();
  const file = path.join(dir, `${id}-${lang}.json`);
  if (req.method === "GET") {
    try {
      return res.status(200).json(JSON.parse(await fs.readFile(file, "utf8")));
    } catch {
      return res.status(204).end();
    }
  }
  if (req.method === "POST") {
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(file, JSON.stringify({ ...req.body, saved: new Date().toISOString() }, null, 2));
    return res.status(200).json({ ok: true });
  }
  res.status(405).end();
}
