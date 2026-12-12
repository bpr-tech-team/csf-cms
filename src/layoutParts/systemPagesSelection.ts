import type { PayloadRequest } from "payload";

import type { SiteSettings } from "@/payload-types";

/**
 * Whether Site settings select the given record in `systemSettingField` for
 * system pages (post list, 404, customer zone). Those routes are not pages,
 * so the `usedBy` join of the part does not list them.
 */
export const isSelectedForSystemPages = async ({
    id,
    req,
    systemSettingField,
}: {
    id: number | string;
    req: PayloadRequest;
    systemSettingField: keyof SiteSettings & string;
}): Promise<boolean> => {
    const settings = await req.payload.findGlobal({
        slug: "site-settings",
        depth: 0,
        req,
    });
    const selected: unknown = settings[systemSettingField];
    const selectedId =
        selected && typeof selected === "object" && "id" in selected
            ? selected.id
            : selected;

    return selectedId != null && String(selectedId) === String(id);
};
