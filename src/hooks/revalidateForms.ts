import type { CollectionAfterChangeHook } from "payload";
import { revalidatePath } from "next/cache";

/**
 * Forms are embedded into statically generated pages through form blocks, so a
 * changed label, button or confirmation would otherwise stay stale until the
 * page itself changes. Expire both public locale trees.
 */
export const revalidateForms: CollectionAfterChangeHook = ({ doc, req }) => {
    if (req.context.disableRevalidate) return doc;
    revalidatePath("/(frontend)", "layout");
    revalidatePath("/(frontend-en)", "layout");
    return doc;
};
