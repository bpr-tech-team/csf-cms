import { beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTag = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ revalidateTag }));

import { revalidateSiteSettings } from "@/globals/SiteSettings/hooks/revalidateSiteSettings";
import {
    revalidateFooter,
    revalidateFooterAfterDelete,
} from "./revalidateFooter";

type ChangeArgs = Parameters<typeof revalidateFooter>[0];
type DeleteArgs = Parameters<typeof revalidateFooterAfterDelete>[0];
type SettingsArgs = Parameters<typeof revalidateSiteSettings>[0];

const doc = { id: 5, title: "O nás", createdAt: "", updatedAt: "" };
const req = (context = {}) => ({
    context,
    payload: { logger: { info: vi.fn() } },
});

beforeEach(() => vi.clearAllMocks());

describe("footer revalidation", () => {
    it("expires only routes rendering the changed footer", () => {
        expect(
            revalidateFooter({ doc, req: req() } as unknown as ChangeArgs),
        ).toBe(doc);
        expect(revalidateTag).toHaveBeenCalledTimes(1);
        expect(revalidateTag).toHaveBeenCalledWith("footer_5", { expire: 0 });
    });

    it("expires routes of a deleted footer so they render without it", () => {
        revalidateFooterAfterDelete({
            doc,
            req: req(),
        } as unknown as DeleteArgs);
        expect(revalidateTag).toHaveBeenCalledWith("footer_5", { expire: 0 });
    });

    it("expires system pages when Site settings change", () => {
        revalidateSiteSettings({
            doc: {},
            req: req(),
        } as unknown as SettingsArgs);
        expect(revalidateTag).toHaveBeenCalledWith("global_site-settings", {
            expire: 0,
        });
    });

    it("respects disabled revalidation", () => {
        const args = { doc, req: req({ disableRevalidate: true }) };
        revalidateFooter(args as unknown as ChangeArgs);
        revalidateFooterAfterDelete(args as unknown as DeleteArgs);
        revalidateSiteSettings(args as unknown as SettingsArgs);
        expect(revalidateTag).not.toHaveBeenCalled();
    });
});
