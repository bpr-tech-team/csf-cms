import { beforeEach, describe, expect, it, vi } from "vitest";

const revalidateTag = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ revalidateTag }));

import { revalidateNavigation } from "@/hooks/revalidateNavigation";
import {
    revalidateHeader,
    revalidateHeaderAfterDelete,
} from "./revalidateHeader";

type ChangeArgs = Parameters<typeof revalidateHeader>[0];
type DeleteArgs = Parameters<typeof revalidateHeaderAfterDelete>[0];
type NavigationArgs = Parameters<typeof revalidateNavigation>[0];

const doc = { id: 3, title: "Hlavní", createdAt: "", updatedAt: "" };
const req = (context = {}) => ({
    context,
    payload: { logger: { info: vi.fn() } },
});

beforeEach(() => vi.clearAllMocks());

describe("header revalidation", () => {
    it("expires only routes rendering the changed header", () => {
        expect(
            revalidateHeader({ doc, req: req() } as unknown as ChangeArgs),
        ).toBe(doc);
        expect(revalidateTag).toHaveBeenCalledTimes(1);
        expect(revalidateTag).toHaveBeenCalledWith("header_3", { expire: 0 });
    });

    it("expires routes of a deleted header so they render without it", () => {
        revalidateHeaderAfterDelete({
            doc,
            req: req(),
        } as unknown as DeleteArgs);
        expect(revalidateTag).toHaveBeenCalledWith("header_3", { expire: 0 });
    });

    it("expires every header when a linked page changes its URL", () => {
        revalidateNavigation({
            doc: { id: 1, slug: "nove", _status: "published" },
            previousDoc: { id: 1, slug: "stare", _status: "published" },
            req: req(),
        } as unknown as NavigationArgs);
        expect(revalidateTag).toHaveBeenCalledWith("headers", { expire: 0 });
        expect(revalidateTag).not.toHaveBeenCalledWith(
            "global_header",
            expect.anything(),
        );
    });

    it("respects disabled revalidation", () => {
        const args = { doc, req: req({ disableRevalidate: true }) };
        revalidateHeader(args as unknown as ChangeArgs);
        revalidateHeaderAfterDelete(args as unknown as DeleteArgs);
        expect(revalidateTag).not.toHaveBeenCalled();
    });
});
