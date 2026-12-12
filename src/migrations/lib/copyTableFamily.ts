// Helpers for hand-edited migrations that move a global into a collection (or
// back). Payload stores a document as a family of tables sharing a prefix
// (`footer`, `footer_layout`, ...); these copy rows between two families while
// keeping IDs, order and relationship paths. This lives in a subfolder because
// Payload treats every file in the migrations folder itself as a migration.

/**
 * A column copied as is, an enum column cast to the target family's enum type
 * `enum_{to}_{enum}`, or a column filled from an SQL expression over the source.
 */
export type Column =
    string | { name: string; enum: string } | { name: string; value: string };

/** Table suffix within a family ("" is the root table) and its columns. */
export type FamilyTable = [suffix: string, columns: Column[]];

const quote = (name: string) => `"${name}"`;

const tableName = (prefix: string, suffix: string) =>
    suffix ? `${prefix}_${suffix}` : prefix;

const columnValue = (column: Column, to: string) => {
    if (typeof column === "string") return quote(column);
    if ("value" in column) return column.value;
    return `${quote(column.name)}::text::${quote(`enum_${to}_${column.enum}`)}`;
};

/** Copies the listed tables from one family to another; list parents first. */
export const copyTableFamilySQL = (
    tables: FamilyTable[],
    from: string,
    to: string,
) =>
    tables
        .map(([suffix, columns]) => {
            const names = columns.map((column) =>
                quote(typeof column === "string" ? column : column.name),
            );
            const values = columns.map((column) => columnValue(column, to));
            return `  INSERT INTO ${quote(tableName(to, suffix))} (${names.join(", ")})
  SELECT ${values.join(", ")} FROM ${quote(tableName(from, suffix))};`;
        })
        .join("\n");

/** Moves serial sequences past IDs that were copied explicitly. */
export const resetSequencesSQL = (prefix: string, suffixes: string[]) =>
    suffixes
        .map((suffix) => {
            const table = tableName(prefix, suffix);
            return `  SELECT setval(pg_get_serial_sequence('${table}', 'id'), COALESCE(MAX("id"), 0) + 1, false) FROM ${quote(table)};`;
        })
        .join("\n");
