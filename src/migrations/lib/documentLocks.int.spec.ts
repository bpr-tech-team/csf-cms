// @vitest-environment node
import { describe, expect, it } from "vitest";

import { deleteCollectionLocksSQL } from "./documentLocks";

describe("collection lock cleanup", () => {
    it("deletes locks through the collection's relationship column", () => {
        expect(deleteCollectionLocksSQL("headers")).toBe(
            `  DELETE FROM "payload_locked_documents" WHERE "id" IN (
    SELECT "parent_id" FROM "payload_locked_documents_rels" WHERE "headers_id" IS NOT NULL
  );`,
        );
    });

    it("snake-cases hyphenated slugs like Payload", () => {
        expect(deleteCollectionLocksSQL("form-submissions")).toContain(
            '"form_submissions_id" IS NOT NULL',
        );
    });
});
