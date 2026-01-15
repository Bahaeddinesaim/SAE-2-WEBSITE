import { eq, desc, and } from "drizzle-orm";
import { documents, InsertDocument } from "../drizzle/schema";
import { getDb } from "./db";

export async function createDocument(doc: InsertDocument) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const [result] = await db.insert(documents).values(doc);
  return result.insertId;
}

export async function getUserDocuments(userId: number) {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db
    .select()
    .from(documents)
    .where(eq(documents.userId, userId))
    .orderBy(desc(documents.createdAt));
}

export async function getDocumentById(docId: number, userId: number) {
  const db = await getDb();
  if (!db) {
    return undefined;
  }

  const [doc] = await db
    .select()
    .from(documents)
    .where(and(eq(documents.id, docId), eq(documents.userId, userId)))
    .limit(1);

  return doc;
}

export async function deleteDocument(docId: number, userId: number) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  await db
    .delete(documents)
    .where(and(eq(documents.id, docId), eq(documents.userId, userId)));

  return true;
}

export async function getAllDocuments() {
  const db = await getDb();
  if (!db) {
    return [];
  }

  return await db
    .select()
    .from(documents)
    .orderBy(desc(documents.createdAt));
}
