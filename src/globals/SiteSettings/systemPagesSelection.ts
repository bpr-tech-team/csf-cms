import type { PayloadRequest } from "payload";

export type SystemPagesPart = "header" | "footer";

const settingsFields = {
    header: "systemHeader",
    footer: "systemFooter",
} as const satisfies Record<SystemPagesPart, string>;

/**
 * Whether Site settings select the given header or footer for system pages
 * (post list, 404, customer zone). Those routes are not pages, so the
 * `usedBy` join of the part does not list them.
 */
export const isSelectedForSystemPages = async ({
    id,
    part,
    req,
}: {
    id: number | string;
    part: SystemPagesPart;
    req: PayloadRequest;
}): Promise<boolean> => {
    const settings = await req.payload.findGlobal({
        slug: "site-settings",
        depth: 0,
        req,
    });
    const selected = settings[settingsFields[part]];
    const selectedId =
        selected && typeof selected === "object" ? selected.id : selected;

    return selectedId != null && String(selectedId) === String(id);
};
