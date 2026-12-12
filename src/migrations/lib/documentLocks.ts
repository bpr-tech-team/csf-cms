// Lives next to the other migration helpers; see copyTableFamily.ts for why
// helpers cannot sit in the migrations folder itself.

/**
 * Deletes edit locks held on records of a collection. A lock is a
 * `payload_locked_documents` row whose `_rels` row points at the record;
 * deleting the records first would cascade away only the `_rels` rows and
 * leave locks pointing at nothing. Run it before the records are deleted.
 */
export const deleteCollectionLocksSQL = (collectionSlug: string) => {
    // Payload names the relationship column after the snake-cased slug.
    const column = `${collectionSlug.replaceAll("-", "_")}_id`;

    return `  DELETE FROM "payload_locked_documents" WHERE "id" IN (
    SELECT "parent_id" FROM "payload_locked_documents_rels" WHERE "${column}" IS NOT NULL
  );`;
};
