import { beforeEach, describe, expect, it, vi } from "vitest";

const cache = vi.hoisted(() => ({ path: vi.fn() }));
vi.mock("next/cache", () => ({ revalidatePath: cache.path }));

import { revalidateForms } from "./revalidateForms";

type Args = Parameters<typeof revalidateForms>[0];
const run = (context = {}) => {
    const doc = { id: 1 };
    expect(revalidateForms({ doc, req: { context } } as unknown as Args)).toBe(
        doc,
    );
};

beforeEach(() => vi.clearAllMocks());

describe("public pages after form changes", () => {
    it("refreshes both locale trees", () => {
        run();
        expect(cache.path).toHaveBeenCalledWith("/(frontend)", "layout");
        expect(cache.path).toHaveBeenCalledWith("/(frontend-en)", "layout");
    });

    it("can be disabled for scripts", () => {
        run({ disableRevalidate: true });
        expect(cache.path).not.toHaveBeenCalled();
    });
});
