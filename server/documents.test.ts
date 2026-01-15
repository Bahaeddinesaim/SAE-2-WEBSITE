import { describe, expect, it, beforeAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";
import { upsertUser } from "./db";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return { ctx };
}

describe("documents router", () => {
  // Create test user before running tests
  beforeAll(async () => {
    await upsertUser({
      openId: "test-user",
      email: "test@example.com",
      name: "Test User",
      loginMethod: "manus",
      role: "user",
      lastSignedIn: new Date(),
    });
  });
  it("should list documents for authenticated user", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const documents = await caller.documents.list();

    expect(Array.isArray(documents)).toBe(true);
  });

  it("should upload a document with valid input", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // Create a small test file (1x1 pixel PNG in base64)
    const testFileBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";

    const result = await caller.documents.upload({
      fileName: "test-document.png",
      fileData: testFileBase64,
      mimeType: "image/png",
      fileSize: 68,
      category: "other",
      description: "Test document",
    });

    expect(result).toHaveProperty("id");
    expect(result).toHaveProperty("url");
    expect(typeof result.id).toBe("number");
    expect(typeof result.url).toBe("string");
    expect(result.url).toContain("https://");
  });

  it("should delete a document owned by the user", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // First upload a document
    const testFileBase64 = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
    
    const uploadResult = await caller.documents.upload({
      fileName: "test-to-delete.png",
      fileData: testFileBase64,
      mimeType: "image/png",
      fileSize: 68,
      category: "other",
    });

    // Then delete it
    const deleteResult = await caller.documents.delete({
      id: uploadResult.id,
    });

    expect(deleteResult).toEqual({ success: true });
  });

  it("should fail to delete a non-existent document", async () => {
    const { ctx } = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    await expect(
      caller.documents.delete({
        id: 999999, // Non-existent ID
      })
    ).rejects.toThrow("Document not found or access denied");
  });
});
