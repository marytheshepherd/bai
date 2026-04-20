import Database from "@tauri-apps/plugin-sql";
import type { Note } from "./types";

let _db: Database | null = null;

async function getDb(): Promise<Database> {
  if (!_db) {
    _db = await Database.load("sqlite:bai.db");
    await _db.execute(`
      CREATE TABLE IF NOT EXISTS notes (
        id        TEXT    PRIMARY KEY,
        title     TEXT    DEFAULT '',
        content   TEXT    DEFAULT '',
        updated_at INTEGER NOT NULL
      )
    `);
  }
  return _db;
}

export async function createNote(): Promise<string> {
  const db = await getDb();
  const id = crypto.randomUUID();
  await db.execute(
    "INSERT INTO notes (id, title, content, updated_at) VALUES (?, ?, ?, ?)",
    [id, "", "", Date.now()]
  );
  return id;
}

export async function getNotes(): Promise<Note[]> {
  const db = await getDb();
  return db.select<Note[]>("SELECT * FROM notes ORDER BY updated_at DESC");
}

export async function getNote(id: string): Promise<Note | null> {
  const db = await getDb();
  const rows = await db.select<Note[]>(
    "SELECT * FROM notes WHERE id = ?",
    [id]
  );
  return rows[0] ?? null;
}

export async function updateNote(
  id: string,
  data: Partial<Pick<Note, "title" | "content">>
): Promise<void> {
  const db = await getDb();
  await db.execute(
    "UPDATE notes SET title = ?, content = ?, updated_at = ? WHERE id = ?",
    [data.title ?? "", data.content ?? "", Date.now(), id]
  );
}

export async function deleteNote(id: string): Promise<void> {
  const db = await getDb();
  await db.execute("DELETE FROM notes WHERE id = ?", [id]);
}
